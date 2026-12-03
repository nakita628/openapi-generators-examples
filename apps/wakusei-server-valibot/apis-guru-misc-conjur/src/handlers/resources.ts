import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      account: v.optional(AccountNameSchema),
      kind: v.optional(KindSchema),
      search: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Only returns results that contain this string value'),
          v.metadata({ examples: ['password'] }),
        ),
      ),
      offset: v.optional(OffsetSchema),
      limit: v.optional(LimitSchema),
      count: v.optional(CountSchema),
      role: v.optional(RoleTypeSchema),
      acting_as: v.optional(RoleTypeSchema),
    }),
  )
  .output(
    v.pipe(
      v.array(
        v.pipe(
          v.partial(
            v.object({
              annotations: v.array(v.string()),
              created_at: v.string(),
              id: v.string(),
              owner: v.string(),
              permissions: v.array(
                v.partial(
                  v.object({ policy: v.string(), privilege: v.string(), role: v.string() }),
                ),
              ),
              policy: v.string(),
              policy_versions: v.array(
                v.pipe(
                  v.partial(
                    v.object({
                      client_ip: v.string(),
                      created_at: v.string(),
                      finished_at: v.string(),
                      id: v.string(),
                      policy_sha256: v.string(),
                      policy_text: v.string(),
                      role: v.string(),
                      version: v.number(),
                    }),
                  ),
                  v.metadata({
                    examples: [
                      {
                        client_ip: '172.19.0.6',
                        created_at: '2021-03-23T16:37:09.250+00:00',
                        finished_at: '2021-03-23T16:37:09.435+00:00',
                        id: 'dev:policy:root',
                        policy_sha256:
                          '73d7b43ab17d69d163dedfaac88ec02a9c18ed8675abe4fe5643cd33470baf86',
                        policy_text: '- !variable one/password\n- !variable testSecret\n',
                        role: 'dev:user:admin',
                        version: 15,
                      },
                    ],
                  }),
                ),
              ),
              restricted_to: v.array(v.string()),
              secrets: v.array(
                v.partial(v.object({ expires_at: v.string(), version: v.number() })),
              ),
            }),
          ),
          v.metadata({
            examples: [
              {
                annotations: [],
                created_at: '2021-03-23T16:37:14.455+00:00',
                id: 'dev:policy:conjur/authn-ldap/test',
                owner: 'dev:user:admin',
                permissions: [],
                policy: 'dev:policy:root',
                policy_versions: [],
              },
            ],
          }),
        ),
      ),
      v.metadata({
        examples: [
          [
            {
              annotations: [],
              created_at: '2021-03-23T16:37:14.455+00:00',
              id: 'dev:policy:conjur/authn-ldap/test',
              owner: 'dev:user:admin',
              permissions: [],
              policy: 'dev:policy:root',
              policy_versions: [],
            },
          ],
        ],
      }),
    ),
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
    v.object({
      account: AccountNameSchema,
      kind: v.optional(KindSchema),
      search: v.optional(Paths1resourcesGetParameters2Schema),
      offset: v.optional(OffsetSchema),
      limit: v.optional(LimitSchema),
      count: v.optional(CountSchema),
      role: v.optional(RoleTypeSchema),
      acting_as: v.optional(RoleTypeSchema),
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
    v.object({
      account: AccountNameSchema,
      kind: KindSchema,
      search: v.optional(Paths1resourcesGetParameters2Schema),
      offset: v.optional(OffsetSchema),
      limit: v.optional(LimitSchema),
      count: v.optional(CountSchema),
      role: v.optional(RoleTypeSchema),
      acting_as: v.optional(RoleTypeSchema),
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
    v.object({
      account: AccountNameSchema,
      kind: KindSchema,
      identifier: ResourceIDSchema,
      permitted_roles: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      privilege: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Denotes a type of permission allowed on a resource'),
          v.metadata({ examples: ['execute'] }),
        ),
      ),
      check: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Checks whether a role has a privilege on a resource.'),
          v.metadata({ examples: [true] }),
        ),
      ),
      role: v.optional(RoleTypeSchema),
    }),
  )
  .output(v.lazy(() => Paths1resourcesGetResponses200ContentApplication1jsonSchemaItems))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
