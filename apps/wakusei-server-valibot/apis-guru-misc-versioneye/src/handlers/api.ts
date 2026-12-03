import { os } from '@orpc/server'
import * as v from 'valibot'

export const getApiV1Scans = os
  .route({
    method: 'GET',
    path: '/api/v1/scans',
    tags: ['Scans'],
    summary: 'Retrieves all scans',
    successDescription: 'scans found',
  })
  .input(v.object({ name: v.optional(v.string()), per_page: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ScansId = os
  .route({
    method: 'GET',
    path: '/api/v1/scans/{id}',
    tags: ['Scans'],
    summary: 'Retrieves a project scan result',
    successDescription: 'scan found',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ScansIdFilesFileId = os
  .route({
    method: 'GET',
    path: '/api/v1/scans/{id}/files/{file_id}',
    tags: ['Scans'],
    summary: 'Retrieves a file object, containing information about dependencies in the file',
    successDescription: 'file found',
  })
  .input(v.object({ id: v.string(), file_id: v.string(), per_page: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
