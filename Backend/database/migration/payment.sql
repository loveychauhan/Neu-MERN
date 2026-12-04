CREATE TABLE payments (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

    order_id BIGINT NOT NULL
        REFERENCES orders(id) ON DELETE RESTRICT,

    payment_method VARCHAR(20) NOT NULL
        CHECK (payment_method IN ('cod', 'online')),

    provider VARCHAR(50)
        CHECK (provider IN ('razorpay')),

    provider_order_id VARCHAR(255),

    provider_payment_id VARCHAR(255) UNIQUE,

    amount NUMERIC(12, 2) NOT NULL
        CHECK (amount >= 0),

    currency VARCHAR(3) NOT NULL DEFAULT 'INR'
        CHECK (currency = 'INR'),

    status VARCHAR(30) NOT NULL DEFAULT 'pending'
        CHECK (status IN (
            'pending',
            'authorized',
            'paid',
            'failed',
            'cancelled',
            'refunded'
        )),

    failure_reason TEXT,

    paid_at TIMESTAMPTZ,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CHECK (
        (payment_method = 'cod'
            AND provider IS NULL
            AND provider_order_id IS NULL
            AND provider_payment_id IS NULL)
        OR
        (payment_method = 'online'
            AND provider IS NOT NULL)
    )
);

CREATE INDEX payments_order_id_idx
ON payments(order_id);

CREATE INDEX payments_provider_order_id_idx
ON payments(provider_order_id);

CREATE UNIQUE INDEX payments_one_successful_idx
ON payments(order_id)
WHERE status IN ('paid', 'refunded');