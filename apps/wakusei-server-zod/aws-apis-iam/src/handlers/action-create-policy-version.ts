import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionCreatePolicyVersion = os
  .route({
    method: 'GET',
    path: '/#Action=CreatePolicyVersion',
    description:
      '<p>Creates a new version of the specified managed policy. To update a managed policy, you create a new policy version. A managed policy can have up to five versions. If the policy has five versions, you must delete an existing version using <a>DeletePolicyVersion</a> before you create a new version.</p> <p>Optionally, you can set the new version as the policy\'s default version. The default version is the version that is in effect for the IAM users, groups, and roles to which the policy is attached.</p> <p>For more information about managed policy versions, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-versions.html">Versioning for managed policies</a> in the <i>IAM User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      PolicyArn: z
        .string()
        .min(20)
        .max(2048)
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
        }),
      PolicyDocument: z
        .string()
        .regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
        .min(1)
        .max(131072),
      SetAsDefault: z.stringbool().exactOptional(),
      Action: z.literal('CreatePolicyVersion'),
      Version: z.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreatePolicyVersion = os
  .route({
    method: 'POST',
    path: '/#Action=CreatePolicyVersion',
    description:
      '<p>Creates a new version of the specified managed policy. To update a managed policy, you create a new policy version. A managed policy can have up to five versions. If the policy has five versions, you must delete an existing version using <a>DeletePolicyVersion</a> before you create a new version.</p> <p>Optionally, you can set the new version as the policy\'s default version. The default version is the version that is in effect for the IAM users, groups, and roles to which the policy is attached.</p> <p>For more information about managed policy versions, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-versions.html">Versioning for managed policies</a> in the <i>IAM User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('CreatePolicyVersion'), Version: z.literal('2010-05-08') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
