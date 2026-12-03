import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  RemoveTagsFromResourceRequestSchema,
  RemoveTagsFromResourceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCloudHsmFrontendServiceRemoveTagsFromResourceRouter = t.router({
  postXAmzTargetCloudHsmFrontendServiceRemoveTagsFromResource: t.procedure
    .input(Schema.toStandardSchemaV1(RemoveTagsFromResourceRequestSchema))
    .output(Schema.toStandardSchemaV1(RemoveTagsFromResourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
