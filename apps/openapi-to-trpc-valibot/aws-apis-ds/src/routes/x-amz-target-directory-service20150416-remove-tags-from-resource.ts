import { initTRPC, TRPCError } from '@trpc/server'
import {
  RemoveTagsFromResourceRequestSchema,
  RemoveTagsFromResourceResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416RemoveTagsFromResourceRouter = t.router({
  postXAmzTargetDirectoryService20150416RemoveTagsFromResource: t.procedure
    .input(RemoveTagsFromResourceRequestSchema)
    .output(RemoveTagsFromResourceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
