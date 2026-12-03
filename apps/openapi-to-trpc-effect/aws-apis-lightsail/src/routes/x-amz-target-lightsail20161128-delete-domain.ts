import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteDomainRequestSchema, DeleteDomainResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128DeleteDomainRouter = t.router({
  postXAmzTargetLightsail20161128DeleteDomain: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteDomainRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteDomainResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
