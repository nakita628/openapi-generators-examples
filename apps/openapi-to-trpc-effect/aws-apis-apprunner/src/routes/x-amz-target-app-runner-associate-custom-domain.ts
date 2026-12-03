import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AssociateCustomDomainRequestSchema,
  AssociateCustomDomainResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerAssociateCustomDomainRouter = t.router({
  postXAmzTargetAppRunnerAssociateCustomDomain: t.procedure
    .input(Schema.toStandardSchemaV1(AssociateCustomDomainRequestSchema))
    .output(Schema.toStandardSchemaV1(AssociateCustomDomainResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
