import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListTagsOfResourceInputSchema, ListTagsOfResourceOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810ListTagsOfResourceRouter = t.router({
  postXAmzTargetDynamoDB20120810ListTagsOfResource: t.procedure
    .input(Schema.toStandardSchemaV1(ListTagsOfResourceInputSchema))
    .output(Schema.toStandardSchemaV1(ListTagsOfResourceOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
