import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { GetProductDetailsSchema } from '../components'

const t = initTRPC.create()

export const productsRouter = t.router({
  getProducts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isLessThanOrEqualToBigInt(1000n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(50n))),
          offset: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          sort: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
          ids: Schema.optionalKey(Schema.Array(Schema.String)),
          search: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          'price[lte]': Schema.optionalKey(Schema.Number),
          'price[gte]': Schema.optionalKey(Schema.Number),
          'price[lt]': Schema.optionalKey(Schema.Number),
          'price[gt]': Schema.optionalKey(Schema.Number),
          'price[eq]': Schema.optionalKey(Schema.Number),
          'price[ne]': Schema.optionalKey(Schema.Number),
          'alternativePrice[lte]': Schema.optionalKey(Schema.Number),
          'alternativePrice[gte]': Schema.optionalKey(Schema.Number),
          'alternativePrice[lt]': Schema.optionalKey(Schema.Number),
          'alternativePrice[gt]': Schema.optionalKey(Schema.Number),
          'alternativePrice[eq]': Schema.optionalKey(Schema.Number),
          'alternativePrice[ne]': Schema.optionalKey(Schema.Number),
          categories: Schema.optionalKey(Schema.Array(Schema.String)),
          modifiedSince: Schema.optionalKey(Schema.String),
          createdSince: Schema.optionalKey(Schema.String),
          sortByField: Schema.optionalKey(Schema.Literals(['created_at', 'name', 'price', 'id'])),
          isDeleted: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'Number of products', jsonSchemaExamples: [17655] }),
          products: Schema.Array(GetProductDetailsSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProducts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brand: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'Brand of the product', jsonSchemaExamples: ['Adidas'] }),
          ),
          categories: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'Category ID-s of the product' }),
          ),
          deletedAt: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the product deleted from the shop's database",
              jsonSchemaExamples: ['2017-05-12T12:30:00Z'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 3000, {
                expected: 'a string of at most 3000 characters',
              }),
            ).annotate({
              description: 'Description of the product',
              jsonSchemaExamples: ['Shoes for sports'],
            }),
          ),
          id: Schema.String.annotate({
            description: 'Product ID for which you requested the details',
            jsonSchemaExamples: ['P11'],
          }),
          imageUrl: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Absolute URL to the cover image of the product',
              jsonSchemaExamples: ['http://mydomain.com/product-absoulte-url/img.jpeg'],
            }),
          ),
          isDeleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: "product deleted from the shop's database",
              jsonSchemaExamples: [true],
            }),
          ),
          metaInfo: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Union([Schema.String, Schema.Number.check(Schema.isInt())]),
            ).annotate({
              description:
                'Meta data of product such as description, vendor, producer, stock level. The total characters of cumulative metaInfo shall not exceed **20000 characters**.',
              jsonSchemaExamples: [{ brand: 'addidas', description: 'Shoes for sports' }],
            }),
          ),
          name: Schema.String.annotate({
            description:
              '**Mandatory in case of creation**. Name of the product, as displayed in the shop',
            jsonSchemaExamples: ['Iphone 11'],
          }),
          parentId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Parent product id of the product' }),
          ),
          price: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Price of the product' }),
          ),
          alternativePrice: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Alternative price of the product' }),
          ),
          sku: Schema.optionalKey(
            Schema.String.annotate({ description: 'Product identifier from the shop' }),
          ),
          stock: Schema.optionalKey(
            Schema.Number.annotate({
              description: "Current stock value of the product from the shop's database",
              jsonSchemaExamples: [100],
            }),
          ),
          updateEnabled: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Facilitate to update the existing product in the same request (updateEnabled = true)',
            jsonSchemaExamples: [false],
          }),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'URL to the product',
              jsonSchemaExamples: ['http://mydomain.com/product/electronics/product1'],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of the product when a new product is created',
              jsonSchemaExamples: ['P11'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProductsBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          products: Schema.Array(
            Schema.Struct({
              brand: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 128, {
                    expected: 'a string of at most 128 characters',
                  }),
                ).annotate({ description: 'Brand of the product', jsonSchemaExamples: ['Adidas'] }),
              ),
              categories: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'Category ID-s of the product',
                }),
              ),
              deletedAt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the product deleted from the shop's database",
                  jsonSchemaExamples: ['2017-05-12T12:30:00Z'],
                }),
              ),
              description: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 3000, {
                    expected: 'a string of at most 3000 characters',
                  }),
                ).annotate({
                  description: 'Description of the product',
                  jsonSchemaExamples: ['Shoes for sports'],
                }),
              ),
              id: Schema.String.annotate({
                description: 'Product ID for which you requested the details',
                jsonSchemaExamples: ['P11'],
              }),
              imageUrl: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Absolute URL to the cover image of the product',
                  jsonSchemaExamples: ['http://mydomain.com/product-absoulte-url/img.jpeg'],
                }),
              ),
              isDeleted: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: "product deleted from the shop's database",
                  jsonSchemaExamples: [true],
                }),
              ),
              metaInfo: Schema.optionalKey(
                Schema.Record(
                  Schema.String,
                  Schema.Union([Schema.String, Schema.Number.check(Schema.isInt())]),
                ).annotate({
                  description:
                    'Meta data of product such as description, vendor, producer, stock level. The total characters of cumulative metaInfo shall not exceed **20000 characters**.',
                  jsonSchemaExamples: [{ brand: 'addidas', description: 'Shoes for sports' }],
                }),
              ),
              name: Schema.String.annotate({
                description:
                  '**Mandatory in case of creation**. Name of the product, as displayed in the shop',
                jsonSchemaExamples: ['Iphone 11'],
              }),
              parentId: Schema.optionalKey(
                Schema.String.annotate({ description: 'Parent product id of the product' }),
              ),
              price: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ description: 'Price of the product' }),
              ),
              alternativePrice: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ description: 'Alternative price of the product' }),
              ),
              sku: Schema.optionalKey(
                Schema.String.annotate({ description: 'Product identifier from the shop' }),
              ),
              stock: Schema.optionalKey(
                Schema.Number.annotate({
                  description: "Current stock value of the product from the shop's database",
                  jsonSchemaExamples: [100],
                }),
              ),
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'URL to the product',
                  jsonSchemaExamples: ['http://mydomain.com/product/electronics/product1'],
                }),
              ),
            }),
          ).annotate({ description: 'array of products objects' }),
          updateEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Facilitate to update the existing products in the same request (updateEnabled = true)',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          createdCount: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'Number of the new created products',
                jsonSchemaExamples: [7],
              }),
          ),
          updatedCount: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'Number of the existing products updated',
                jsonSchemaExamples: [5],
              }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetProductDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProductsIdAlertsType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          type: Schema.Literal('back_in_stock'),
          contactIdentifiers: Schema.optionalKey(
            Schema.Struct({
              email: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                ).annotate({
                  description: 'Email address of the contact',
                  jsonSchemaExamples: ['elly@example.com'],
                }),
              ),
              ext_id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Contact ID in your system',
                  jsonSchemaExamples: ['ExternalId'],
                }),
              ),
              sms: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Sms of the contact',
                  jsonSchemaExamples: ['+91xxxxxxxxxx'],
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
