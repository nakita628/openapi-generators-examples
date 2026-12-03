import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetDomainsRequestSchema, GetDomainsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetDomainsRouter = t.router({
  postXAmzTargetLightsail20161128GetDomains: t.procedure
    .input(Schema.toStandardSchemaV1(GetDomainsRequestSchema))
    .output(Schema.toStandardSchemaV1(GetDomainsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
