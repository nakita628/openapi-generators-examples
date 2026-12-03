import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GrantIdTypeSchema,
  KeyIdTypeSchema,
  ListGrantsResponseSchema,
  PrincipalIdTypeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceListGrantsRouter = t.router({
  postXAmzTargetTrentServiceListGrants: t.procedure
    .input(
      v.object({
        Limit: v.optional(v.string()),
        Marker: v.optional(v.string()),
        KeyId: v.intersect([
          KeyIdTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Returns only grants for the specified KMS key. This parameter is required.</p> <p>Specify the key ID or key ARN of the KMS key. To specify a KMS key in a different Amazon Web Services account, you must use the key ARN.</p> <p>For example:</p> <ul> <li> <p>Key ID: <code>1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> <li> <p>Key ARN: <code>arn:aws:kms:us-east-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> </ul> <p>To get the key ID and key ARN for a KMS key, use <a>ListKeys</a> or <a>DescribeKey</a>.</p>',
            ),
          ),
        ]),
        GrantId: v.optional(
          v.intersect([
            GrantIdTypeSchema,
            v.pipe(
              v.any(),
              v.description(
                'Returns only the grant with the specified grant ID. The grant ID uniquely identifies the grant. ',
              ),
            ),
          ]),
        ),
        GranteePrincipal: v.optional(
          v.intersect([
            PrincipalIdTypeSchema,
            v.pipe(
              v.any(),
              v.description(
                'Returns only grants where the specified principal is the grantee principal for the grant.',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(ListGrantsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
