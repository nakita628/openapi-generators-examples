import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RemoveTagsInputSchema, RemoveTagsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceRemoveTagsRouter = t.router({
  postXAmzTargetElasticMapReduceRemoveTags: t.procedure
    .input(Schema.toStandardSchemaV1(RemoveTagsInputSchema))
    .output(Schema.toStandardSchemaV1(RemoveTagsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
