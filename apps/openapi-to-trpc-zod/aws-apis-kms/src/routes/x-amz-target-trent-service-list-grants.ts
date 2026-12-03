import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
