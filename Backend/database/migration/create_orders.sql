CREATE TABLE orders (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

    order_number VARCHAR(50) NOT NULL UNIQUE,

    user_id BIGINT NOT NULL
        REFERENCES users(id) ON DELETE RESTRICT,

    subtotal NUMERIC(12, 2) NOT NULL
        CHECK (subtotal >= 0),

    shipping_charge NUMERIC(12, 2) NOT NULL DEFAULT 0
        CHECK (shipping_charge >= 0),

    total_amount NUMERIC(12, 2) NOT NULL
        CHECK (total_amount >= 0),

    shipping_address JSONB NOT NULL
        CHECK (jsonb_typeof(shipping_address) = 'object'),

    payment_method VARCHAR(20) NOT NULL
        CHECK (payment_method IN ('cod', 'online')),

    order_status VARCHAR(30) NOT NULL DEFAULT 'pending'
        CHECK (order_status IN (
            'pending',
            'confirmed',
            'processing',
            'shipped',
            'delivered',
            'cancelled'
        )),

    reservation_expires_at TIMESTAMPTZ,

    stock_released_at TIMESTAMPTZ,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CHECK (total_amount = subtotal + shipping_charge)
);

CREATE INDEX orders_user_id_idx
ON orders(user_id, created_at DESC);

CREATE INDEX orders_status_idx
ON orders(order_status);

CREATE INDEX orders_reservation_idx
ON orders(reservation_expires_at)
WHERE order_status = 'pending';