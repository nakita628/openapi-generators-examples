import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionGetInstanceProfile = os
  .route({
    method: 'GET',
    path: '/#Action=GetInstanceProfile',
    description:
      ' Retrieves information about the specified instance profile, including the instance profile\'s path, GUID, ARN, and role. For more information about instance profiles, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_switch-role-ec2_instance-profiles.html">Using instance profiles</a> in the <i>IAM User Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      InstanceProfileName: z
        .string()
        .regex(/[\w+=,.@-]+/)
        .min(1)
        .max(128),
      Action: z.literal('GetInstanceProfile'),
      Version: z.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetInstanceProfile = os
  .route({
    method: 'POST',
    path: '/#Action=GetInstanceProfile',
    description:
      ' Retrieves information about the specified instance profile, including the instance profile\'s path, GUID, ARN, and role. For more information about instance profiles, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_switch-role-ec2_instance-profiles.html">Using instance profiles</a> in the <i>IAM User Guide</i>.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('GetInstanceProfile'), Version: z.literal('2010-05-08') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
