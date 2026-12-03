import { os } from '@orpc/server'
import * as z from 'zod'
import { TagSchema } from '../components'

export const getActionCreateRole = os
  .route({
    method: 'GET',
    path: '/#Action=CreateRole',
    description:
      '<p>Creates a new role for your Amazon Web Services account.</p> <p> For more information about roles, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html">IAM roles</a> in the <i>IAM User Guide</i>. For information about quotas for role names and the number of roles you can create, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html">IAM and STS quotas</a> in the <i>IAM User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Path: z
        .string()
        .regex(/(\u002F)|(\u002F[\u0021-\u007E]+\u002F)/)
        .min(1)
        .max(512)
        .exactOptional(),
      RoleName: z
        .string()
        .regex(/[\w+=,.@-]+/)
        .min(1)
        .max(64),
      AssumeRolePolicyDocument: z
        .string()
        .regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
        .min(1)
        .max(131072),
      Description: z
        .string()
        .regex(/[\u0009\u000A\u000D\u0020-\u007E\u00A1-\u00FF]*/)
        .max(1000)
        .exactOptional(),
      MaxSessionDuration: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(3600).max(43200),
        )
        .exactOptional(),
      PermissionsBoundary: z
        .string()
        .min(20)
        .max(2048)
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
        })
        .exactOptional(),
      Tags: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TagSchema).max(50),
        )
        .exactOptional(),
      Action: z.literal('CreateRole'),
      Version: z.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateRole = os
  .route({
    method: 'POST',
    path: '/#Action=CreateRole',
    description:
      '<p>Creates a new role for your Amazon Web Services account.</p> <p> For more information about roles, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html">IAM roles</a> in the <i>IAM User Guide</i>. For information about quotas for role names and the number of roles you can create, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html">IAM and STS quotas</a> in the <i>IAM User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('CreateRole'), Version: z.literal('2010-05-08') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
