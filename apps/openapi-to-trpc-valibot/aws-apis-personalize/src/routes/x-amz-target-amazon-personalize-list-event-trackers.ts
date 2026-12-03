import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ArnSchema, ListEventTrackersResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeListEventTrackersRouter = t.router({
  postXAmzTargetAmazonPersonalizeListEventTrackers: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          datasetGroupArn: v.intersect([
            ArnSchema,
            v.pipe(
              v.any(),
              v.description('The ARN of a dataset group used to filter the response.'),
            ),
          ]),
        }),
      ),
    )
    .output(ListEventTrackersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
