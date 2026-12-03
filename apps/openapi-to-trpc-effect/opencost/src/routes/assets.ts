import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AssetsResponseSchema } from '../components'

const t = initTRPC.create()

export const assetsRouter = t.router({
  getAssets: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ window: Schema.String })))
    .output(Schema.toStandardSchemaV1(AssetsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
