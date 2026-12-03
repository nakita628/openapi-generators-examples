import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AssetSchema, AssetStatusQueryParamSchema, AssetsSchema } from '../components'

const t = initTRPC.create()

export const AssetsRouter = t.router({
  getAssets: t.procedure
    .input(
      z.object({
        status: AssetStatusQueryParamSchema,
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        pageSize: z
          .int()
          .meta({ examples: [5] })
          .exactOptional(),
        orderBy: z
          .enum([
            'AssetType',
            'AssetName',
            'AssetNumber',
            'PurchaseDate',
            'PurchasePrice',
            'DisposalDate',
            'DisposalPrice',
          ])
          .meta({ examples: ['AssetName'] })
          .exactOptional(),
        sortDirection: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['ASC'] })
          .exactOptional(),
        filterBy: z
          .string()
          .meta({ examples: ['Company Car'] })
          .exactOptional(),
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
    .input(z.object({ id: z.uuid().meta({ examples: ['00000000-0000-0000-0000-000000000000'] }) }))
    .output(AssetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
