import { os } from '@orpc/server'
import * as z from 'zod'
import { ConnectionNotificationIdSchema } from '../components'

export const getActionDeleteVpcEndpointConnectionNotifications = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteVpcEndpointConnectionNotifications',
    description: 'Deletes the specified VPC endpoint connection notifications.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      ConnectionNotificationId: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(ConnectionNotificationIdSchema, z.any())),
      ),
      Action: z.literal('DeleteVpcEndpointConnectionNotifications'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteVpcEndpointConnectionNotifications = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteVpcEndpointConnectionNotifications',
    description: 'Deletes the specified VPC endpoint connection notifications.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DeleteVpcEndpointConnectionNotifications'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
