import { os } from '@orpc/server'
import * as z from 'zod'
import { TagSchema } from '../components'

export const getActionCreatePolicy = os
  .route({
    method: 'GET',
    path: '/#Action=CreatePolicy',
    description:
      '<p>Creates a new managed policy for your Amazon Web Services account.</p> <p>This operation creates a policy version with a version identifier of <code>v1</code> and sets v1 as the policy\'s default version. For more information about policy versions, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-versions.html">Versioning for managed policies</a> in the <i>IAM User Guide</i>.</p> <p>As a best practice, you can validate your IAM policies. To learn more, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_policy-validator.html">Validating IAM policies</a> in the <i>IAM User Guide</i>.</p> <p>For more information about managed policies in general, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      PolicyName: z
        .string()
        .regex(/[\w+=,.@-]+/)
        .min(1)
        .max(128),
      Path: z
        .string()
        .regex(/((\/[A-Za-z0-9\.,\+@=_-]+)*)\//)
        .min(1)
        .max(512)
        .exactOptional(),
      PolicyDocument: z
        .string()
        .regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
        .min(1)
        .max(131072),
      Description: z.string().max(1000).exactOptional(),
      Tags: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TagSchema).max(50),
        )
        .exactOptional(),
      Action: z.literal('CreatePolicy'),
      Version: z.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreatePolicy = os
  .route({
    method: 'POST',
    path: '/#Action=CreatePolicy',
    description:
      '<p>Creates a new managed policy for your Amazon Web Services account.</p> <p>This operation creates a policy version with a version identifier of <code>v1</code> and sets v1 as the policy\'s default version. For more information about policy versions, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-versions.html">Versioning for managed policies</a> in the <i>IAM User Guide</i>.</p> <p>As a best practice, you can validate your IAM policies. To learn more, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_policy-validator.html">Validating IAM policies</a> in the <i>IAM User Guide</i>.</p> <p>For more information about managed policies in general, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('CreatePolicy'), Version: z.literal('2010-05-08') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
