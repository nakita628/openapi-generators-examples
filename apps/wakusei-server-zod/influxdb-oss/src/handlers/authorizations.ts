import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AuthorizationPostRequestSchema,
  AuthorizationSchema,
  AuthorizationsSchema,
} from '../components'

export const getAuthorizations = os
  .route({
    method: 'GET',
    path: '/authorizations',
    tags: ['Authorizations (API tokens)', 'Security and access endpoints'],
    summary: 'List authorizations',
    description:
      "Lists authorizations.\n\nTo limit which authorizations are returned, pass query parameters in your request.\nIf no query parameters are passed, InfluxDB returns all authorizations.\n\n#### InfluxDB Cloud\n\n- InfluxDB Cloud doesn't expose [API token](https://docs.influxdata.com/influxdb/latest/reference/glossary/#token)\n  values in `GET /api/v2/authorizations` responses;\n  returns `token: redacted` for all authorizations.\n\n#### Required permissions\n\nTo retrieve an authorization, the request must use an API token that has the\nfollowing permissions:\n\n- `read-authorizations`\n- `read-user` for the user that the authorization is scoped to\n\n#### Related guides\n\n- [View tokens](https://docs.influxdata.com/influxdb/latest/security/tokens/view-tokens/)\n",
    successDescription:
      'Success. The response body contains a list of authorizations.\n\nIf the response body is missing authorizations that you expect, check that the API\ntoken used in the request has `read-user` permission for the users (`userID` property value)\nin those authorizations.\n\n#### InfluxDB OSS\n\n- **Warning**: The response body contains authorizations with their\n  [API token](https://docs.influxdata.com/influxdb/latest/reference/glossary/#token) values in clear text.\n- If the request uses an  _[operator token](https://docs.influxdata.com/influxdb/latest/security/tokens/#operator-token)_,\n  InfluxDB OSS returns authorizations for all organizations in the instance.\n',
  })
  .input(
    z.object({
      userID: z.string().exactOptional(),
      user: z.string().exactOptional(),
      orgID: z.string().exactOptional(),
      org: z.string().exactOptional(),
      token: z.string().exactOptional(),
    }),
  )
  .output(AuthorizationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthorizations = os
  .route({
    method: 'POST',
    path: '/authorizations',
    tags: ['Authorizations (API tokens)', 'Security and access endpoints'],
    summary: 'Create an authorization',
    description:
      "Creates an authorization and returns the authorization with the\ngenerated API [token](https://docs.influxdata.com/influxdb/latest/reference/glossary/#token).\n\nUse this endpoint to create an authorization, which generates an API token\nwith permissions to `read` or `write` to a specific resource or `type` of resource.\nThe API token is the authorization's `token` property value.\n\nTo follow best practices for secure API token generation and retrieval,\nInfluxDB enforces access restrictions on API tokens.\n\n  - InfluxDB allows access to the API token value immediately after the authorization is created.\n  - You can’t change access (read/write) permissions for an API token after it’s created.\n  - Tokens stop working when the user who created the token is deleted.\n\nWe recommend the following for managing your tokens:\n\n  - Create a generic user to create and manage tokens for writing data.\n  - Store your tokens in a secure password vault for future access.\n\n#### Required permissions\n\n- `write-authorizations`\n- `write-user` for the user that the authorization is scoped to\n\n#### Related guides\n\n- [Create a token](https://docs.influxdata.com/influxdb/latest/security/tokens/create-token/)\n",
    successStatus: 201,
    successDescription:
      'Success. The authorization is created. The response body contains the\nauthorization.\n',
  })
  .input(AuthorizationPostRequestSchema)
  .output(AuthorizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthorizationsAuthID = os
  .route({
    method: 'GET',
    path: '/authorizations/{authID}',
    tags: ['Authorizations (API tokens)', 'Security and access endpoints'],
    summary: 'Retrieve an authorization',
    description:
      "Retrieves an authorization.\n\nUse this endpoint to retrieve information about an API token, including\nthe token's permissions and the user that the token is scoped to.\n\n#### InfluxDB OSS\n\n- InfluxDB OSS returns\n  [API token](https://docs.influxdata.com/influxdb/latest/reference/glossary/#token) values in authorizations.\n- If the request uses an _[operator token](https://docs.influxdata.com/influxdb/latest/security/tokens/#operator-token)_,\n  InfluxDB OSS returns authorizations for all organizations in the instance.\n\n#### Related guides\n\n- [View tokens](https://docs.influxdata.com/influxdb/latest/security/tokens/view-tokens/)\n",
    successDescription: 'Success. The response body contains the authorization.',
  })
  .input(z.object({ authID: z.string() }))
  .output(AuthorizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAuthorizationsAuthID = os
  .route({
    method: 'DELETE',
    path: '/authorizations/{authID}',
    tags: ['Authorizations (API tokens)', 'Security and access endpoints'],
    summary: 'Delete an authorization',
    description:
      "Deletes an authorization.\n\nUse the endpoint to delete an API token.\n\nIf you want to disable an API token instead of delete it,\n[update the authorization's status to `inactive`](#operation/PatchAuthorizationsID).\n",
    successStatus: 204,
    successDescription: 'Success. The authorization is deleted.',
  })
  .input(z.object({ authID: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAuthorizationsAuthID = os
  .route({
    method: 'PATCH',
    path: '/authorizations/{authID}',
    tags: ['Authorizations (API tokens)', 'Security and access endpoints'],
    summary: 'Update an API token to be active or inactive',
    description:
      "Updates an authorization.\n\nUse this endpoint to set an API token's status to be _active_ or _inactive_.\nInfluxDB rejects requests that use inactive API tokens.\n",
    successDescription: 'Success. The response body contains the updated authorization.',
  })
  .input(
    z.object({
      authID: z.string(),
      status: z
        .enum(['active', 'inactive'])
        .default('active')
        .meta({
          description:
            'Status of the token. If `inactive`, InfluxDB rejects requests that use the token.',
        })
        .exactOptional(),
      description: z.string().meta({ description: 'A description of the token.' }).exactOptional(),
    }),
  )
  .output(AuthorizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
