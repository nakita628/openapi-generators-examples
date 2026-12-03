import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionModifyInstanceMaintenanceOptions = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyInstanceMaintenanceOptions',
    description:
      'Modifies the recovery behavior of your instance to disable simplified automatic recovery or set the recovery behavior to default. The default configuration will not enable simplified automatic recovery for an unsupported instance type. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-recover.html#instance-configuration-recovery">Simplified automatic recovery</a>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      InstanceId: z.string(),
      AutoRecovery: z.enum(['disabled', 'default']).exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('ModifyInstanceMaintenanceOptions'),
      Version: z.literal('2016-11-15'),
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
    z.object({
      Action: z.literal('ModifyInstanceMaintenanceOptions'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
