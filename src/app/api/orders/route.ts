import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@insforge/nextjs/server';
import { createClient } from '@insforge/sdk';

export async function GET() {
  try {
    const { user, token } = await auth();
    
    if (!user || !token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const insforge = createClient({
      baseUrl: process.env.NEXT_PUBLIC_INSFORGE_BASE_URL || 'https://f6n88ghm.us-east.insforge.app',
      edgeFunctionToken: token,
    });

    const { data, error } = await insforge.database
      .from('orders')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ data }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const { user, token } = await auth();
    
    if (!user || !token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const insforge = createClient({
      baseUrl: process.env.NEXT_PUBLIC_INSFORGE_BASE_URL || 'https://f6n88ghm.us-east.insforge.app',
      edgeFunctionToken: token,
    });

    // Get cart items
    const { data: cartItems, error: cartError } = await insforge.database
      .from('cart_items')
      .select('*, products(*)')
      .eq('user_id', user.id);

    if (cartError) {
      return NextResponse.json({ error: cartError.message }, { status: 500 });
    }

    if (!cartItems || cartItems.length === 0) {
      return NextResponse.json({ error: 'Cart is empty' }, { status: 400 });
    }

    // Calculate total
    const totalAmount = cartItems.reduce((sum: number, item: any) => {
      const product = item.products;
      const price = parseFloat(product.price);
      const discount = product.is_on_deal ? (price * product.discount_percent) / 100 : 0;
      return sum + (price - discount) * item.quantity;
    }, 0);

    // Create order
    const { data: order, error: orderError } = await insforge.database
      .from('orders')
      .insert({
        user_id: user.id,
        total_amount: totalAmount,
        status: 'pending',
      })
      .select()
      .single();

    if (orderError) {
      return NextResponse.json({ error: orderError.message }, { status: 500 });
    }

    // Clear cart
    await insforge.database
      .from('cart_items')
      .delete()
      .eq('user_id', user.id);

    return NextResponse.json({ data: order }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
