import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getApiV1Scans: oc
    .route({
      method: 'GET',
      path: '/api/v1/scans',
      tags: ['Scans'],
      summary: 'Retrieves all scans',
      successDescription: 'scans found',
    })
    .input(type({ 'name?': type('string'), 'per_page?': type('string') })),
  getApiV1ScansId: oc
    .route({
      method: 'GET',
      path: '/api/v1/scans/{id}',
      tags: ['Scans'],
      summary: 'Retrieves a project scan result',
      successDescription: 'scan found',
    })
    .input(type({ id: type('string') })),
  getApiV1ScansIdFilesFileId: oc
    .route({
      method: 'GET',
      path: '/api/v1/scans/{id}/files/{file_id}',
      tags: ['Scans'],
      summary: 'Retrieves a file object, containing information about dependencies in the file',
      successDescription: 'file found',
    })
    .input(type({ id: type('string'), file_id: type('string'), 'per_page?': type('string') })),
}
