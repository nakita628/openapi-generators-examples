import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteTagsRequestSchema, DeleteTagsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPoseidonServiceV20151101DeleteTagsRouter = t.router({
  postXAmzTargetAWSPoseidonServiceV20151101DeleteTags: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteTagsRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteTagsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
