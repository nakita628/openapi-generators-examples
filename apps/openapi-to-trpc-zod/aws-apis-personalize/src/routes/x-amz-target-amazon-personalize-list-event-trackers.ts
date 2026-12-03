import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ArnSchema, ListEventTrackersResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeListEventTrackersRouter = t.router({
  postXAmzTargetAmazonPersonalizeListEventTrackers: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        datasetGroupArn: z
          .intersection(
            ArnSchema,
            z
              .any()
              .meta({ description: 'The ARN of a dataset group used to filter the response.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListEventTrackersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
