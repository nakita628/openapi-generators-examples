import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDisableLogging = os
  .route({
    method: 'GET',
    path: '/#Action=DisableLogging',
    description:
      'Stops logging information, such as queries and connection attempts, for the specified Amazon Redshift cluster.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ClusterIdentifier: z.string().max(2147483647),
      Action: z.literal('DisableLogging'),
      Version: z.literal('2012-12-01'),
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
  .input(z.object({ Action: z.literal('DisableLogging'), Version: z.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
