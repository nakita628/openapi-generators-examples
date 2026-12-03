import { os } from '@orpc/server'
import * as z from 'zod'
import {
  GrantIdTypeSchema,
  KeyIdTypeSchema,
  ListGrantsResponseSchema,
  PrincipalIdTypeSchema,
} from '../components'

export const postXAmzTargetTrentServiceListGrants = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TrentService.ListGrants',
    description:
      '<p>Gets a list of all grants for the specified KMS key. </p> <p>You must specify the KMS key in all requests. You can filter the grant list by grant ID or grantee principal.</p> <p>For detailed information about grants, including grant terminology, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/grants.html">Grants in KMS</a> in the <i> <i>Key Management Service Developer Guide</i> </i>. For examples of working with grants in several programming languages, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/programming-grants.html">Programming grants</a>. </p> <note> <p>The <code>GranteePrincipal</code> field in the <code>ListGrants</code> response usually contains the user or role designated as the grantee principal in the grant. However, when the grantee principal in the grant is an Amazon Web Services service, the <code>GranteePrincipal</code> field contains the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html#principal-services">service principal</a>, which might represent several different grantee principals.</p> </note> <p> <b>Cross-account use</b>: Yes. To perform this operation on a KMS key in a different Amazon Web Services account, specify the key ARN in the value of the <code>KeyId</code> parameter.</p> <p> <b>Required permissions</b>: <a href="https://docs.aws.amazon.com/kms/latest/developerguide/kms-api-permissions-reference.html">kms:ListGrants</a> (key policy)</p> <p> <b>Related operations:</b> </p> <ul> <li> <p> <a>CreateGrant</a> </p> </li> <li> <p> <a>ListRetirableGrants</a> </p> </li> <li> <p> <a>RetireGrant</a> </p> </li> <li> <p> <a>RevokeGrant</a> </p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Limit: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      KeyId: z.intersection(
        KeyIdTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Returns only grants for the specified KMS key. This parameter is required.</p> <p>Specify the key ID or key ARN of the KMS key. To specify a KMS key in a different Amazon Web Services account, you must use the key ARN.</p> <p>For example:</p> <ul> <li> <p>Key ID: <code>1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> <li> <p>Key ARN: <code>arn:aws:kms:us-east-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> </ul> <p>To get the key ID and key ARN for a KMS key, use <a>ListKeys</a> or <a>DescribeKey</a>.</p>',
          }),
      ),
      GrantId: z
        .intersection(
          GrantIdTypeSchema,
          z
            .any()
            .meta({
              description:
                'Returns only the grant with the specified grant ID. The grant ID uniquely identifies the grant. ',
            }),
        )
        .exactOptional(),
      GranteePrincipal: z
        .intersection(
          PrincipalIdTypeSchema,
          z
            .any()
            .meta({
              description:
                'Returns only grants where the specified principal is the grantee principal for the grant.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListGrantsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
