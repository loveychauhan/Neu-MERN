CREATE TABLE product_images (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

    product_id BIGINT NOT NULL
        REFERENCES products(id) ON DELETE CASCADE,

    image_url TEXT NOT NULL,

    color VARCHAR(50),

    alt_text VARCHAR(255),

    sort_order INTEGER NOT NULL DEFAULT 0
        CHECK (sort_order >= 0),

    is_primary BOOLEAN NOT NULL DEFAULT FALSE,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX product_images_product_id_idx
ON product_images(product_id);

CREATE UNIQUE INDEX product_images_primary_idx
ON product_images(product_id)
WHERE is_primary = TRUE;