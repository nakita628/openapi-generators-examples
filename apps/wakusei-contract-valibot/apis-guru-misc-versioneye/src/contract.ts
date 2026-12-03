import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  getApiV1Scans: oc
    .route({
      method: 'GET',
      path: '/api/v1/scans',
      tags: ['Scans'],
      summary: 'Retrieves all scans',
      successDescription: 'scans found',
    })
    .input(v.object({ name: v.optional(v.string()), per_page: v.optional(v.string()) })),
  getApiV1ScansId: oc
    .route({
      method: 'GET',
      path: '/api/v1/scans/{id}',
      tags: ['Scans'],
      summary: 'Retrieves a project scan result',
      successDescription: 'scan found',
    })
    .input(v.object({ id: v.string() })),
  getApiV1ScansIdFilesFileId: oc
    .route({
      method: 'GET',
      path: '/api/v1/scans/{id}/files/{file_id}',
      tags: ['Scans'],
      summary: 'Retrieves a file object, containing information about dependencies in the file',
      successDescription: 'file found',
    })
    .input(v.object({ id: v.string(), file_id: v.string(), per_page: v.optional(v.string()) })),
}
