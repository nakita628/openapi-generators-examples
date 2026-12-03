import { os } from '@orpc/server'
import * as v from 'valibot'
import { FlywheelFilterSchema, ListFlywheelsResponseSchema } from '../components'

export const postXAmzTargetComprehend20171127ListFlywheels = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.ListFlywheels',
    description: 'Gets a list of the flywheels that you have created.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Filter: v.optional(
        v.intersect([
          FlywheelFilterSchema,
          v.pipe(
            v.any(),
            v.description(
              'Filters the flywheels that are returned. You can filter flywheels on their status, or the date and time that they were submitted. You can only set one filter at a time. ',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListFlywheelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
