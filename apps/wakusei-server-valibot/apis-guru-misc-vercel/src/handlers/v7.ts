import { os } from '@orpc/server'
import * as v from 'valibot'

export const postV7Certs = os
  .route({
    method: 'POST',
    path: '/v7/certs',
    tags: ['certs'],
    summary: 'Issue a new cert',
    description: 'Issue a new cert',
  })
  .input(
    v.object({
      teamId: v.optional(v.string()),
      cns: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('The common names the cert should be issued for'),
        ),
      ),
    }),
  )
  .output(
    v.object({
      autoRenew: v.boolean(),
      cns: v.array(v.string()),
      createdAt: v.number(),
      expiresAt: v.number(),
      id: v.string(),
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
    v.object({
      teamId: v.optional(v.string()),
      ca: v.pipe(v.string(), v.description('The certificate authority')),
      cert: v.pipe(v.string(), v.description('The certificate')),
      key: v.pipe(v.string(), v.description('The certificate key')),
      skipValidation: v.optional(
        v.pipe(v.boolean(), v.description('Skip validation of the certificate')),
      ),
    }),
  )
  .output(
    v.object({
      autoRenew: v.boolean(),
      cns: v.array(v.string()),
      createdAt: v.number(),
      expiresAt: v.number(),
      id: v.string(),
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
    v.object({
      id: v.pipe(v.string(), v.description('The cert id')),
      teamId: v.optional(v.string()),
    }),
  )
  .output(
    v.object({
      autoRenew: v.boolean(),
      cns: v.array(v.string()),
      createdAt: v.number(),
      expiresAt: v.number(),
      id: v.string(),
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
    v.object({
      id: v.pipe(v.string(), v.description('The cert id to remove')),
      teamId: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
