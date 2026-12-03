import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListPrincipalsResponseSchema, StringSchema } from '../components'

export const postListprincipals = os
  .route({
    method: 'POST',
    path: '/listprincipals',
    description:
      'Lists the principals that you are sharing resources with or that are sharing resources with you.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      resourceOwner: v.pipe(
        v.picklist(['SELF', 'OTHER-ACCOUNTS']),
        v.description(
          '<p>Specifies that you want to list information for only resource shares that match the following:</p> <ul> <li> <p> <b> <code>SELF</code> </b> – principals that your account is sharing resources with</p> </li> <li> <p> <b> <code>OTHER-ACCOUNTS</code> </b> – principals that are sharing resources with your account</p> </li> </ul>',
        ),
      ),
      resourceArn: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specifies that you want to list principal information for the resource share with the specified <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a>.',
          ),
        ),
      ),
      principals: v.optional(
        v.pipe(
          v.array(StringSchema),
          v.description(
            '<p>Specifies that you want to list information for only the listed principals.</p> <p>You can include the following values:</p> <ul> <li> <p>An Amazon Web Services account ID, for example: <code>123456789012</code> </p> </li> <li> <p>An <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of an organization in Organizations, for example: <code>organizations::123456789012:organization/o-exampleorgid</code> </p> </li> <li> <p>An ARN of an organizational unit (OU) in Organizations, for example: <code>organizations::123456789012:ou/o-exampleorgid/ou-examplerootid-exampleouid123</code> </p> </li> <li> <p>An ARN of an IAM role, for example: <code>iam::123456789012:role/rolename</code> </p> </li> <li> <p>An ARN of an IAM user, for example: <code>iam::123456789012user/username</code> </p> </li> </ul> <note> <p>Not all resource types can be shared with IAM roles and users. For more information, see <a href="https://docs.aws.amazon.com/ram/latest/userguide/permissions.html#permissions-rbp-supported-resource-types">Sharing with IAM roles and users</a> in the <i>Resource Access Manager User Guide</i>.</p> </note>',
          ),
        ),
      ),
      resourceType: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '<p>Specifies that you want to list information for only principals associated with resource shares that include the specified resource type.</p> <p>For a list of valid values, query the <a>ListResourceTypes</a> operation.</p>',
          ),
        ),
      ),
      resourceShareArns: v.optional(
        v.pipe(
          v.array(StringSchema),
          v.description(
            'Specifies that you want to list information for only principals associated with the resource shares specified by a list the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.',
          ),
        ),
      ),
    }),
  )
  .output(ListPrincipalsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
