import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const sdfSpriteRouter = t.router({
  getSdfSpriteSourceIdsJson: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ source_ids: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSdfSpriteSourceIdsPng: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ source_ids: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
