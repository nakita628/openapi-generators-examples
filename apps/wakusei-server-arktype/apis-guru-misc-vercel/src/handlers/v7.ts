import { os } from '@orpc/server'
import { type } from 'arktype'

export const postV7Certs = os
  .route({
    method: 'POST',
    path: '/v7/certs',
    tags: ['certs'],
    summary: 'Issue a new cert',
    description: 'Issue a new cert',
  })
  .input(
    type({
      'teamId?': type('string'),
      'cns?': type('string[]').describe('The common names the cert should be issued for'),
    }),
  )
  .output(
    type({
      autoRenew: 'boolean',
      cns: 'string[]',
      createdAt: 'number',
      expiresAt: 'number',
      id: 'string',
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
    type({
      'teamId?': type('string'),
      ca: type('string').describe('The certificate authority'),
      cert: type('string').describe('The certificate'),
      key: type('string').describe('The certificate key'),
      'skipValidation?': type('boolean').describe('Skip validation of the certificate'),
    }),
  )
  .output(
    type({
      autoRenew: 'boolean',
      cns: 'string[]',
      createdAt: 'number',
      expiresAt: 'number',
      id: 'string',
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
  .input(type({ id: type('string').describe('The cert id'), 'teamId?': type('string') }))
  .output(
    type({
      autoRenew: 'boolean',
      cns: 'string[]',
      createdAt: 'number',
      expiresAt: 'number',
      id: 'string',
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
  .input(type({ id: type('string').describe('The cert id to remove'), 'teamId?': type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
