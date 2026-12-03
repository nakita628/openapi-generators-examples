import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ClientCertificateSchema,
  ClientCertificatesSchema,
  PatchOperationSchema,
  StringSchema,
} from '../components'

export const getClientcertificatesClientcertificateId = os
  .route({
    method: 'GET',
    path: '/clientcertificates/{clientcertificate_id}',
    description: 'Gets information about the current ClientCertificate resource.',
    successDescription: 'Success',
  })
  .input(type({ clientcertificate_id: type('string') }))
  .output(ClientCertificateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteClientcertificatesClientcertificateId = os
  .route({
    method: 'DELETE',
    path: '/clientcertificates/{clientcertificate_id}',
    description: 'Deletes the ClientCertificate resource.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(type({ clientcertificate_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchClientcertificatesClientcertificateId = os
  .route({
    method: 'PATCH',
    path: '/clientcertificates/{clientcertificate_id}',
    description: 'Changes information about an ClientCertificate resource.',
    successDescription: 'Success',
  })
  .input(
    type({
      clientcertificate_id: type('string'),
      'patchOperations?': type(PatchOperationSchema)
        .array()
        .describe(
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
        ),
    }),
  )
  .output(ClientCertificateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClientcertificates = os
  .route({
    method: 'GET',
    path: '/clientcertificates',
    description: 'Gets a collection of ClientCertificate resources.',
    successDescription: 'Success',
  })
  .input(
    type({
      'position?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ClientCertificatesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postClientcertificates = os
  .route({
    method: 'POST',
    path: '/clientcertificates',
    description: 'Generates a ClientCertificate resource.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    type({
      'description?': type('string').describe('The description of the ClientCertificate.'),
      'tags?': type({ '[string]': StringSchema }).describe(
        'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
      ),
    }),
  )
  .output(ClientCertificateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
