CREATE TABLE cart_items (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

    cart_id BIGINT NOT NULL
        REFERENCES carts(id) ON DELETE CASCADE,

    variant_id BIGINT NOT NULL
        REFERENCES product_variants(id) ON DELETE RESTRICT,

    quantity INTEGER NOT NULL DEFAULT 1
        CHECK (quantity > 0),

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    UNIQUE (cart_id, variant_id)
);

CREATE INDEX cart_items_variant_id_idx
ON cart_items(variant_id);