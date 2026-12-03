import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ clientcertificate_id: z.string() }))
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
  .input(z.object({ clientcertificate_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchClientcertificatesClientcertificateId = os
  .route({
    method: 'PATCH',
    path: '/clientcertificates/{clientcertificate_id}',
    description: 'Changes information about an ClientCertificate resource.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      clientcertificate_id: z.string(),
      patchOperations: z
        .array(PatchOperationSchema)
        .meta({
          description:
            'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
        })
        .exactOptional(),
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
    z.object({
      position: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      description: z
        .string()
        .meta({ description: 'The description of the ClientCertificate.' })
        .exactOptional(),
      tags: z
        .record(z.string(), StringSchema)
        .meta({
          description:
            'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
        })
        .exactOptional(),
    }),
  )
  .output(ClientCertificateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
