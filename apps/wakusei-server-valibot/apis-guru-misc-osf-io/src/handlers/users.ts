import { os } from '@orpc/server'
import * as v from 'valibot'

export const getUsers = os
  .route({
    method: 'GET',
    path: '/users/',
    tags: ['Users'],
    summary: 'List all users',
    description:
      "\nA paginated list of all users registered on the OSF. The returned users are sorted by their `date_registered`, with the most recently registered users appearing first.\n\nThe subroute `/users/me/` is a special endpoint that always points to the currently logged-in user.\n#### Versioning\nAs of version `2.3`, merged users will not be returned from this endpoint.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 users. Each resource in the array is a separate users object and contains the full representation of the user, meaning additional requests to a user's detail view are not necessary.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nThis request should never return an error.\n#### Filtering\nYou can optionally request that the response only include nodes that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/users/?filter[family_name]=Nosek.\n\nUsers may be filtered by their `id`, `full_name`, `given_name`, `middle_name`, or `family_name`.",
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserId = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/',
    tags: ['Users'],
    summary: 'Retrieve a user',
    description:
      "Retrieves the details of a given users.\n\nThe returned information includes the user's bibliographic information and the date the user was registered.\n\nAdditionally, relationships to the list of institutions with which the user is affiliated, and to the list of nodes which the user contributes to (that the requesting user has permission to see) are returned.\n\nIf `me` is given as the `user_id` in the request path, the record of the currently logged-in user will be returned.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested user, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.",
  })
  .input(v.object({ user_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersUserId = os
  .route({
    method: 'PATCH',
    path: '/users/{user_id}/',
    tags: ['Users'],
    summary: 'Update a user',
    description:
      'Updates a user by setting the values of the attributes specified in the request body. Any unspecified attributes will be left unchanged.\n\nUsers can be updated with either a **PUT** or **PATCH** request. The `full_name` field is mandatory in a **PUT** request, and optional in a **PATCH**.\n\n**Note**: if you make a PUT/PATCH request to the `/users/me/` endpoint, you must still provide your full user ID in the ID field of the request. We do not support using the `me` alias in request bodies at this time.\n#### Returns\nReturns a JSON object with a `data` key containing the new representation of the updated node, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
  })
  .input(
    v.object({
      user_id: v.string(),
      attributes: v.pipe(
        v.object({
          active: v.pipe(
            v.boolean(),
            v.description('Whether or not the user is an active user.'),
            v.metadata({ readOnly: true }),
          ),
          date_registered: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The time at which the user registered their account, as an iso8601 formatted timestamp.',
            ),
            v.metadata({ readOnly: true }),
          ),
          family_name: v.optional(
            v.pipe(
              v.string(),
              v.description('The family name of the user, used for bibliographic citations.'),
              v.metadata({ readOnly: false }),
            ),
          ),
          full_name: v.pipe(
            v.string(),
            v.description('The full name of the user, used for display on the OSF.'),
            v.metadata({ readOnly: false }),
          ),
          given_name: v.optional(
            v.pipe(
              v.string(),
              v.description('The given name of the user, used for bibliographic citations.'),
              v.metadata({ readOnly: false }),
            ),
          ),
          locale: v.optional(
            v.pipe(
              v.string(),
              v.description("The user's locale, e.g. 'en_US'."),
              v.metadata({ readOnly: false }),
            ),
          ),
          middle_names: v.optional(
            v.pipe(
              v.string(),
              v.description('The middle names of the user, used for bibliographic citations.'),
              v.metadata({ readOnly: false }),
            ),
          ),
          suffix: v.optional(
            v.pipe(
              v.string(),
              v.description('The suffix of the user, used for bibliographic citations.'),
              v.metadata({ readOnly: false }),
            ),
          ),
          timezone: v.optional(
            v.pipe(
              v.string(),
              v.description("The user's timezone, e.g. 'Etc/UTC'."),
              v.metadata({ readOnly: false }),
            ),
          ),
        }),
        v.description('The properties of the user entity.'),
        v.metadata({ readOnly: false }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier of the user entity.'),
        v.metadata({ readOnly: true }),
      ),
      links: v.pipe(
        v.partial(
          v.object({
            html: v.pipe(
              v.pipe(v.string(), v.url()),
              v.description("A link to the user's profile page on the OSF."),
              v.metadata({ readOnly: true }),
            ),
            profile_image: v.pipe(
              v.pipe(v.string(), v.url()),
              v.description("A link to the user's profile image."),
              v.metadata({ readOnly: true }),
            ),
          }),
        ),
        v.description('URLs to alternative representations of the user entity.'),
        v.metadata({ readOnly: true }),
      ),
      relationships: v.pipe(
        v.partial(
          v.object({
            institutions: v.pipe(
              v.string(),
              v.description('A link to the list of institutions the user is affiliated with.'),
              v.metadata({ readOnly: true }),
            ),
            nodes: v.pipe(
              v.string(),
              v.description('A link to the list of nodes the user is a contributor to.'),
              v.metadata({ readOnly: true }),
            ),
          }),
        ),
        v.description(
          'URLs to other entities or entity collections that have a relationship to the user entity.',
        ),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        v.string(),
        v.description('The type identifier of the user entity (`users`).'),
        v.metadata({ readOnly: true }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdAddons = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/addons/',
    tags: ['Users'],
    summary: 'List all user addons',
    description:
      '\nA paginated list of authorized user addons\n\n#### Permissions\n\nUser addons are visible only to the user that authorized the addon.\n\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 addons. Each resource in the array is a separate addon object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.\n\nAttempting to request the accounts for an addon that is not enabled will result in a **404 Not Found** response.',
  })
  .input(v.object({ user_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdAddonsProvider = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/addons/{provider}/',
    tags: ['Users'],
    summary: 'Retrieve a user addon',
    description:
      'Retrieves the details of an authorized user addon\n\n#### Permissions\n\nUser addons are visible only to the user that authorized the addon.\n\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested user addon, if the request was successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.\n\nAttempting to request the accounts for an addon that is not enabled will result in a **404 Not Found** response.',
  })
  .input(v.object({ user_id: v.string(), provider: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdAddonsProviderAccounts = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/addons/{provider}/accounts/',
    tags: ['Users'],
    summary: 'List all addon accounts',
    description:
      '\nA paginated list of addon accounts authorized by this user.\n\n#### Permissions\n\nAddon accounts are visible only to the user that authorized the account.\n\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of at most 10 addon account objects. Each resource in the array is a separate  addon account object and contains the full representation of the addon account.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
  })
  .input(v.object({ user_id: v.string(), provider: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdAddonsProviderAccountsAccountId = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/addons/{provider}/accounts/{account_id}/',
    tags: ['Users'],
    summary: 'Retrieve an addon account',
    description:
      'Retrieves the details of an addon account\n\n#### Permissions\n\nAddon accounts are visible only to the user that authorized the account.\n\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested addon account, if the request was successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
  })
  .input(v.object({ user_id: v.string(), provider: v.string(), account_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdInstitutions = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/institutions/',
    tags: ['Users'],
    summary: 'List all institutions',
    description:
      "A paginated list of institutions that the user is affiliated with.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 institutions. Each resource in the array is a complete institution object and contains the full representation of the institution, meaning additional requests to a institution's detail view are not necessary.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).",
  })
  .input(v.object({ user_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdNodes = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/nodes/',
    tags: ['Users'],
    summary: 'List all nodes',
    description:
      "A paginated list of nodes that the user is a contributor to. The returned nodes are sorted by their `date_modified`, with the most recently updated nodes appearing first.\n\nIf the user ID in the path is the same as the logged-in user, all nodes will be returned. Otherwise, only the user's public nodes will be returned.\n\nUser registrations are not available at this endpoint.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 nodes. Each resource in the array is a separate node object and contains the full representation of the node, meaning additional requests to a node's detail view are not necessary.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Filtering\nYou can optionally request that the response only include nodes that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/users/cdi38/nodes/?filter[title]=open.\n\nNodes may be filtered by their `id`, `title`, `category`, `description`, `public`, `tags`, `date_created`, `date_modified`, `root`, `parent`, `preprint`, and `contributors`.",
  })
  .input(v.object({ user_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdPreprints = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/preprints/',
    tags: ['Users'],
    summary: 'List all preprints',
    description:
      "A paginated list of preprints that the user contributes to. The returned preprints are sorted by their creation date, with the most recent preprints appearing first.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 preprints. Each resource in the array is a complete preprint object and contains the full representation of the preprint, meaning additional requests to a preprint's detail view are not necessary.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Filtering\nYou can optionally request that the response only include preprints that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/users/cdi38/preprints/?filter[provider]=psyarxiv.\n\nPreprints may be filtered by their `id`, `is_published`, `date_created`, `date_modified`, and `provider`.",
  })
  .input(v.object({ user_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdRegistrations = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/registrations/',
    tags: ['Users'],
    summary: 'List all registrations',
    description:
      "A paginated list of registrations that the user is a contributor to. The returned registrations are sorted by their `date_modified`, with the most recently updated registrations appearing first.\n\nIf the user ID in the path is the same as the logged-in user, all registrations will be returned. Otherwise, only the user's public registrations will be returned.\n\nUser nodes are not available at this endpoint.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 registrations. Each resource in the array is a separate registration object and contains the full representation of the registration, meaning additional requests to a registration's detail view are not necessary.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Filtering\nYou can optionally request that the response only include registrations that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/users/cdi38/registrations/?filter[title]=replication.\n\nRegistrations may be filtered by their `id`, `title`, `category`, `description`, `public`, `tags`, `date_created`, `date_modified`, `root`, `parent`, and `contributors`.",
  })
  .input(v.object({ user_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
