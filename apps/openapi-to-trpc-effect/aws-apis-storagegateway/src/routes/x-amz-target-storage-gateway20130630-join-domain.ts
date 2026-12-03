import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { JoinDomainInputSchema, JoinDomainOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630JoinDomainRouter = t.router({
  postXAmzTargetStorageGateway20130630JoinDomain: t.procedure
    .input(Schema.toStandardSchemaV1(JoinDomainInputSchema))
    .output(Schema.toStandardSchemaV1(JoinDomainOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
