import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CreateMembershipRequestSchema,
  EmptyResponseSchema,
  MembershipCompactSchema,
  MembershipRequestSchema,
  MembershipResponseSchema,
  NextPageSchema,
} from '../components'

export const getMemberships = os
  .route({
    method: 'GET',
    path: '/memberships',
    tags: ['Memberships'],
    summary: 'Get multiple memberships',
    description:
      'Returns compact `goal_membership`, `project_membership`, `portfolio_membership`, `custom_type_membership`, `custom_field_membership`, `table_membership`, or `record_membership` records. The possible types for `parent` in this request are `goal`, `project`, `portfolio`, `custom_type`, `custom_field`, `table`, or `record`. An additional member (user GID or team GID) can be passed in to filter to a specific membership.\n\nAlternatively, when `parent` is absent, you can use the `member` and `resource_subtype` parameters together to fetch all memberships of a specific type for a given member. For example, passing `member` as a team GID and `resource_subtype` as `project_membership` will return all project memberships for that team.',
    successDescription: 'Successfully retrieved the requested membership.',
  })
  .input(
    v.object({
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      parent: v.optional(v.string()),
      member: v.optional(v.string()),
      resource_subtype: v.optional(v.literal('project_membership')),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      offset: v.optional(v.string()),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['offset', 'path', 'uri'])),
        ),
      ),
    }),
  )
  .output(
    v.partial(v.object({ data: v.array(MembershipCompactSchema), next_page: NextPageSchema })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMemberships = os
  .route({
    method: 'POST',
    path: '/memberships',
    tags: ['Memberships'],
    summary: 'Create a membership',
    description:
      'Creates a new membership in a `goal`, `project`, `portfolio`, `custom_type`, `custom_field`, `table`, or `record`, where members can be Teams or Users.\n\nReturns the full record of the newly created membership.',
    successStatus: 201,
    successDescription: 'Successfully created the requested membership.',
  })
  .input(
    v.object({
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      data: v.optional(CreateMembershipRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: MembershipResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembershipsMembershipGid = os
  .route({
    method: 'GET',
    path: '/memberships/{membership_gid}',
    tags: ['Memberships'],
    summary: 'Get a membership',
    description:
      'Returns a `project_membership`, `goal_membership`, `portfolio_membership`, `custom_type_membership`, `custom_field_membership`, `table_membership`, or `record_membership` record for a membership id.',
    successDescription: 'Successfully retrieved the record for a single membership.',
  })
  .input(
    v.object({
      membership_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: MembershipResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMembershipsMembershipGid = os
  .route({
    method: 'PUT',
    path: '/memberships/{membership_gid}',
    tags: ['Memberships'],
    summary: 'Update a membership',
    description:
      'An existing membership can be updated by making a `PUT` request on the membership. Only the fields provided in the `data` block will be updated;\nany unspecified fields will remain unchanged. Memberships on `goals`, `projects`, `portfolios`, `custom_types`, `custom_fields`, `tables`, and `records` can be updated.\nReturns the full record of the updated membership.',
    successDescription: 'Successfully updated the requested membership.',
  })
  .input(
    v.object({
      membership_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      data: v.optional(MembershipRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: MembershipResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMembershipsMembershipGid = os
  .route({
    method: 'DELETE',
    path: '/memberships/{membership_gid}',
    tags: ['Memberships'],
    summary: 'Delete a membership',
    description:
      'A specific, existing membership for a `goal`, `project`, `portfolio`, `custom_type`, `custom_field`, `table`, or `record` can be deleted by making a `DELETE` request\non the URL for that membership.\n\nReturns an empty data record.',
    successDescription: 'Successfully deleted the requested membership.',
  })
  .input(
    v.object({
      membership_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: EmptyResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
