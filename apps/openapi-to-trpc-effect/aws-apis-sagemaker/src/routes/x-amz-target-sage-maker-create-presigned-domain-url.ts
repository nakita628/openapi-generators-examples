import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreatePresignedDomainUrlRequestSchema,
  CreatePresignedDomainUrlResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreatePresignedDomainUrlRouter = t.router({
  postXAmzTargetSageMakerCreatePresignedDomainUrl: t.procedure
    .input(Schema.toStandardSchemaV1(CreatePresignedDomainUrlRequestSchema))
    .output(Schema.toStandardSchemaV1(CreatePresignedDomainUrlResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
