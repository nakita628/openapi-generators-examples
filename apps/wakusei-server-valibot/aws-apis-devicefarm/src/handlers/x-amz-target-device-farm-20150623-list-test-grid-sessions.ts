import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      maxResult: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      projectArn: v.intersect([
        DeviceFarmArnSchema,
        v.pipe(v.any(), v.description('ARN of a <a>TestGridProject</a>.')),
      ]),
      status: v.optional(
        v.intersect([
          TestGridSessionStatusSchema,
          v.pipe(v.any(), v.description('Return only sessions in this state.')),
        ]),
      ),
      creationTimeAfter: v.optional(
        v.intersect([
          DateTimeSchema,
          v.pipe(v.any(), v.description('Return only sessions created after this time.')),
        ]),
      ),
      creationTimeBefore: v.optional(
        v.intersect([
          DateTimeSchema,
          v.pipe(v.any(), v.description('Return only sessions created before this time.')),
        ]),
      ),
      endTimeAfter: v.optional(
        v.intersect([
          DateTimeSchema,
          v.pipe(v.any(), v.description('Return only sessions that ended after this time.')),
        ]),
      ),
      endTimeBefore: v.optional(
        v.intersect([
          DateTimeSchema,
          v.pipe(v.any(), v.description('Return only sessions that ended before this time.')),
        ]),
      ),
    }),
  )
  .output(ListTestGridSessionsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
