import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListCustomEntityTypesResponseSchema, TagsMapSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueListCustomEntityTypesRouter = t.router({
  postXAmzTargetAWSGlueListCustomEntityTypes: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          Tags: v.intersect([
            TagsMapSchema,
            v.pipe(v.any(), v.description('A list of key-value pair tags.')),
          ]),
        }),
      ),
    )
    .output(ListCustomEntityTypesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
