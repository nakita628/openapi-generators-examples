import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateTagsRequestSchema, CreateTagsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPoseidonServiceV20151101CreateTagsRouter = t.router({
  postXAmzTargetAWSPoseidonServiceV20151101CreateTags: t.procedure
    .input(Schema.toStandardSchemaV1(CreateTagsRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateTagsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
