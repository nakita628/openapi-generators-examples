import { initTRPC, TRPCError } from '@trpc/server'
import { CreateTagsRequestSchema, CreateTagsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceCreateTagsRouter = t.router({
  postXAmzTargetWorkspacesServiceCreateTags: t.procedure
    .input(CreateTagsRequestSchema)
    .output(CreateTagsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
