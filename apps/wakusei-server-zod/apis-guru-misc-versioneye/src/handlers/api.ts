import { os } from '@orpc/server'
import * as z from 'zod'

export const getApiV1Scans = os
  .route({
    method: 'GET',
    path: '/api/v1/scans',
    tags: ['Scans'],
    summary: 'Retrieves all scans',
    successDescription: 'scans found',
  })
  .input(z.object({ name: z.string().exactOptional(), per_page: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ScansId = os
  .route({
    method: 'GET',
    path: '/api/v1/scans/{id}',
    tags: ['Scans'],
    summary: 'Retrieves a project scan result',
    successDescription: 'scan found',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ScansIdFilesFileId = os
  .route({
    method: 'GET',
    path: '/api/v1/scans/{id}/files/{file_id}',
    tags: ['Scans'],
    summary: 'Retrieves a file object, containing information about dependencies in the file',
    successDescription: 'file found',
  })
  .input(z.object({ id: z.string(), file_id: z.string(), per_page: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
