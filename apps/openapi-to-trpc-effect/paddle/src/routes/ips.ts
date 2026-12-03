import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { IpAddressResponseSchema } from '../components'

const t = initTRPC.create()

export const ipsRouter = t.router({
  getIps: t.procedure.output(Schema.toStandardSchemaV1(IpAddressResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
