import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetDomainRequestSchema, GetDomainResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetDomainRouter = t.router({
  postXAmzTargetLightsail20161128GetDomain: t.procedure
    .input(Schema.toStandardSchemaV1(GetDomainRequestSchema))
    .output(Schema.toStandardSchemaV1(GetDomainResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
