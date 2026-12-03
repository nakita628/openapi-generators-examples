import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const internalRouter = t.router({
  getInternalNetmonCorrelation: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ macAddress: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
