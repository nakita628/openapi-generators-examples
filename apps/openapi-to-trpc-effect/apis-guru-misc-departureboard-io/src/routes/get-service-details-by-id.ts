import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const getServiceDetailsByIDRouter = t.router({
  getGetServiceDetailsByIDServiceID: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ serviceID: Schema.String, apiKey: Schema.String })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
