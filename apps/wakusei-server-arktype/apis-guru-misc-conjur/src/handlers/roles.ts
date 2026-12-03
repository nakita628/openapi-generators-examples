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

export const getRolesAccountKindIdentifier = os
  .route({
    method: 'GET',
    path: '/roles/{account}/{kind}/{identifier}',
    tags: ['roles'],
    summary: 'Get role information',
    description:
      'Gets detailed information about a specific role, including the role members.\n\nIf a role A is granted to a role B, then role A is said to have role B as a member.\nThese relationships are described in the “members” portion of the returned JSON.\n\n##### Listing members\n\nIf `members` is provided, you will get the members of a role.\n\nIf a `kind` query parameter is given, narrows results to only resources of that kind.\n\nIf a `limit` is given, returns no more than that number of results. Providing an `offset`\nskips a number of resources before returning the rest. In addition, providing an `offset`\nwill give limit a default value of 10 if none other is provided. These two parameters\ncan be combined to page through results.\n\nIf the parameter `count` is true, returns only the number of items in the list.\n\n##### Text search\n\nIf the search parameter is provided, narrows results to those pertaining to the search query.\nSearch works across resource IDs and the values of annotations. It weights results so that\nthose with matching id or a matching value of an annotation called name appear first, then\nthose with another matching annotation value, and finally those with a matching kind.\n\n##### Parameter Priority\n\nIf Conjur is given any combination of optional parameters, it responds with ONLY results\nfor the parameter of the highest priority.\n\n1. `graph`\n2. `all`\n3. `memberships`\n4. `members`\n',
    successDescription: 'The response body contains the requested role(s)/member(s)',
  })
  .input(
    type({
      account: AccountNameSchema,
      kind: KindSchema,
      identifier: ResourceIDSchema,
      'all?': type('string'),
      'memberships?': type('string'),
      'members?': type('string'),
      'offset?': OffsetSchema,
      'limit?': LimitSchema,
      'count?': CountSchema,
      'search?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'graph?': type('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRolesAccountKindIdentifier = os
  .route({
    method: 'POST',
    path: '/roles/{account}/{kind}/{identifier}',
    tags: ['roles'],
    summary: 'Update or modify an existing role membership',
    description:
      'Updates or modifies an existing role membership.\n\nIf a role A is granted to a role B, then role A is said to have role B as a member.\nThese relationships are described in the “members” portion of the returned JSON.\n\nWhen the `members` query parameter is provided, you will get the members of a role.\n\nWhen the `members` and `member` query parameters are provided, the role specfified by\n`member` will be added as a member of the role specified in the endpoint URI.\n',
    successStatus: 204,
    successDescription: 'Member was added to role successfully',
  })
  .input(
    type({
      account: AccountNameSchema,
      kind: KindSchema,
      identifier: ResourceIDSchema,
      members: type('string'),
      member: RoleTypeSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRolesAccountKindIdentifier = os
  .route({
    method: 'DELETE',
    path: '/roles/{account}/{kind}/{identifier}',
    tags: ['roles'],
    summary: 'Deletes an existing role membership',
    description:
      'Deletes an existing role membership.\n\nIf a role A is granted to a role B, then role A is said to have role B as a member.\nThese relationships are described in the “members” portion of the returned JSON.\n\nWhen the `members` query parameter is provided, you will get the members of a role.\n\nWhen the `members` and `member` query parameters are provided, the role specfified by\n`member` will be removed as a member of the role specified in the endpoint URI.\n',
    successStatus: 204,
    successDescription: 'Member was deleted from role successfully',
  })
  .input(
    type({
      account: AccountNameSchema,
      kind: KindSchema,
      identifier: ResourceIDSchema,
      members: type('string'),
      member: RoleTypeSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
