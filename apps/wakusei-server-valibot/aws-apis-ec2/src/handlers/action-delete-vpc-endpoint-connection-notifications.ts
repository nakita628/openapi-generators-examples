import { os } from '@orpc/server'
import * as v from 'valibot'
import { ConnectionNotificationIdSchema } from '../components'

export const getActionDeleteVpcEndpointConnectionNotifications = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteVpcEndpointConnectionNotifications',
    description: 'Deletes the specified VPC endpoint connection notifications.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      ConnectionNotificationId: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([ConnectionNotificationIdSchema, v.any()])),
      ),
      Action: v.literal('DeleteVpcEndpointConnectionNotifications'),
      Version: v.literal('2016-11-15'),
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
    v.object({
      Action: v.literal('DeleteVpcEndpointConnectionNotifications'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
