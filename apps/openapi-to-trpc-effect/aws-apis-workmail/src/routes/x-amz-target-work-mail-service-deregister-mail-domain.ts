import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeregisterMailDomainRequestSchema,
  DeregisterMailDomainResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceDeregisterMailDomainRouter = t.router({
  postXAmzTargetWorkMailServiceDeregisterMailDomain: t.procedure
    .input(Schema.toStandardSchemaV1(DeregisterMailDomainRequestSchema))
    .output(Schema.toStandardSchemaV1(DeregisterMailDomainResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
