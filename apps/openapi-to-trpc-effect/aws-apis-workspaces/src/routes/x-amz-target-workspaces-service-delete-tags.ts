import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteTagsRequestSchema, DeleteTagsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceDeleteTagsRouter = t.router({
  postXAmzTargetWorkspacesServiceDeleteTags: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteTagsRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteTagsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
