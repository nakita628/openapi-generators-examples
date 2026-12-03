import { os } from '@orpc/server'
import * as z from 'zod'
import { ListKeysResponseSchema } from '../components'

export const postXAmzTargetTrentServiceListKeys = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TrentService.ListKeys',
    description:
      '<p>Gets a list of all KMS keys in the caller\'s Amazon Web Services account and Region.</p> <p> <b>Cross-account use</b>: No. You cannot perform this operation on a KMS key in a different Amazon Web Services account.</p> <p> <b>Required permissions</b>: <a href="https://docs.aws.amazon.com/kms/latest/developerguide/kms-api-permissions-reference.html">kms:ListKeys</a> (IAM policy)</p> <p> <b>Related operations:</b> </p> <ul> <li> <p> <a>CreateKey</a> </p> </li> <li> <p> <a>DescribeKey</a> </p> </li> <li> <p> <a>ListAliases</a> </p> </li> <li> <p> <a>ListResourceTags</a> </p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(z.object({ Limit: z.string().exactOptional(), Marker: z.string().exactOptional() }))
  .output(ListKeysResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
