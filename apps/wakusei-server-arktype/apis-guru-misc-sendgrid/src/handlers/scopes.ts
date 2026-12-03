import { os } from '@orpc/server'
import { type } from 'arktype'

export const getScopes = os
  .route({
    method: 'GET',
    path: '/scopes',
    tags: ['API Key Permissions'],
    summary: 'Retrieve a list of scopes for which this user has access.',
    description:
      '**This endpoint returns a list of all scopes that this user has access to.**\n\nAPI Keys are used to authenticate with [SendGrid\'s v3 API](https://sendgrid.api-docs.io/v3.0/how-to-use-the-sendgrid-v3-api/api-authorization).\n\nAPI Keys may be assigned certain permissions, or scopes, that limit which API endpoints they are able to access.\n\nThis endpoint returns all the scopes assigned to the key you use to authenticate with it. To retrieve the scopes assigned to another key, you can pass an API key ID to the "Retrieve an existing API key" endpoint.\n\nFor a more detailed explanation of how you can use API Key permissions, please visit our [API Keys documentation](https://sendgrid.com/docs/ui/account-and-settings/api-keys/).',
  })
  .output(
    type({
      scopes: type('string[]')
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('The list of scopes for which this user has access.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScopesRequests = os
  .route({
    method: 'GET',
    path: '/scopes/requests',
    tags: ['Teammates'],
    summary: 'Retrieve access requests',
    description:
      "**This endpoint allows you to retrieve a list of all recent access requests.**\n\nThe Response Header's `link` parameter will include pagination info.",
  })
  .input(
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type(
      type({
        'email?': type('string').describe("Teammate's email"),
        'first_name?': type('string').describe("Teammate's first name"),
        'id?': type('number.integer').describe('Request ID'),
        'last_name?': type('string').describe("Teammate's last name"),
        'scope_group_name?': type('string').describe(
          'Name of group of scopes associated to page teammate is requesting access to',
        ),
        'username?': type('string').describe("Teammate's username"),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteScopesRequestsRequestId = os
  .route({
    method: 'DELETE',
    path: '/scopes/requests/{request_id}',
    tags: ['Teammates'],
    summary: 'Deny access request',
    description:
      "**This endpoint allows you to deny an attempt to access your account.**\n\n**Note:** Only teammate admins may delete a teammate's access request.",
    successStatus: 204,
  })
  .input(type({ request_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchScopesRequestsRequestIdApprove = os
  .route({
    method: 'PATCH',
    path: '/scopes/requests/{request_id}/approve',
    tags: ['Teammates'],
    summary: 'Approve access request',
    description:
      '**This endpoint allows you to approve an access attempt.**\n\n**Note:** Only teammate admins may approve another teammate’s access request.',
  })
  .input(type({ request_id: type('string') }))
  .output(
    type({
      'scope_group_name?': type('string').describe(
        'name of feature teammate will be given access to',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
