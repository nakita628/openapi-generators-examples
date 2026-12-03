import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionListPolicyVersions = os
  .route({
    method: 'GET',
    path: '/#Action=ListPolicyVersions',
    description:
      '<p>Lists information about the versions of the specified managed policy, including the version that is currently set as the policy\'s default version.</p> <p>For more information about managed policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>.</p>',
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
      Marker: z
        .string()
        .regex(/[\u0020-\u00FF]+/)
        .min(1)
        .max(320)
        .exactOptional(),
      MaxItems: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      Action: z.literal('ListPolicyVersions'),
      Version: z.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionListPolicyVersions = os
  .route({
    method: 'POST',
    path: '/#Action=ListPolicyVersions',
    description:
      '<p>Lists information about the versions of the specified managed policy, including the version that is currently set as the policy\'s default version.</p> <p>For more information about managed policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxItems: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      Action: z.literal('ListPolicyVersions'),
      Version: z.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
