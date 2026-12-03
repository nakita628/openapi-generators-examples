import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreateAccessorOutputSchema,
  DeleteAccessorOutputSchema,
  GetAccessorOutputSchema,
  ListAccessorsOutputSchema,
  TagValueSchema,
} from '../components'

export const getAccessors = os
  .route({
    method: 'GET',
    path: '/accessors',
    description:
      'Returns a list of the accessors and their properties. Accessor objects are containers that have the information required for token based access to your Ethereum nodes.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50),
        )
        .exactOptional(),
      nextToken: z.string().max(128).exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(ListAccessorsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccessors = os
  .route({
    method: 'POST',
    path: '/accessors',
    description:
      'Creates a new accessor for use with Managed Blockchain Ethereum nodes. An accessor contains information required for token based access to your Ethereum nodes.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccessorsAccessorId = os
  .route({
    method: 'GET',
    path: '/accessors/{AccessorId}',
    description:
      'Returns detailed information about an accessor. An accessor object is a container that has the information required for token based access to your Ethereum nodes.',
    successDescription: 'Success',
  })
  .input(z.object({ AccessorId: z.string().min(1).max(32) }))
  .output(GetAccessorOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccessorsAccessorId = os
  .route({
    method: 'DELETE',
    path: '/accessors/{AccessorId}',
    description:
      'Deletes an accessor that your Amazon Web Services account owns. An accessor object is a container that has the information required for token based access to your Ethereum nodes including, the <code>BILLING_TOKEN</code>. After an accessor is deleted, the status of the accessor changes from <code>AVAILABLE</code> to <code>PENDING_DELETION</code>. An accessor in the <code>PENDING_DELETION</code> state can’t be used for new WebSocket requests or HTTP requests. However, WebSocket connections that were initiated while the accessor was in the <code>AVAILABLE</code> state remain open until they expire (up to 2 hours).',
    successDescription: 'Success',
  })
  .input(z.object({ AccessorId: z.string().min(1).max(32) }))
  .output(DeleteAccessorOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
