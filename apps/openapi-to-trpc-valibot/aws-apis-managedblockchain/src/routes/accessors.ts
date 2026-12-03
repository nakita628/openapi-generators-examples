import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
          nextToken: v.pipe(v.string(), v.maxCodePoints(128)),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .output(ListAccessorsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccessors: t.procedure
    .input(
      v.object({
        ClientRequestToken: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            'This is a unique, case-sensitive identifier that you provide to ensure the idempotency of the operation. An idempotent operation completes no more than once. This identifier is required only if you make a service request directly using an HTTP client. It is generated automatically if you use an Amazon Web Services SDK or the Amazon Web Services CLI.',
          ),
        ),
        AccessorType: v.pipe(
          v.literal('BILLING_TOKEN'),
          v.description(
            '<p>The type of accessor.</p> <note> <p>Currently, accessor type is restricted to <code>BILLING_TOKEN</code>.</p> </note>',
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              '<p>Tags to assign to the Accessor.</p> <p> Each tag consists of a key and an optional value. You can specify multiple key-value pairs in a single request with an overall maximum of 50 tags allowed per resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
            ),
          ),
        ),
      }),
    )
    .output(CreateAccessorOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccessorsAccessorId: t.procedure
    .input(v.object({ AccessorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)) }))
    .output(GetAccessorOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccessorsAccessorId: t.procedure
    .input(v.object({ AccessorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)) }))
    .output(DeleteAccessorOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
