import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionUpdateAssumeRolePolicy = os
  .route({
    method: 'GET',
    path: '/#Action=UpdateAssumeRolePolicy',
    description:
      'Updates the policy that grants an IAM entity permission to assume a role. This is typically referred to as the "role trust policy". For more information about roles, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/roles-toplevel.html">Using roles to delegate permissions and federate identities</a>.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      RoleName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
      PolicyDocument: v.pipe(
        v.string(),
        v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
        v.minCodePoints(1),
        v.maxCodePoints(131072),
      ),
      Action: v.literal('UpdateAssumeRolePolicy'),
      Version: v.literal('2010-05-08'),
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
    v.object({ Action: v.literal('UpdateAssumeRolePolicy'), Version: v.literal('2010-05-08') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
