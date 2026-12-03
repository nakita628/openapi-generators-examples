import { os } from '@orpc/server'
import * as z from 'zod'
import { ArnSchema, ListEventTrackersResponseSchema } from '../components'

export const postXAmzTargetAmazonPersonalizeListEventTrackers = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.ListEventTrackers',
    description:
      'Returns the list of event trackers associated with the account. The response provides the properties for each event tracker, including the Amazon Resource Name (ARN) and tracking ID. For more information on event trackers, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateEventTracker.html">CreateEventTracker</a>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      datasetGroupArn: z
        .intersection(
          ArnSchema,
          z.any().meta({ description: 'The ARN of a dataset group used to filter the response.' }),
        )
        .exactOptional(),
    }),
  )
  .output(ListEventTrackersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
