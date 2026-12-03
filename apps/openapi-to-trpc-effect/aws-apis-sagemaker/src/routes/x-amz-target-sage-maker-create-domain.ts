import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateDomainRequestSchema, CreateDomainResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateDomainRouter = t.router({
  postXAmzTargetSageMakerCreateDomain: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDomainRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateDomainResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
