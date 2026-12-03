import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetCategoryDetailsSchema } from '../components'

const t = initTRPC.create()

export const categoriesRouter = t.router({
  getCategories: t.procedure
    .input(
      z.object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().max(100n))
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
        name: z.string().exactOptional(),
        modifiedSince: z.string().exactOptional(),
        createdSince: z.string().exactOptional(),
        isDeleted: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        categories: z.array(GetCategoryDetailsSchema),
        count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of categories', examples: [17655] }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCategories: t.procedure
    .input(
      z.object({
        deletedAt: z
          .string()
          .meta({
            description:
              "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the category deleted from the shop's database",
            examples: ['2017-05-12T12:30:00Z'],
          })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'Unique Category ID as saved in the shop\n', examples: ['CAT123'] }),
        isDeleted: z
          .boolean()
          .meta({ description: "category deleted from the shop's database", examples: [true] })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              '**Mandatory in case of creation**. Name of the Category, as displayed in the shop\n',
            examples: ['Electronics'],
          })
          .exactOptional(),
        updateEnabled: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Facilitate to update the existing category in the same request (updateEnabled = true)',
            examples: [false],
          })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description: 'URL to the category',
            examples: ['http://mydomain.com/category/electronics'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z
          .string()
          .meta({
            description: 'ID of the category when a new category is created',
            examples: ['CAT123'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCategoriesBatch: t.procedure
    .input(
      z.object({
        categories: z
          .array(
            z.object({
              deletedAt: z
                .string()
                .meta({
                  description:
                    "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the category deleted from the shop's database",
                  examples: ['2017-05-12T12:30:00Z'],
                })
                .exactOptional(),
              id: z
                .string()
                .meta({
                  description: 'Unique Category ID as saved in the shop\n',
                  examples: ['CAT123'],
                }),
              isDeleted: z
                .boolean()
                .meta({
                  description: "category deleted from the shop's database",
                  examples: [true],
                })
                .exactOptional(),
              name: z
                .string()
                .meta({
                  description:
                    '**Mandatory in case of creation**. Name of the Category, as displayed in the shop\n',
                  examples: ['Electronics'],
                })
                .exactOptional(),
              url: z
                .string()
                .meta({
                  description: 'URL to the category',
                  examples: ['http://mydomain.com/category/electronics'],
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'array of categories objects' }),
        updateEnabled: z
          .boolean()
          .meta({
            description:
              'Facilitate to update the existing categories in the same request (updateEnabled = true)',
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
          .meta({ description: 'Number of the new created categories', examples: [7] })
          .exactOptional(),
        updatedCount: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of the existing categories updated', examples: [5] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCategoriesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(GetCategoryDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
