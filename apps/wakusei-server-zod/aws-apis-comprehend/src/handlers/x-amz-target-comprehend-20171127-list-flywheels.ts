import { os } from '@orpc/server'
import * as z from 'zod'
import { FlywheelFilterSchema, ListFlywheelsResponseSchema } from '../components'

export const postXAmzTargetComprehend20171127ListFlywheels = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.ListFlywheels',
    description: 'Gets a list of the flywheels that you have created.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Filter: z
        .intersection(
          FlywheelFilterSchema,
          z
            .any()
            .meta({
              description:
                'Filters the flywheels that are returned. You can filter flywheels on their status, or the date and time that they were submitted. You can only set one filter at a time. ',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListFlywheelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
