import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      parent: z.string().exactOptional(),
      member: z.string().exactOptional(),
      resource_subtype: z.literal('project_membership').exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      offset: z.string().exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['offset', 'path', 'uri'])),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(MembershipCompactSchema).exactOptional(),
      next_page: NextPageSchema.exactOptional(),
    }),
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
    z.object({
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      data: CreateMembershipRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: MembershipResponseSchema.exactOptional() }))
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
    z.object({
      membership_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
    }),
  )
  .output(z.object({ data: MembershipResponseSchema.exactOptional() }))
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
    z.object({
      membership_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      data: MembershipRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: MembershipResponseSchema.exactOptional() }))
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
    z.object({
      membership_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
    }),
  )
  .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
