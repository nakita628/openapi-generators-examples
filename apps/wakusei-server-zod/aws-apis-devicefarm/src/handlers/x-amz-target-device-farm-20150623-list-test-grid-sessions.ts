import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DateTimeSchema,
  DeviceFarmArnSchema,
  ListTestGridSessionsResultSchema,
  TestGridSessionStatusSchema,
} from '../components'

export const postXAmzTargetDeviceFarm20150623ListTestGridSessions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.ListTestGridSessions',
    description: 'Retrieves a list of sessions for a <a>TestGridProject</a>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResult: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      projectArn: z.intersection(
        DeviceFarmArnSchema,
        z.any().meta({ description: 'ARN of a <a>TestGridProject</a>.' }),
      ),
      status: z
        .intersection(
          TestGridSessionStatusSchema,
          z.any().meta({ description: 'Return only sessions in this state.' }),
        )
        .exactOptional(),
      creationTimeAfter: z
        .intersection(
          DateTimeSchema,
          z.any().meta({ description: 'Return only sessions created after this time.' }),
        )
        .exactOptional(),
      creationTimeBefore: z
        .intersection(
          DateTimeSchema,
          z.any().meta({ description: 'Return only sessions created before this time.' }),
        )
        .exactOptional(),
      endTimeAfter: z
        .intersection(
          DateTimeSchema,
          z.any().meta({ description: 'Return only sessions that ended after this time.' }),
        )
        .exactOptional(),
      endTimeBefore: z
        .intersection(
          DateTimeSchema,
          z.any().meta({ description: 'Return only sessions that ended before this time.' }),
        )
        .exactOptional(),
    }),
  )
  .output(ListTestGridSessionsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
