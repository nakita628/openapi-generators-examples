import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ userID: v.string(), password: v.string() }))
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
  .input(v.object({ userID: v.string(), password: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsers = os
  .route({
    method: 'GET',
    path: '/users',
    tags: ['Security and access endpoints', 'Users'],
    summary: 'List users',
    description:
      "Lists [users](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#user).\n\nTo limit which users are returned, pass query parameters in your request.\n\n#### InfluxDB Cloud\n\n- InfluxDB Cloud doesn't allow listing all users through the API.\n  Use the InfluxDB Cloud user interface (UI) to manage account information.\n\n#### Required permissions for InfluxDB Cloud\n\n| Action | Permission required | Restriction |\n|:-------|:--------------------|:------------|\n| List all users | Operator token | InfluxData internal use only |\n| List a specific user | `read-users` or `read-user USER_ID` |\n\n*`USER_ID`* is the ID of the user that you want to retrieve.\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/cloud/organizations/users/)\n",
    successDescription:
      "Success. The response contains a list of `users`.\n\n#### InfluxDB Cloud\n\n- Returns an empty `users` list if you don't pass _`id`_ or _`name`_ parameters and don't use an\n  _operator token_.\n  Only InfluxData can access InfluxDB Cloud operator tokens.\n",
  })
  .input(v.object({ name: v.optional(v.string()), id: v.optional(v.string()) }))
  .output(UsersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsers = os
  .route({
    method: 'POST',
    path: '/users',
    tags: ['Users'],
    summary: 'Create a user',
    description:
      "(InfluxData internal use only)\n\nCreates and returns a [user](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#user)\nthat can access InfluxDB.\n\n#### InfluxDB Cloud\n\n- InfluxDB Cloud Doesn't let you manage users through the API.\n  Use the InfluxDB Cloud user interface (UI) to manage account information.\n\n#### Required permissions for InfluxDB Cloud\n\n| Action | Permission required | Restriction |\n|:-------|:--------------------|:------------|\n| Create user | Operator token | InfluxData internal use only |\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/cloud/organizations/users/)\n",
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
    tags: ['Users'],
    summary: 'Retrieve a user',
    description:
      'Retrieves a [user](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#user).\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/cloud/organizations/users/)\n',
    successDescription: 'Success. The response body contains the user.',
  })
  .input(v.object({ userID: v.string() }))
  .output(UserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserID = os
  .route({
    method: 'DELETE',
    path: '/users/{userID}',
    tags: ['Users'],
    summary: 'Delete a user',
    description:
      "(InfluxData internal use only)\n\nDeletes a [user](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#user).\n\nFor security purposes, once an InfluxDB user account is deleted from an\norganization, the user (and their token) cannot be reactivated.\n\n#### InfluxDB Cloud\n\n- Doesn't let you manage users through the API.\n  Use the InfluxDB Cloud user interface (UI) to manage account information.\n\n#### Required permissions\n\n| Action | Permission required | Restriction |\n|:-------|:--------------------|:------------|\n| Delete user | Operator token | InfluxData internal use only |\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/cloud/organizations/users/)\n",
    successStatus: 204,
    successDescription: 'Success. The user is deleted.',
  })
  .input(v.object({ userID: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersUserID = os
  .route({
    method: 'PATCH',
    path: '/users/{userID}',
    tags: ['Users'],
    summary: 'Update a user',
    description:
      "(InfluxData internal use only)\n\nUpdates a [user](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#user) and returns the user.\n\n#### InfluxDB Cloud\n\n- Doesn't let you manage users through the API.\n  Use the InfluxDB Cloud user interface (UI) to manage account information.\n\n#### Required permissions for InfluxDB Cloud\n\n| Action | Permission required | Restriction |\n|:-------|:--------------------|:------------|\n| Update user | Operator token | InfluxData internal use only |\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/cloud/organizations/users/)\n",
    successDescription: 'Success. The response body contains the updated user.',
  })
  .input(
    v.object({
      userID: v.string(),
      id: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      name: v.string(),
      status: v.optional(
        v.pipe(
          v.optional(v.picklist(['active', 'inactive']), 'active'),
          v.description('If inactive the user is inactive.'),
        ),
      ),
      role: v.optional(v.picklist(['owner', 'member'])),
      org_id: v.optional(v.string()),
    }),
  )
  .output(UserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
