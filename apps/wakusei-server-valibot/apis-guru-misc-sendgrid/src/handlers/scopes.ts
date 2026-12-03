import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      scopes: v.pipe(
        v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The list of scopes for which this user has access.'),
      ),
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
    }),
  )
  .output(
    v.array(
      v.partial(
        v.object({
          email: v.pipe(v.string(), v.description("Teammate's email")),
          first_name: v.pipe(v.string(), v.description("Teammate's first name")),
          id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Request ID')),
          last_name: v.pipe(v.string(), v.description("Teammate's last name")),
          scope_group_name: v.pipe(
            v.string(),
            v.description(
              'Name of group of scopes associated to page teammate is requesting access to',
            ),
          ),
          username: v.pipe(v.string(), v.description("Teammate's username")),
        }),
      ),
    ),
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
  .input(v.object({ request_id: v.string() }))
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
  .input(v.object({ request_id: v.string() }))
  .output(
    v.partial(
      v.object({
        scope_group_name: v.pipe(
          v.string(),
          v.description('name of feature teammate will be given access to'),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
