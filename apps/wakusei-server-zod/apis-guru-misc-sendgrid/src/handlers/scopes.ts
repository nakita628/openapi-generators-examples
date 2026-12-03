import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      scopes: z
        .array(z.string())
        .refine((val) => new Set(val).size === val.length)
        .meta({ description: 'The list of scopes for which this user has access.' }),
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(50)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
    }),
  )
  .output(
    z.array(
      z.object({
        email: z.string().meta({ description: "Teammate's email" }).exactOptional(),
        first_name: z.string().meta({ description: "Teammate's first name" }).exactOptional(),
        id: z.int().meta({ description: 'Request ID' }).exactOptional(),
        last_name: z.string().meta({ description: "Teammate's last name" }).exactOptional(),
        scope_group_name: z
          .string()
          .meta({
            description:
              'Name of group of scopes associated to page teammate is requesting access to',
          })
          .exactOptional(),
        username: z.string().meta({ description: "Teammate's username" }).exactOptional(),
      }),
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
  .input(z.object({ request_id: z.string() }))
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
  .input(z.object({ request_id: z.string() }))
  .output(
    z.object({
      scope_group_name: z
        .string()
        .meta({ description: 'name of feature teammate will be given access to' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
