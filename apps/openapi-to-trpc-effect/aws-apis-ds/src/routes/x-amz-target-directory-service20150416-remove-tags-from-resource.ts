import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  RemoveTagsFromResourceRequestSchema,
  RemoveTagsFromResourceResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416RemoveTagsFromResourceRouter = t.router({
  postXAmzTargetDirectoryService20150416RemoveTagsFromResource: t.procedure
    .input(Schema.toStandardSchemaV1(RemoveTagsFromResourceRequestSchema))
    .output(Schema.toStandardSchemaV1(RemoveTagsFromResourceResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
