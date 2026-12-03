import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionGetInstanceProfile = os
  .route({
    method: 'GET',
    path: '/#Action=GetInstanceProfile',
    description:
      ' Retrieves information about the specified instance profile, including the instance profile\'s path, GUID, ARN, and role. For more information about instance profiles, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_switch-role-ec2_instance-profiles.html">Using instance profiles</a> in the <i>IAM User Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    type({
      InstanceProfileName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Action: type("'GetInstanceProfile'"),
      Version: type("'2010-05-08'"),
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
  .input(type({ Action: type("'GetInstanceProfile'"), Version: type("'2010-05-08'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
