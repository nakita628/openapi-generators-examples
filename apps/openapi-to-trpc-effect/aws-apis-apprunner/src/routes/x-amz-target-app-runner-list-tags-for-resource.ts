import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListTagsForResourceRequestSchema, ListTagsForResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerListTagsForResourceRouter = t.router({
  postXAmzTargetAppRunnerListTagsForResource: t.procedure
    .input(Schema.toStandardSchemaV1(ListTagsForResourceRequestSchema))
    .output(Schema.toStandardSchemaV1(ListTagsForResourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
