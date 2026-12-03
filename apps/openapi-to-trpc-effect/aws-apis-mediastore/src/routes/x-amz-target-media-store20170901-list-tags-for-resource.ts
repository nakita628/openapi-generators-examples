import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListTagsForResourceInputSchema, ListTagsForResourceOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMediaStore20170901ListTagsForResourceRouter = t.router({
  postXAmzTargetMediaStore20170901ListTagsForResource: t.procedure
    .input(Schema.toStandardSchemaV1(ListTagsForResourceInputSchema))
    .output(Schema.toStandardSchemaV1(ListTagsForResourceOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
