import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListTagsForProjectRequestSchema, ListTagsForProjectResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeStar20170419ListTagsForProjectRouter = t.router({
  postXAmzTargetCodeStar20170419ListTagsForProject: t.procedure
    .input(Schema.toStandardSchemaV1(ListTagsForProjectRequestSchema))
    .output(Schema.toStandardSchemaV1(ListTagsForProjectResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
