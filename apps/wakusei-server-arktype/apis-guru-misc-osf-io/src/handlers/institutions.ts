import { os } from '@orpc/server'
import { type } from 'arktype'

export const getInstitutions = os
  .route({
    method: 'GET',
    path: '/institutions/',
    tags: ['Institutions'],
    summary: 'List all institutions',
    description:
      '\nA paginated list of all verified institutions.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 institutions. Each resource in the array is a separate institution object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nThis request should never return an error.\n#### Filtering\nYou can optionally request that the response only include institutions that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/institutions/?filter[id]=cos.\n\nInstitutions may be filtered by their `id`, `name`, and `auth_url`',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstitutionsInstitutionId = os
  .route({
    method: 'GET',
    path: '/institutions/{institution_id}/',
    tags: ['Institutions'],
    summary: 'Retrieve an institution',
    description:
      'Retrieves the details of an institution\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested institution, if the request was successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
  })
  .input(type({ institution_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstitutionsInstitutionIdNodes = os
  .route({
    method: 'GET',
    path: '/institutions/{institution_id}/nodes/',
    tags: ['Institutions'],
    summary: 'List all affiliated nodes',
    description:
      'A paginated list of all nodes affiliated with an institution.\n#### Versioning\nAs of version `2.2`, affiliated components (in addition to affiliated top-level projects) are returned from this endpoint.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 nodes. Each resource in the array is a separate nodes object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.\n#### Filtering\nYou can optionally request that the response only include nodes that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/institutions/cos/nodes?filter[title]=science.\n\nNodes may be filtered by their `id`, `title`, `description`, `public`, `tags`, `category`, `date_created`, `date_modified`, `root`, `parent`, `contributors`, and `preprint`',
  })
  .input(type({ institution_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstitutionsInstitutionIdRegistrations = os
  .route({
    method: 'GET',
    path: '/institutions/{institution_id}/registrations/',
    tags: ['Institutions'],
    summary: 'List all affiliated registrations',
    description:
      'A paginated list of all registrations affiliated with an institution.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 registrations. Each resource in the array is a separate users object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.\n#### Filtering\nYou can optionally request that the response only include registrations that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/institutions/cos/registrations?filter[title]=science.\n\nRegistrations may be filtered by their  `id`, `title`, `description`, `public`, `tags`, `category`, `date_created`, `date_modified`, `root`, `parent`, `contributors`, and `preprint`',
  })
  .input(type({ institution_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstitutionsInstitutionIdUsers = os
  .route({
    method: 'GET',
    path: '/institutions/{institution_id}/users/',
    tags: ['Institutions'],
    summary: 'List all affiliated users',
    description:
      'A paginated list of all users affiliated with an institution.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 users. Each resource in the array is a separate users object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.\n#### Filtering\nYou can optionally request that the response only include users that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/institutions/cos/users?filter[family_name]=Nosek.\n\nUsers may be filtered by their `id`, `full_name`, `given_name`, `middle_names`, and `family_name`',
  })
  .input(type({ institution_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
