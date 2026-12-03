import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateAccessorOutputSchema,
  DeleteAccessorOutputSchema,
  GetAccessorOutputSchema,
  ListAccessorsOutputSchema,
  TagValueSchema,
} from '../components'

const t = initTRPC.create()

export const accessorsRouter = t.router({
  getAccessors: t.procedure
    .input(
      z.object({
        maxResults: z.int().min(1).max(50).exactOptional(),
        nextToken: z.string().max(128).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListAccessorsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccessors: t.procedure
    .input(
      z.object({
        ClientRequestToken: z
          .string()
          .min(1)
          .max(64)
          .meta({
            description:
              'This is a unique, case-sensitive identifier that you provide to ensure the idempotency of the operation. An idempotent operation completes no more than once. This identifier is required only if you make a service request directly using an HTTP client. It is generated automatically if you use an Amazon Web Services SDK or the Amazon Web Services CLI.',
          }),
        AccessorType: z
          .literal('BILLING_TOKEN')
          .meta({
            description:
              '<p>The type of accessor.</p> <note> <p>Currently, accessor type is restricted to <code>BILLING_TOKEN</code>.</p> </note>',
          }),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              '<p>Tags to assign to the Accessor.</p> <p> Each tag consists of a key and an optional value. You can specify multiple key-value pairs in a single request with an overall maximum of 50 tags allowed per resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
          })
          .exactOptional(),
      }),
    )
    .output(CreateAccessorOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccessorsAccessorId: t.procedure
    .input(z.object({ AccessorId: z.string().min(1).max(32) }))
    .output(GetAccessorOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccessorsAccessorId: t.procedure
    .input(z.object({ AccessorId: z.string().min(1).max(32) }))
    .output(DeleteAccessorOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
