import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateSolutionRequestSchema, CreateSolutionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeCreateSolutionRouter = t.router({
  postXAmzTargetAmazonPersonalizeCreateSolution: t.procedure
    .input(Schema.toStandardSchemaV1(CreateSolutionRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateSolutionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
