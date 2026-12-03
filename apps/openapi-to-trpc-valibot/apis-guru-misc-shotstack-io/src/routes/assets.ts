import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AssetRenderResponseSchema, AssetResponseSchema } from '../components'

const t = initTRPC.create()

export const assetsRouter = t.router({
  getAssetsRenderId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/),
        ),
      }),
    )
    .output(AssetRenderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssetsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/),
        ),
      }),
    )
    .output(AssetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAssetsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
