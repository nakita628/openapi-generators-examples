import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDisableLogging = os
  .route({
    method: 'GET',
    path: '/#Action=DisableLogging',
    description:
      'Stops logging information, such as queries and connection attempts, for the specified Amazon Redshift cluster.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ClusterIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      Action: v.literal('DisableLogging'),
      Version: v.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDisableLogging = os
  .route({
    method: 'POST',
    path: '/#Action=DisableLogging',
    description:
      'Stops logging information, such as queries and connection attempts, for the specified Amazon Redshift cluster.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('DisableLogging'), Version: v.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
