import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const servicesRouter = t.router({
  getServicesActive: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ nameEquals: Schema.optionalKey(Schema.String) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ nameEquals: Schema.optionalKey(Schema.String) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
