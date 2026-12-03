import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { NetworkErasSchema, NetworkSchema } from '../components'

const t = initTRPC.create()

export const networkRouter = t.router({
  getNetwork: t.procedure.output(Schema.toStandardSchemaV1(NetworkSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNetworkEras: t.procedure.output(Schema.toStandardSchemaV1(NetworkErasSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
