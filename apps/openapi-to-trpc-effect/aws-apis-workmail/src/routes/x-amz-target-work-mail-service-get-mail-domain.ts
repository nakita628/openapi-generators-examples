import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetMailDomainRequestSchema, GetMailDomainResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceGetMailDomainRouter = t.router({
  postXAmzTargetWorkMailServiceGetMailDomain: t.procedure
    .input(Schema.toStandardSchemaV1(GetMailDomainRequestSchema))
    .output(Schema.toStandardSchemaV1(GetMailDomainResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
