import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionRebootDBInstance = os
  .route({
    method: 'GET',
    path: '/#Action=RebootDBInstance',
    description:
      '<p>You might need to reboot your instance, usually for maintenance reasons. For example, if you make certain changes, or if you change the cluster parameter group that is associated with the instance, you must reboot the instance for the changes to take effect. </p> <p>Rebooting an instance restarts the database engine service. Rebooting an instance results in a momentary outage, during which the instance status is set to <i>rebooting</i>. </p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DBInstanceIdentifier: z.string(),
      ForceFailover: z.stringbool().exactOptional(),
      Action: z.literal('RebootDBInstance'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionRebootDBInstance = os
  .route({
    method: 'POST',
    path: '/#Action=RebootDBInstance',
    description:
      '<p>You might need to reboot your instance, usually for maintenance reasons. For example, if you make certain changes, or if you change the cluster parameter group that is associated with the instance, you must reboot the instance for the changes to take effect. </p> <p>Rebooting an instance restarts the database engine service. Rebooting an instance results in a momentary outage, during which the instance status is set to <i>rebooting</i>. </p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('RebootDBInstance'), Version: z.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
