import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UntagResourcesInputSchema, UntagResourcesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetResourceGroupsTaggingAPI20170126UntagResourcesRouter = t.router({
  postXAmzTargetResourceGroupsTaggingAPI20170126UntagResources: t.procedure
    .input(Schema.toStandardSchemaV1(UntagResourcesInputSchema))
    .output(Schema.toStandardSchemaV1(UntagResourcesOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
