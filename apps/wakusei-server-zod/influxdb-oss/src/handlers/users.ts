import { os } from '@orpc/server'
import * as z from 'zod'
import { UserResponseSchema, UserSchema, UsersSchema } from '../components'

export const postUsersUserIDPassword = os
  .route({
    method: 'POST',
    path: '/users/{userID}/password',
    tags: ['Security and access endpoints', 'Users'],
    summary: 'Update a password',
    description:
      "Updates a user password.\n\n#### InfluxDB Cloud\n\n- Doesn't allow you to manage user passwords through the API.\n  Use the InfluxDB Cloud user interface (UI) to update a password.\n\n#### Related guides\n\n- [InfluxDB Cloud - Change your password](https://docs.influxdata.com/influxdb/cloud/account-management/change-password/)\n- [InfluxDB OSS - Change your password](https://docs.influxdata.com/influxdb/latest/users/change-password/)\n",
    successStatus: 204,
    successDescription: 'Success. The password is updated.',
  })
  .input(z.object({ userID: z.string(), password: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersUserIDPassword = os
  .route({
    method: 'PUT',
    path: '/users/{userID}/password',
    tags: ['Security and access endpoints', 'Users'],
    summary: 'Update a password',
    description:
      "Updates a user password.\n\nUse this endpoint to let a user authenticate with\n[Basic authentication credentials](#section/Authentication/BasicAuthentication)\nand set a new password.\n\n#### InfluxDB Cloud\n\n- Doesn't allow you to manage user passwords through the API.\n  Use the InfluxDB Cloud user interface (UI) to update a password.\n\n#### Related guides\n\n- [InfluxDB Cloud - Change your password](https://docs.influxdata.com/influxdb/cloud/account-management/change-password/)\n- [InfluxDB OSS - Change your password](https://docs.influxdata.com/influxdb/latest/users/change-password/)\n",
    successStatus: 204,
    successDescription: 'Success. The password is updated.',
  })
  .input(z.object({ userID: z.string(), password: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsers = os
  .route({
    method: 'GET',
    path: '/users',
    tags: ['Security and access endpoints', 'Users'],
    summary: 'List users',
    description:
      'Lists [users](https://docs.influxdata.com/influxdb/latest/reference/glossary/#user).\nDefault limit is `20`.\n\nTo limit which users are returned, pass query parameters in your request.\n\n#### Required permissions for InfluxDB OSS\n\n| Action | Permission required | Restriction |\n|:-------|:--------------------|:------------|\n| List all users | _[Operator token](https://docs.influxdata.com/influxdb/latest/security/tokens/#operator-token)_  | |\n| List a specific user | `read-users` or `read-user USER_ID` | |\n\n*`USER_ID`* is the ID of the user that you want to retrieve.\n\n#### Related guides\n\n- [View users](https://docs.influxdata.com/influxdb/latest/users/view-users/).\n',
    successDescription: 'Success. The response contains a list of `users`.',
  })
  .input(
    z.object({
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(20)
        .exactOptional(),
      after: z.string().exactOptional(),
      name: z.string().exactOptional(),
      id: z.string().exactOptional(),
    }),
  )
  .output(UsersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsers = os
  .route({
    method: 'POST',
    path: '/users',
    tags: ['Users'],
    summary: 'Create a user',
    description:
      'Creates a [user](https://docs.influxdata.com/influxdb/latest/reference/glossary/#user) that can access InfluxDB.\nReturns the user.\n\nUse this endpoint to create a user that can sign in to start a user session\nthrough one of the following interfaces:\n\n  - InfluxDB UI\n  - `/api/v2/signin` InfluxDB API endpoint\n  - InfluxDB CLI\n\nThis endpoint represents the first two steps in a four-step process to allow a user\nto authenticate with a username and password, and then access data in an organization:\n\n  1. Create a user: send a `POST` request to `POST /api/v2/users`. The `name` property is required.\n  2. Extract the user ID (`id` property) value from the API response for _step 1_.\n  3. Create an authorization (and API token) for the user: send a `POST` request to [`POST /api/v2/authorizations`](#operation/PostAuthorizations), passing the user ID (`id`) from _step 2_.\n  4. Create a password for the user: send a `POST` request to [`POST /api/v2/users/USER_ID/password`](#operation/PostUsersIDPassword), passing the user ID from _step 2_.\n\n#### Required permissions\n\n| Action | Permission required | Restriction |\n|:-------|:--------------------|:------------|\n| Create a user | _[Operator token](https://docs.influxdata.com/influxdb/latest/security/tokens/#operator-token)_  | |\n\n#### Related guides\n\n- [Create a user](https://docs.influxdata.com/influxdb/latest/users/create-user/)\n- [Create an API token scoped to a user](https://docs.influxdata.com/influxdb/latest/security/tokens/create-token/#create-a-token-scoped-to-a-user)\n',
    successStatus: 201,
    successDescription: 'Success.\nThe response body contains the user.\n',
  })
  .input(UserSchema)
  .output(UserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserID = os
  .route({
    method: 'GET',
    path: '/users/{userID}',
    tags: ['Security and access endpoints', 'Users'],
    summary: 'Retrieve a user',
    description:
      'Retrieves a [user](https://docs.influxdata.com/influxdb/latest/reference/glossary/#user).\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/latest/organizations/users/)\n',
    successDescription: 'Success. The response body contains the user.',
  })
  .input(z.object({ userID: z.string() }))
  .output(UserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserID = os
  .route({
    method: 'DELETE',
    path: '/users/{userID}',
    tags: ['Users'],
    summary: 'Delete a user',
    description:
      'Deletes a [user](https://docs.influxdata.com/influxdb/latest/reference/glossary/#user).\n\n#### Required permissions\n\n| Action      | Permission required |\n|:------------|:-----------------------------------------------|\n| Delete a user | `write-users` or `write-user USER_ID` |\n\n*`USER_ID`* is the ID of the user that you want to delete.\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/latest/organizations/users/)\n',
    successStatus: 204,
    successDescription: 'Success. The user is deleted.',
  })
  .input(z.object({ userID: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersUserID = os
  .route({
    method: 'PATCH',
    path: '/users/{userID}',
    tags: ['Users'],
    summary: 'Update a user',
    description:
      'Updates a [user](https://docs.influxdata.com/influxdb/latest/reference/glossary/#user) and returns the user.\n\n#### Required permissions\n\n| Action      | Permission required |\n|:------------|:-----------------------------------------------|\n| Update a user | `write-users` or `write-user USER_ID` |\n\n*`USER_ID`* is the ID of the user that you want to update.\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/latest/organizations/users/)\n',
    successDescription: 'Success.\nThe response body contains the user.\n',
  })
  .input(
    z.object({
      userID: z.string(),
      id: z.string().meta({ description: 'The user ID.', readOnly: true }).exactOptional(),
      name: z.string().meta({ description: 'The user name.' }),
      status: z
        .enum(['active', 'inactive'])
        .default('active')
        .meta({ description: 'If `inactive`, the user is inactive.\nDefault is `active`.\n' })
        .exactOptional(),
    }),
  )
  .output(UserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
