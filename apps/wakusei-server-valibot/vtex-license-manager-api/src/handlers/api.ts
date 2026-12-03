import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AccountResponseSchema,
  CreateUserRequestSchema,
  CreatenewappkeyRequestSchema,
  CreatenewappkeyResponseSchema,
  GetappkeysfromaccountSchema,
  ListRolesResponseSchema,
  ListUsersResponseSchema,
  StoreItemsSchema,
} from '../components'

export const getApiLicenseManagerSitePvtLoginsListPaged = os
  .route({
    method: 'GET',
    path: '/api/license-manager/site/pvt/logins/list/paged',
    tags: ['User'],
    summary: 'Get List of Users',
    description:
      'Returns a list of registered users. The response is divided in pages. The query parameter `numItems` defines the number of items in each page, and consequently the amount of pages for the whole list.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      numItems: v.optional(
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
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      pageNumber: v.optional(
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
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      sort: v.optional(v.optional(v.string(), 'name')),
      sortType: v.optional(v.optional(v.string(), 'ASC')),
    }),
  )
  .output(ListUsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLicenseManagerSitePvtRolesListPaged = os
  .route({
    method: 'GET',
    path: '/api/license-manager/site/pvt/roles/list/paged',
    tags: ['Roles'],
    summary: 'Get List of Roles',
    description:
      'Returns a list of available roles. The response is divided in pages. The query parameter `numItems` defines the number of items in each page, and consequently the amount of pages for the whole list.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      numItems: v.optional(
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
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      pageNumber: v.optional(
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
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      sort: v.optional(v.optional(v.string(), 'id')),
      sortType: v.optional(v.optional(v.string(), 'ASC')),
    }),
  )
  .output(ListRolesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiLicenseManagerUsers = os
  .route({
    method: 'POST',
    path: '/api/license-manager/users',
    tags: ['User'],
    summary: 'Create User',
    description:
      'Allows you to create a user by providing an email (mandatory) and name (optional). The email must be in a valid format. The success response will contain the generated `userId` for that user.',
    successDescription: 'Success',
  })
  .input(CreateUserRequestSchema)
  .output(
    v.partial(
      v.object({
        email: v.pipe(v.string(), v.description('Email of user')),
        id: v.pipe(v.string(), v.description('ID of user')),
        name: v.pipe(v.string(), v.description('Name of user')),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLicenseManagerUsersUserId = os
  .route({
    method: 'GET',
    path: '/api/license-manager/users/{userId}',
    tags: ['User'],
    summary: 'Get User',
    description:
      'Allows you to get a user from the database, using the `userId` as the identifier.',
    successDescription: 'Success',
  })
  .input(v.object({ userId: v.string() }))
  .output(
    v.partial(
      v.object({
        email: v.pipe(v.string(), v.description('Email of user')),
        id: v.pipe(v.string(), v.description('ID of user')),
        name: v.pipe(v.string(), v.description('Name of user')),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLicenseManagerUsersUserIdRoles = os
  .route({
    method: 'GET',
    path: '/api/license-manager/users/{userId}/roles',
    tags: ['Roles'],
    summary: 'Get Roles by User/appKey',
    description: 'Gets roles of a particular user or application key.',
    successDescription: 'Success',
  })
  .input(v.object({ userId: v.string() }))
  .output(
    v.pipe(
      v.array(
        v.partial(
          v.object({
            id: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('ID of role'),
            ),
            name: v.pipe(v.string(), v.description('Name of role')),
          }),
        ),
      ),
      v.description('Array of role objects'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiLicenseManagerUsersUserIdRoles = os
  .route({
    method: 'PUT',
    path: '/api/license-manager/users/{userId}/roles',
    tags: ['Roles'],
    summary: 'Put Roles in User/appKey',
    description:
      "Allows you to add roles to a particular user or application key by specifying the list of roles' IDs on the request's body.",
    successStatus: 204,
    successDescription: 'Success - A no-content response, but the roles were added successfully.',
  })
  .input(v.object({ userId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiLicenseManagerUsersUserIdRolesRoleId = os
  .route({
    method: 'DELETE',
    path: '/api/license-manager/users/{userId}/roles/{roleId}',
    tags: ['Roles'],
    summary: 'Remove Role from User/appKey',
    description:
      "Allows you to remove a role from a specific user or application key. This method only allows the removal of one role per request. The role's ID must be specified on the request path, not on the request body.\n\r\n\r> Note that a successful response returns a `204` response with an empty body. A deletion on a role or user that does not exist will also return a `204`. Thus, this method should not be used to verify the existence of a specific user or role.",
    successStatus: 204,
    successDescription:
      'Success - A no-content response, but the role deletion was performed successfully.',
  })
  .input(v.object({ userId: v.string(), roleId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiVlmAccount = os
  .route({
    method: 'GET',
    path: '/api/vlm/account',
    tags: ['Account'],
    summary: 'Get information about account',
    description:
      'Retrieves information from an account, such as company and sponsor user details, stores, and appTokens.\n\r\n\rThis endpoint only accepts requests from the host list designated for that store. If you want to try this request from this portal, be sure to add it to the list. Learn how to add hosts to the list in [How to manage accounts](https://help.vtex.com/en/tutorial/how-to-manage-accounts--tutorials_6285#).',
    successDescription: 'Success',
  })
  .output(AccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiVlmAccountStores = os
  .route({
    method: 'GET',
    path: '/api/vlm/account/stores',
    tags: ['Store'],
    summary: 'Get Stores',
    description: 'Gets the stores and respective hosts of the account',
    successDescription: 'Success',
  })
  .output(v.pipe(v.array(StoreItemsSchema), v.description('Array of store objects')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiVlmAppkeys = os
  .route({
    method: 'GET',
    path: '/api/vlm/appkeys',
    tags: ['App Keys'],
    summary: 'Get appKeys from account',
    description: 'Gets all application keys from an account.',
    successDescription: 'Success',
  })
  .output(v.pipe(v.array(GetappkeysfromaccountSchema), v.description('Array of AppKeys object')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiVlmAppkeys = os
  .route({
    method: 'POST',
    path: '/api/vlm/appkeys',
    tags: ['App Keys'],
    summary: 'Create new appkey',
    description: 'Creates a new pair of `appKey` and `appToken`.',
    successDescription: 'Success',
  })
  .input(CreatenewappkeyRequestSchema)
  .output(CreatenewappkeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiVlmAppkeysId = os
  .route({
    method: 'PUT',
    path: '/api/vlm/appkeys/{id}',
    tags: ['App Keys'],
    summary: 'Update appkey',
    description: 'Activates or deactivates an `appKey` by its ID.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.string(),
      isActive: v.pipe(
        v.boolean(),
        v.description('If the application key should be active or inactive'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
