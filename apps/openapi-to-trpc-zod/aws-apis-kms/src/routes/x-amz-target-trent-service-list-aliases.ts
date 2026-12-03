import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { KeyIdTypeSchema, ListAliasesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceListAliasesRouter = t.router({
  postXAmzTargetTrentServiceListAliases: t.procedure
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        KeyId: z
          .intersection(
            KeyIdTypeSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Lists only aliases that are associated with the specified KMS key. Enter a KMS key in your Amazon Web Services account. </p> <p>This parameter is optional. If you omit it, <code>ListAliases</code> returns all aliases in the account and Region.</p> <p>Specify the key ID or key ARN of the KMS key.</p> <p>For example:</p> <ul> <li> <p>Key ID: <code>1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> <li> <p>Key ARN: <code>arn:aws:kms:us-east-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> </ul> <p>To get the key ID and key ARN for a KMS key, use <a>ListKeys</a> or <a>DescribeKey</a>.</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListAliasesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
