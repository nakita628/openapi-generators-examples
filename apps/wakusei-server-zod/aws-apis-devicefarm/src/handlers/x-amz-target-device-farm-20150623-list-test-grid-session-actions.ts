import { os } from '@orpc/server'
import * as z from 'zod'
import { DeviceFarmArnSchema, ListTestGridSessionActionsResultSchema } from '../components'

export const postXAmzTargetDeviceFarm20150623ListTestGridSessionActions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.ListTestGridSessionActions',
    description: 'Returns a list of the actions taken in a <a>TestGridSession</a>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResult: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      sessionArn: z.intersection(
        DeviceFarmArnSchema,
        z.any().meta({ description: 'The ARN of the session to retrieve.' }),
      ),
    }),
  )
  .output(ListTestGridSessionActionsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
