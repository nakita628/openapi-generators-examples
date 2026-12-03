import { os } from '@orpc/server'
import {
  IdentityGetRequestSchema,
  IdentityGetResponseSchema,
  IdentityMatchRequestSchema,
  IdentityMatchResponseSchema,
} from '../components'

export const postIdentityGet = os
  .route({
    method: 'POST',
    path: '/identity/get',
    tags: ['plaid'],
    summary: 'Retrieve identity data',
    description:
      'The `/identity/get` endpoint allows you to retrieve various account holder information on file with the financial institution, including names, emails, phone numbers, and addresses. Only name data is guaranteed to be returned; other fields will be empty arrays if not provided by the institution.\n\nThis request may take some time to complete if identity was not specified as an initial product when creating the Item. This is because Plaid must communicate directly with the institution to retrieve the data.\n\nNote: In API versions 2018-05-22 and earlier, the `owners` object is not returned, and instead identity information is returned in the top level `identity` object. For more details, see [Plaid API versioning](https://plaid.com/docs/api/versioning/#version-2019-05-29).',
  })
  .input(IdentityGetRequestSchema)
  .output(IdentityGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityMatch = os
  .route({
    method: 'POST',
    path: '/identity/match',
    tags: ['plaid'],
    summary: 'Retrieve identity match score',
    description:
      "The `/identity/match` endpoint generates a match score, which indicates how well the provided identity data matches the identity information on file with the account holder's financial institution.\n\nThis request may take some time to complete if Identity was not specified as an initial product when creating the Item. This is because Plaid must communicate directly with the institution to retrieve the data.",
  })
  .input(IdentityMatchRequestSchema)
  .output(IdentityMatchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
