import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetTagValuesOutputSchema, TagKeySchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetResourceGroupsTaggingAPI20170126GetTagValuesRouter = t.router({
  postXAmzTargetResourceGroupsTaggingAPI20170126GetTagValues: t.procedure
    .input(
      z.object({
        PaginationToken: z.string().exactOptional(),
        Key: z.intersection(
          TagKeySchema,
          z
            .any()
            .meta({
              description:
                'Specifies the tag key for which you want to list all existing values that are currently used in the specified Amazon Web Services Region for the calling account.',
            }),
        ),
      }),
    )
    .output(GetTagValuesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
