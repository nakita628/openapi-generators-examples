import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateDomainRequestSchema, CreateDomainResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128CreateDomainRouter = t.router({
  postXAmzTargetLightsail20161128CreateDomain: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDomainRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateDomainResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
