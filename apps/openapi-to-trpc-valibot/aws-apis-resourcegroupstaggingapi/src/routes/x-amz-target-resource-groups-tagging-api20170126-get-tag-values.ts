import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetTagValuesOutputSchema, TagKeySchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetResourceGroupsTaggingAPI20170126GetTagValuesRouter = t.router({
  postXAmzTargetResourceGroupsTaggingAPI20170126GetTagValues: t.procedure
    .input(
      v.object({
        PaginationToken: v.optional(v.string()),
        Key: v.intersect([
          TagKeySchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the tag key for which you want to list all existing values that are currently used in the specified Amazon Web Services Region for the calling account.',
            ),
          ),
        ]),
      }),
    )
    .output(GetTagValuesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
