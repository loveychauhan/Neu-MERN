CREATE TABLE order_items (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

    order_id BIGINT NOT NULL
        REFERENCES orders(id) ON DELETE RESTRICT,

    variant_id BIGINT NOT NULL
        REFERENCES product_variants(id) ON DELETE RESTRICT,

    product_name VARCHAR(200) NOT NULL,

    sku VARCHAR(100) NOT NULL,

    size VARCHAR(20) NOT NULL,

    color VARCHAR(50) NOT NULL,

    unit_price NUMERIC(12, 2) NOT NULL
        CHECK (unit_price >= 0),

    quantity INTEGER NOT NULL
        CHECK (quantity > 0),

    line_total NUMERIC(12, 2)
        GENERATED ALWAYS AS (unit_price * quantity) STORED,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    UNIQUE (order_id, variant_id)
);

CREATE INDEX order_items_variant_id_idx
ON order_items(variant_id);