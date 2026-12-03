import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListTagsRequestSchema, ListTagsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218ListTagsRouter = t.router({
  postXAmzTargetOpsWorks20130218ListTags: t.procedure
    .input(Schema.toStandardSchemaV1(ListTagsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListTagsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
