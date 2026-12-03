import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const requestRouter = t.router({
  getRequestJobId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRequestMatchId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ match_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
