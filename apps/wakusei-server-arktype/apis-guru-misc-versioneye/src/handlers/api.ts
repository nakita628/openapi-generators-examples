import { os } from '@orpc/server'
import { type } from 'arktype'

export const getApiV1Scans = os
  .route({
    method: 'GET',
    path: '/api/v1/scans',
    tags: ['Scans'],
    summary: 'Retrieves all scans',
    successDescription: 'scans found',
  })
  .input(type({ 'name?': type('string'), 'per_page?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ScansId = os
  .route({
    method: 'GET',
    path: '/api/v1/scans/{id}',
    tags: ['Scans'],
    summary: 'Retrieves a project scan result',
    successDescription: 'scan found',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ScansIdFilesFileId = os
  .route({
    method: 'GET',
    path: '/api/v1/scans/{id}/files/{file_id}',
    tags: ['Scans'],
    summary: 'Retrieves a file object, containing information about dependencies in the file',
    successDescription: 'file found',
  })
  .input(type({ id: type('string'), file_id: type('string'), 'per_page?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
