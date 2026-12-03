import { os } from '@orpc/server'
import * as z from 'zod'

export const postV7Certs = os
  .route({
    method: 'POST',
    path: '/v7/certs',
    tags: ['certs'],
    summary: 'Issue a new cert',
    description: 'Issue a new cert',
  })
  .input(
    z.object({
      teamId: z.string().exactOptional(),
      cns: z
        .array(z.string())
        .meta({ description: 'The common names the cert should be issued for' })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      autoRenew: z.boolean(),
      cns: z.array(z.string()),
      createdAt: z.number(),
      expiresAt: z.number(),
      id: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV7Certs = os
  .route({
    method: 'PUT',
    path: '/v7/certs',
    tags: ['certs'],
    summary: 'Upload a cert',
    description: 'Upload a cert',
  })
  .input(
    z.object({
      teamId: z.string().exactOptional(),
      ca: z.string().meta({ description: 'The certificate authority' }),
      cert: z.string().meta({ description: 'The certificate' }),
      key: z.string().meta({ description: 'The certificate key' }),
      skipValidation: z
        .boolean()
        .meta({ description: 'Skip validation of the certificate' })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      autoRenew: z.boolean(),
      cns: z.array(z.string()),
      createdAt: z.number(),
      expiresAt: z.number(),
      id: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV7CertsId = os
  .route({
    method: 'GET',
    path: '/v7/certs/{id}',
    tags: ['certs'],
    summary: 'Get cert by id',
    description: 'Get cert by id',
  })
  .input(
    z.object({
      id: z.string().meta({ description: 'The cert id' }),
      teamId: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      autoRenew: z.boolean(),
      cns: z.array(z.string()),
      createdAt: z.number(),
      expiresAt: z.number(),
      id: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV7CertsId = os
  .route({
    method: 'DELETE',
    path: '/v7/certs/{id}',
    tags: ['certs'],
    summary: 'Remove cert',
    description: 'Remove cert',
  })
  .input(
    z.object({
      id: z.string().meta({ description: 'The cert id to remove' }),
      teamId: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
