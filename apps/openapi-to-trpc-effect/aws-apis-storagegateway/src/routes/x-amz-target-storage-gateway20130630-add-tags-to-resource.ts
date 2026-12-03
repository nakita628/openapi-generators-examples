import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AddTagsToResourceInputSchema, AddTagsToResourceOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630AddTagsToResourceRouter = t.router({
  postXAmzTargetStorageGateway20130630AddTagsToResource: t.procedure
    .input(Schema.toStandardSchemaV1(AddTagsToResourceInputSchema))
    .output(Schema.toStandardSchemaV1(AddTagsToResourceOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
