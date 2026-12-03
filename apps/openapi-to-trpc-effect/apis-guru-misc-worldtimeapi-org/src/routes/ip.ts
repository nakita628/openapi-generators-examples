import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DateTimeJsonResponseSchema } from '../components'

const t = initTRPC.create()

export const ipRouter = t.router({
  getIp: t.procedure.output(Schema.toStandardSchemaV1(DateTimeJsonResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIpIpv4: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ipv4: Schema.String })))
    .output(Schema.toStandardSchemaV1(DateTimeJsonResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpIpv4Txt: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ipv4: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
