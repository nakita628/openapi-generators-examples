import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateTagsRequestSchema, CreateTagsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceCreateTagsRouter = t.router({
  postXAmzTargetWorkspacesServiceCreateTags: t.procedure
    .input(Schema.toStandardSchemaV1(CreateTagsRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateTagsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
