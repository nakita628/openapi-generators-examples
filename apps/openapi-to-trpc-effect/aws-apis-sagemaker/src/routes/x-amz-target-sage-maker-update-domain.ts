import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateDomainRequestSchema, UpdateDomainResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateDomainRouter = t.router({
  postXAmzTargetSageMakerUpdateDomain: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateDomainRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateDomainResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
