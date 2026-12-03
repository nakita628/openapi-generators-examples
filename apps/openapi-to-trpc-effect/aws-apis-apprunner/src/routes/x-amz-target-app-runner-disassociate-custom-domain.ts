import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DisassociateCustomDomainRequestSchema,
  DisassociateCustomDomainResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerDisassociateCustomDomainRouter = t.router({
  postXAmzTargetAppRunnerDisassociateCustomDomain: t.procedure
    .input(Schema.toStandardSchemaV1(DisassociateCustomDomainRequestSchema))
    .output(Schema.toStandardSchemaV1(DisassociateCustomDomainResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
