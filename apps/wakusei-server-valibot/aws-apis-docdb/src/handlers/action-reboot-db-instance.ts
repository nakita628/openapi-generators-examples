import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionRebootDBInstance = os
  .route({
    method: 'GET',
    path: '/#Action=RebootDBInstance',
    description:
      '<p>You might need to reboot your instance, usually for maintenance reasons. For example, if you make certain changes, or if you change the cluster parameter group that is associated with the instance, you must reboot the instance for the changes to take effect. </p> <p>Rebooting an instance restarts the database engine service. Rebooting an instance results in a momentary outage, during which the instance status is set to <i>rebooting</i>. </p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DBInstanceIdentifier: v.string(),
      ForceFailover: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('RebootDBInstance'),
      Version: v.literal('2014-10-31'),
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
  .input(v.object({ Action: v.literal('RebootDBInstance'), Version: v.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
