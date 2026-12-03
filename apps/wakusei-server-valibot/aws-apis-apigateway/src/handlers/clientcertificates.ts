import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ clientcertificate_id: v.string() }))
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
  .input(v.object({ clientcertificate_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchClientcertificatesClientcertificateId = os
  .route({
    method: 'PATCH',
    path: '/clientcertificates/{clientcertificate_id}',
    description: 'Changes information about an ClientCertificate resource.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      clientcertificate_id: v.string(),
      patchOperations: v.optional(
        v.pipe(
          v.array(PatchOperationSchema),
          v.description(
            'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          ),
        ),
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
    v.object({
      position: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.partial(
      v.object({
        description: v.pipe(v.string(), v.description('The description of the ClientCertificate.')),
        tags: v.pipe(
          v.record(v.string(), StringSchema),
          v.description(
            'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
          ),
        ),
      }),
    ),
  )
  .output(ClientCertificateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
