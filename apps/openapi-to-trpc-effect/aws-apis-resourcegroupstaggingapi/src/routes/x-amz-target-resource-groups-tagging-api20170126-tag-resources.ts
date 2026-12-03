import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TagResourcesInputSchema, TagResourcesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetResourceGroupsTaggingAPI20170126TagResourcesRouter = t.router({
  postXAmzTargetResourceGroupsTaggingAPI20170126TagResources: t.procedure
    .input(Schema.toStandardSchemaV1(TagResourcesInputSchema))
    .output(Schema.toStandardSchemaV1(TagResourcesOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
