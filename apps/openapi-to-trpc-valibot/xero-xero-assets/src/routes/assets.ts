import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AssetSchema, AssetStatusQueryParamSchema, AssetsSchema } from '../components'

const t = initTRPC.create()

export const AssetsRouter = t.router({
  getAssets: t.procedure
    .input(
      v.object({
        status: AssetStatusQueryParamSchema,
        page: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] }))),
        pageSize: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [5] })),
        ),
        orderBy: v.optional(
          v.pipe(
            v.picklist([
              'AssetType',
              'AssetName',
              'AssetNumber',
              'PurchaseDate',
              'PurchasePrice',
              'DisposalDate',
              'DisposalPrice',
            ]),
            v.metadata({ examples: ['AssetName'] }),
          ),
        ),
        sortDirection: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['ASC'] })),
        ),
        filterBy: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Company Car'] }))),
      }),
    )
    .output(AssetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssets: t.procedure
    .input(AssetSchema)
    .output(AssetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssetsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['00000000-0000-0000-0000-000000000000'] }),
        ),
      }),
    )
    .output(AssetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
