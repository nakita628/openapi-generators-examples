import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetServicesInScopeResponseSchema } from '../components'

const t = initTRPC.create()

export const servicesRouter = t.router({
  getServices: t.procedure
    .output(Schema.toStandardSchemaV1(GetServicesInScopeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
