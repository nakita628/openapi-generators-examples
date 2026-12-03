import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetProductDetailsSchema } from '../components'

const t = initTRPC.create()

export const productsRouter = t.router({
  getProducts: t.procedure
    .input(
      z.object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().max(1000n))
          .default(50n)
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        ids: z.array(z.string()).exactOptional(),
        search: z.string().exactOptional(),
        name: z.string().exactOptional(),
        'price[lte]': z.number().exactOptional(),
        'price[gte]': z.number().exactOptional(),
        'price[lt]': z.number().exactOptional(),
        'price[gt]': z.number().exactOptional(),
        'price[eq]': z.number().exactOptional(),
        'price[ne]': z.number().exactOptional(),
        'alternativePrice[lte]': z.number().exactOptional(),
        'alternativePrice[gte]': z.number().exactOptional(),
        'alternativePrice[lt]': z.number().exactOptional(),
        'alternativePrice[gt]': z.number().exactOptional(),
        'alternativePrice[eq]': z.number().exactOptional(),
        'alternativePrice[ne]': z.number().exactOptional(),
        categories: z.array(z.string()).exactOptional(),
        modifiedSince: z.string().exactOptional(),
        createdSince: z.string().exactOptional(),
        sortByField: z.enum(['created_at', 'name', 'price', 'id']).exactOptional(),
        isDeleted: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of products', examples: [17655] }),
        products: z.array(GetProductDetailsSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProducts: t.procedure
    .input(
      z.object({
        brand: z
          .string()
          .max(128)
          .meta({ description: 'Brand of the product', examples: ['Adidas'] })
          .exactOptional(),
        categories: z
          .array(z.string())
          .meta({ description: 'Category ID-s of the product' })
          .exactOptional(),
        deletedAt: z
          .string()
          .meta({
            description:
              "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the product deleted from the shop's database",
            examples: ['2017-05-12T12:30:00Z'],
          })
          .exactOptional(),
        description: z
          .string()
          .max(3000)
          .meta({ description: 'Description of the product', examples: ['Shoes for sports'] })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'Product ID for which you requested the details',
            examples: ['P11'],
          }),
        imageUrl: z
          .string()
          .meta({
            description: 'Absolute URL to the cover image of the product',
            examples: ['http://mydomain.com/product-absoulte-url/img.jpeg'],
          })
          .exactOptional(),
        isDeleted: z
          .boolean()
          .meta({ description: "product deleted from the shop's database", examples: [true] })
          .exactOptional(),
        metaInfo: z
          .record(z.string(), z.xor([z.string(), z.int()]))
          .meta({
            description:
              'Meta data of product such as description, vendor, producer, stock level. The total characters of cumulative metaInfo shall not exceed **20000 characters**.',
            examples: [{ brand: 'addidas', description: 'Shoes for sports' }],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              '**Mandatory in case of creation**. Name of the product, as displayed in the shop',
            examples: ['Iphone 11'],
          }),
        parentId: z
          .string()
          .meta({ description: 'Parent product id of the product' })
          .exactOptional(),
        price: z.float32().meta({ description: 'Price of the product' }).exactOptional(),
        alternativePrice: z
          .float32()
          .meta({ description: 'Alternative price of the product' })
          .exactOptional(),
        sku: z.string().meta({ description: 'Product identifier from the shop' }).exactOptional(),
        stock: z
          .number()
          .meta({
            description: "Current stock value of the product from the shop's database",
            examples: [100],
          })
          .exactOptional(),
        updateEnabled: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Facilitate to update the existing product in the same request (updateEnabled = true)',
            examples: [false],
          })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description: 'URL to the product',
            examples: ['http://mydomain.com/product/electronics/product1'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z
          .string()
          .meta({
            description: 'ID of the product when a new product is created',
            examples: ['P11'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProductsBatch: t.procedure
    .input(
      z.object({
        products: z
          .array(
            z.object({
              brand: z
                .string()
                .max(128)
                .meta({ description: 'Brand of the product', examples: ['Adidas'] })
                .exactOptional(),
              categories: z
                .array(z.string())
                .meta({ description: 'Category ID-s of the product' })
                .exactOptional(),
              deletedAt: z
                .string()
                .meta({
                  description:
                    "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the product deleted from the shop's database",
                  examples: ['2017-05-12T12:30:00Z'],
                })
                .exactOptional(),
              description: z
                .string()
                .max(3000)
                .meta({ description: 'Description of the product', examples: ['Shoes for sports'] })
                .exactOptional(),
              id: z
                .string()
                .meta({
                  description: 'Product ID for which you requested the details',
                  examples: ['P11'],
                }),
              imageUrl: z
                .string()
                .meta({
                  description: 'Absolute URL to the cover image of the product',
                  examples: ['http://mydomain.com/product-absoulte-url/img.jpeg'],
                })
                .exactOptional(),
              isDeleted: z
                .boolean()
                .meta({ description: "product deleted from the shop's database", examples: [true] })
                .exactOptional(),
              metaInfo: z
                .record(z.string(), z.xor([z.string(), z.int()]))
                .meta({
                  description:
                    'Meta data of product such as description, vendor, producer, stock level. The total characters of cumulative metaInfo shall not exceed **20000 characters**.',
                  examples: [{ brand: 'addidas', description: 'Shoes for sports' }],
                })
                .exactOptional(),
              name: z
                .string()
                .meta({
                  description:
                    '**Mandatory in case of creation**. Name of the product, as displayed in the shop',
                  examples: ['Iphone 11'],
                }),
              parentId: z
                .string()
                .meta({ description: 'Parent product id of the product' })
                .exactOptional(),
              price: z.float32().meta({ description: 'Price of the product' }).exactOptional(),
              alternativePrice: z
                .float32()
                .meta({ description: 'Alternative price of the product' })
                .exactOptional(),
              sku: z
                .string()
                .meta({ description: 'Product identifier from the shop' })
                .exactOptional(),
              stock: z
                .number()
                .meta({
                  description: "Current stock value of the product from the shop's database",
                  examples: [100],
                })
                .exactOptional(),
              url: z
                .string()
                .meta({
                  description: 'URL to the product',
                  examples: ['http://mydomain.com/product/electronics/product1'],
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'array of products objects' }),
        updateEnabled: z
          .boolean()
          .meta({
            description:
              'Facilitate to update the existing products in the same request (updateEnabled = true)',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        createdCount: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of the new created products', examples: [7] })
          .exactOptional(),
        updatedCount: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of the existing products updated', examples: [5] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(GetProductDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProductsIdAlertsType: t.procedure
    .input(
      z.object({
        id: z.string(),
        type: z.literal('back_in_stock'),
        contactIdentifiers: z
          .object({
            email: z
              .email()
              .meta({ description: 'Email address of the contact', examples: ['elly@example.com'] })
              .exactOptional(),
            ext_id: z
              .string()
              .meta({ description: 'Contact ID in your system', examples: ['ExternalId'] })
              .exactOptional(),
            sms: z
              .string()
              .meta({ description: 'Sms of the contact', examples: ['+91xxxxxxxxxx'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
