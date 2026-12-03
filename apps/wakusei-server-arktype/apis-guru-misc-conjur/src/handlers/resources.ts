import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AccountNameSchema,
  CountSchema,
  KindSchema,
  LimitSchema,
  OffsetSchema,
  ResourceIDSchema,
  RoleTypeSchema,
} from '../components'

export const getResources = os
  .route({
    method: 'GET',
    path: '/resources',
    tags: ['resources'],
    summary: 'Lists resources within an organization account.',
    description:
      'Lists resources within an organization account.\n\nIn the absence of an `account` query parameter, shows results for the account of the authorization token user.\n\nIf an `account` query parameter is given, shows results for the specified account.\n\nIf a `kind` query parameter is given, narrows results to only resources of that kind.\n\nIf a `limit` is given, returns no more than that number of results. Providing an `offset`\nskips a number of resources before returning the rest. In addition, providing an `offset`\nwill give `limit` a default value of 10 if none other is provided. These two parameters can\nbe combined to page through results.\n\nIf the parameter `count` is `true`, returns only the number of items in the list.\n\n##### Text search\n\nIf the `search` parameter is provided, narrows results to those pertaining to the search query.\nSearch works across resource IDs and the values of annotations. It weighs results so that those\nwith matching id or a matching value of an annotation called `name` appear first, then those with\nanother matching annotation value, and finally those with a matching  `kind`."\n',
    successDescription: 'The response body contains a list of resources',
  })
  .input(
    type({
      'account?': AccountNameSchema,
      'kind?': KindSchema,
      'search?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Only returns results that contain this string value'),
      'offset?': OffsetSchema,
      'limit?': LimitSchema,
      'count?': CountSchema,
      'role?': RoleTypeSchema,
      'acting_as?': RoleTypeSchema,
    }),
  )
  .output(
    type(
      type({
        'annotations?': 'string[]',
        'created_at?': 'string',
        'id?': 'string',
        'owner?': 'string',
        'permissions?': type(
          type({ 'policy?': 'string', 'privilege?': 'string', 'role?': 'string' }),
        ).array(),
        'policy?': 'string',
        'policy_versions?': type(
          type({
            'client_ip?': 'string',
            'created_at?': 'string',
            'finished_at?': 'string',
            'id?': 'string',
            'policy_sha256?': 'string',
            'policy_text?': 'string',
            'role?': 'string',
            'version?': 'number',
          }),
        ).array(),
        'restricted_to?': 'string[]',
        'secrets?': type(type({ 'expires_at?': 'string', 'version?': 'number' })).array(),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getResourcesAccount = os
  .route({
    method: 'GET',
    path: '/resources/{account}',
    tags: ['resources'],
    summary: 'Lists resources within an organization account.',
    description:
      'Lists resources within an organization account.\n\nIf a `kind` query parameter is given, narrows results to only resources of that kind.\n\nIf a `limit` is given, returns no more than that number of results. Providing an `offset`\nskips a number of resources before returning the rest. In addition, providing an `offset`\nwill give `limit` a default value of 10 if none other is provided. These two parameters\ncan be combined to page through results.\n\nIf the parameter `count` is `true`, returns only the number of items in the list.\n\n##### Text search\n\nIf the `search` parameter is provided, narrows results to those pertaining to the search query.\nSearch works across resource IDs and the values of annotations. It weighs results so that those\nwith matching id or a matching value of an annotation called `name` appear first, then those with\nanother matching annotation value, and finally those with a matching  `kind`.\n',
  })
  .input(
    type({
      account: AccountNameSchema,
      'kind?': KindSchema,
      'search?': Paths1resourcesGetParameters2Schema,
      'offset?': OffsetSchema,
      'limit?': LimitSchema,
      'count?': CountSchema,
      'role?': RoleTypeSchema,
      'acting_as?': RoleTypeSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getResourcesAccountKind = os
  .route({
    method: 'GET',
    path: '/resources/{account}/{kind}',
    tags: ['resources'],
    summary: 'Lists resources of the same kind within an organization account.',
    description:
      'Lists resources of the same kind within an organization account.\n\nKinds of resources include: policy, user, host, group, layer, or variable\n\nIf a `limit` is given, returns no more than that number of results.\nProviding an `offset` skips a number of resources before returning the rest.\nIn addition, providing an `offset` will give `limit` a default value of 10 if\nnone other is provided. These two parameters can be combined to page through results.\n\nIf the parameter `count` is `true`, returns only the number of items in the list.\n\n##### Text search\n\nIf the `search` parameter is provided, narrows results to those pertaining to the search query.\nSearch works across resource IDs and the values of annotations. It weighs results so that those\nwith matching id or a matching value of an annotation called `name` appear first, then those with\nanother matching annotation value, and finally those with a matching  `kind`.\n',
  })
  .input(
    type({
      account: AccountNameSchema,
      kind: KindSchema,
      'search?': Paths1resourcesGetParameters2Schema,
      'offset?': OffsetSchema,
      'limit?': LimitSchema,
      'count?': CountSchema,
      'role?': RoleTypeSchema,
      'acting_as?': RoleTypeSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getResourcesAccountKindIdentifier = os
  .route({
    method: 'GET',
    path: '/resources/{account}/{kind}/{identifier}',
    tags: ['resources'],
    summary: 'Shows a description of a single resource.',
    description:
      'Details about a single resource.\n\nIf `permitted_roles` and `privilege` are given, Conjur lists the\nroles with the specified privilege on the resource.\n\nIf `check`, `privilege` and `role` are given, Conjur checks if the\nspecified role has the privilege on the resource.\n\nIf `permitted_roles` and `check` are both given, Conjur responds to the `check` call ONLY.\n\n##### Permissions Required\n',
    successDescription:
      'The response body contains the list of role memberships or permitted roles',
  })
  .input(
    type({
      account: AccountNameSchema,
      kind: KindSchema,
      identifier: ResourceIDSchema,
      'permitted_roles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'privilege?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Denotes a type of permission allowed on a resource'),
      'check?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Checks whether a role has a privilege on a resource.'),
      'role?': RoleTypeSchema,
    }),
  )
  .output(Paths1resourcesGetResponses200ContentApplication1jsonSchemaItems)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
