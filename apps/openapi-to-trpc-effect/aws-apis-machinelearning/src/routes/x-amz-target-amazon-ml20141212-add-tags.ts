import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AddTagsInputSchema, AddTagsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonML20141212AddTagsRouter = t.router({
  postXAmzTargetAmazonML20141212AddTags: t.procedure
    .input(Schema.toStandardSchemaV1(AddTagsInputSchema))
    .output(Schema.toStandardSchemaV1(AddTagsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
