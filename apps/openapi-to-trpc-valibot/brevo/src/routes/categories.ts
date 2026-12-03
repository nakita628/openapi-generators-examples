import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetCategoryDetailsSchema } from '../components'

const t = initTRPC.create()

export const categoriesRouter = t.router({
  getCategories: t.procedure
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(100n),
          ),
          50n,
        ),
        offset: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          0n,
        ),
        sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        ids: v.optional(v.array(v.string())),
        name: v.optional(v.string()),
        modifiedSince: v.optional(v.string()),
        createdSince: v.optional(v.string()),
        isDeleted: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        categories: v.array(GetCategoryDetailsSchema),
        count: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Number of categories'),
          v.metadata({ examples: [17655] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCategories: t.procedure
    .input(
      v.object({
        deletedAt: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the category deleted from the shop's database",
            ),
            v.metadata({ examples: ['2017-05-12T12:30:00Z'] }),
          ),
        ),
        id: v.pipe(
          v.string(),
          v.description('Unique Category ID as saved in the shop\n'),
          v.metadata({ examples: ['CAT123'] }),
        ),
        isDeleted: v.optional(
          v.pipe(
            v.boolean(),
            v.description("category deleted from the shop's database"),
            v.metadata({ examples: [true] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '**Mandatory in case of creation**. Name of the Category, as displayed in the shop\n',
            ),
            v.metadata({ examples: ['Electronics'] }),
          ),
        ),
        updateEnabled: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Facilitate to update the existing category in the same request (updateEnabled = true)',
          ),
          v.metadata({ examples: [false] }),
        ),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description('URL to the category'),
            v.metadata({ examples: ['http://mydomain.com/category/electronics'] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          id: v.pipe(
            v.string(),
            v.description('ID of the category when a new category is created'),
            v.metadata({ examples: ['CAT123'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCategoriesBatch: t.procedure
    .input(
      v.object({
        categories: v.pipe(
          v.array(
            v.object({
              deletedAt: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the category deleted from the shop's database",
                  ),
                  v.metadata({ examples: ['2017-05-12T12:30:00Z'] }),
                ),
              ),
              id: v.pipe(
                v.string(),
                v.description('Unique Category ID as saved in the shop\n'),
                v.metadata({ examples: ['CAT123'] }),
              ),
              isDeleted: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description("category deleted from the shop's database"),
                  v.metadata({ examples: [true] }),
                ),
              ),
              name: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    '**Mandatory in case of creation**. Name of the Category, as displayed in the shop\n',
                  ),
                  v.metadata({ examples: ['Electronics'] }),
                ),
              ),
              url: v.optional(
                v.pipe(
                  v.string(),
                  v.description('URL to the category'),
                  v.metadata({ examples: ['http://mydomain.com/category/electronics'] }),
                ),
              ),
            }),
          ),
          v.description('array of categories objects'),
        ),
        updateEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Facilitate to update the existing categories in the same request (updateEnabled = true)',
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          createdCount: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Number of the new created categories'),
            v.metadata({ examples: [7] }),
          ),
          updatedCount: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Number of the existing categories updated'),
            v.metadata({ examples: [5] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCategoriesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(GetCategoryDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
