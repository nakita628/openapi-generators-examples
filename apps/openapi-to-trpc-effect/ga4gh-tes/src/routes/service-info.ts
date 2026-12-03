import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TesServiceInfoSchema } from '../components'

const t = initTRPC.create()

export const serviceInfoRouter = t.router({
  getServiceInfo: t.procedure.output(Schema.toStandardSchemaV1(TesServiceInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
