import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RegisterMailDomainRequestSchema, RegisterMailDomainResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceRegisterMailDomainRouter = t.router({
  postXAmzTargetWorkMailServiceRegisterMailDomain: t.procedure
    .input(Schema.toStandardSchemaV1(RegisterMailDomainRequestSchema))
    .output(Schema.toStandardSchemaV1(RegisterMailDomainResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
