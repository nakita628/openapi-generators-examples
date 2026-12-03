import { os } from '@orpc/server'
import {
  InstitutionsGetByIdRequestSchema,
  InstitutionsGetByIdResponseSchema,
  InstitutionsGetRequestSchema,
  InstitutionsGetResponseSchema,
  InstitutionsSearchRequestSchema,
  InstitutionsSearchResponseSchema,
} from '../components'

export const postInstitutionsGet = os
  .route({
    method: 'POST',
    path: '/institutions/get',
    tags: ['plaid'],
    summary: 'Get details of all supported institutions',
    description:
      'Returns a JSON response containing details on all financial institutions currently supported by Plaid. Because Plaid supports thousands of institutions, results are paginated.\n\nIf there is no overlap between an institution’s enabled products and a client’s enabled products, then the institution will be filtered out from the response. As a result, the number of institutions returned may not match the count specified in the call.',
  })
  .input(InstitutionsGetRequestSchema)
  .output(InstitutionsGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInstitutionsGetById = os
  .route({
    method: 'POST',
    path: '/institutions/get_by_id',
    tags: ['plaid'],
    summary: 'Get details of an institution',
    description:
      'Returns a JSON response containing details on a specified financial institution currently supported by Plaid.\n\nVersioning note: API versions 2019-05-29 and earlier allow use of the `public_key` parameter instead of the `client_id` and `secret` to authenticate to this endpoint. The `public_key` has been deprecated; all customers are encouraged to use `client_id` and `secret` instead.\n',
  })
  .input(InstitutionsGetByIdRequestSchema)
  .output(InstitutionsGetByIdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInstitutionsSearch = os
  .route({
    method: 'POST',
    path: '/institutions/search',
    tags: ['plaid'],
    summary: 'Search institutions',
    description:
      'Returns a JSON response containing details for institutions that match the query parameters, up to a maximum of ten institutions per query.\n\nVersioning note: API versions 2019-05-29 and earlier allow use of the `public_key` parameter instead of the `client_id` and `secret` parameters to authenticate to this endpoint. The `public_key` parameter has since been deprecated; all customers are encouraged to use `client_id` and `secret` instead.\n',
  })
  .input(InstitutionsSearchRequestSchema)
  .output(InstitutionsSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
