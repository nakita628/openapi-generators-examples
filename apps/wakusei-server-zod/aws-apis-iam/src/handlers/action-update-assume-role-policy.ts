import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionUpdateAssumeRolePolicy = os
  .route({
    method: 'GET',
    path: '/#Action=UpdateAssumeRolePolicy',
    description:
      'Updates the policy that grants an IAM entity permission to assume a role. This is typically referred to as the "role trust policy". For more information about roles, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/roles-toplevel.html">Using roles to delegate permissions and federate identities</a>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      RoleName: z
        .string()
        .regex(/[\w+=,.@-]+/)
        .min(1)
        .max(64),
      PolicyDocument: z
        .string()
        .regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
        .min(1)
        .max(131072),
      Action: z.literal('UpdateAssumeRolePolicy'),
      Version: z.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionUpdateAssumeRolePolicy = os
  .route({
    method: 'POST',
    path: '/#Action=UpdateAssumeRolePolicy',
    description:
      'Updates the policy that grants an IAM entity permission to assume a role. This is typically referred to as the "role trust policy". For more information about roles, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/roles-toplevel.html">Using roles to delegate permissions and federate identities</a>.',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('UpdateAssumeRolePolicy'), Version: z.literal('2010-05-08') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
