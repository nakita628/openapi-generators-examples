import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionModifyInstanceMaintenanceOptions = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyInstanceMaintenanceOptions',
    description:
      'Modifies the recovery behavior of your instance to disable simplified automatic recovery or set the recovery behavior to default. The default configuration will not enable simplified automatic recovery for an unsupported instance type. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-recover.html#instance-configuration-recovery">Simplified automatic recovery</a>.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.string(),
      AutoRecovery: v.optional(v.picklist(['disabled', 'default'])),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('ModifyInstanceMaintenanceOptions'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyInstanceMaintenanceOptions = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyInstanceMaintenanceOptions',
    description:
      'Modifies the recovery behavior of your instance to disable simplified automatic recovery or set the recovery behavior to default. The default configuration will not enable simplified automatic recovery for an unsupported instance type. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-recover.html#instance-configuration-recovery">Simplified automatic recovery</a>.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('ModifyInstanceMaintenanceOptions'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
