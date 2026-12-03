import { os } from '@orpc/server'
import * as v from 'valibot'
import { BuildStatusSchema, MemberSchema, SiteSchema } from '../components'

export const getAccountIdBuildsStatus = os
  .route({
    method: 'GET',
    path: '/{account_id}/builds/status',
    tags: ['build'],
    summary: "Get a team's build status",
    description:
      "Returns the team's counts of active, concurrency-pending, and enqueued builds, and its build minutes usage.",
  })
  .input(v.object({ account_id: v.string() }))
  .output(v.array(BuildStatusSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountSlugSites = os
  .route({
    method: 'GET',
    path: '/{account_slug}/sites',
    tags: ['site'],
    summary: "List a team's sites",
    description:
      '**Note:** Environment variable keys and values have moved from `build_settings.env` and `repo.env` to a new endpoint. Please use [getEnvVars](#tag/environmentVariables/operation/getEnvVars) to retrieve site environment variables.',
  })
  .input(
    v.object({
      account_slug: v.string(),
      name: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(v.array(SiteSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountSlugSites = os
  .route({
    method: 'POST',
    path: '/{account_slug}/sites',
    tags: ['site'],
    summary: 'Create a site in a team',
    description:
      '**Note:** Environment variable keys and values have moved from `build_settings.env` and `repo.env` to a new endpoint. Please use [createEnvVars](#tag/environmentVariables/operation/createEnvVars) to create environment variables for a site.',
    successStatus: 201,
  })
  .input(
    v.object({
      account_slug: v.string(),
      configure_dns: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(SiteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountSlugMembers = os
  .route({
    method: 'GET',
    path: '/{account_slug}/members',
    tags: ['member'],
    summary: "List a team's members",
  })
  .input(v.object({ account_slug: v.string() }))
  .output(v.array(MemberSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountSlugMembers = os
  .route({
    method: 'POST',
    path: '/{account_slug}/members',
    tags: ['member'],
    summary: 'Add a member to a team',
  })
  .input(
    v.object({
      account_slug: v.string(),
      role: v.optional(v.picklist(['Owner', 'Developer', 'Billing Admin', 'Reviewer'])),
      email: v.optional(v.string()),
    }),
  )
  .output(v.array(MemberSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountSlugMembersMemberId = os
  .route({
    method: 'GET',
    path: '/{account_slug}/members/{member_id}',
    tags: ['member'],
    summary: 'Get a team member',
  })
  .input(v.object({ account_slug: v.string(), member_id: v.string() }))
  .output(MemberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountSlugMembersMemberId = os
  .route({
    method: 'PUT',
    path: '/{account_slug}/members/{member_id}',
    tags: ['member'],
    summary: 'Update a team member',
  })
  .input(
    v.object({
      account_slug: v.string(),
      member_id: v.string(),
      role: v.optional(v.picklist(['Owner', 'Developer', 'Billing Admin', 'Reviewer'])),
      site_access: v.optional(v.picklist(['all', 'none', 'selected'])),
      site_ids: v.optional(v.array(v.string())),
    }),
  )
  .output(MemberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountSlugMembersMemberId = os
  .route({
    method: 'DELETE',
    path: '/{account_slug}/members/{member_id}',
    tags: ['member'],
    summary: 'Remove a team member',
    successStatus: 204,
    successDescription: 'Not Content',
  })
  .input(v.object({ account_slug: v.string(), member_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
