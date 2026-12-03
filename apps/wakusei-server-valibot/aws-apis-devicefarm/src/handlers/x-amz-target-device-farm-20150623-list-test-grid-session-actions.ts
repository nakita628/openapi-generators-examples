import { os } from '@orpc/server'
import * as v from 'valibot'
import { DeviceFarmArnSchema, ListTestGridSessionActionsResultSchema } from '../components'

export const postXAmzTargetDeviceFarm20150623ListTestGridSessionActions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.ListTestGridSessionActions',
    description: 'Returns a list of the actions taken in a <a>TestGridSession</a>.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResult: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      sessionArn: v.intersect([
        DeviceFarmArnSchema,
        v.pipe(v.any(), v.description('The ARN of the session to retrieve.')),
      ]),
    }),
  )
  .output(ListTestGridSessionActionsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
