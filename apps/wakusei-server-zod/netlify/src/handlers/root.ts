import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ account_id: z.string() }))
  .output(z.array(BuildStatusSchema))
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
    z.object({
      account_slug: z.string(),
      name: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(SiteSchema))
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
  .input(z.object({ account_slug: z.string(), configure_dns: z.stringbool().exactOptional() }))
  .output(SiteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountSlugMembers = os
  .route({
    method: 'GET',
    path: '/{account_slug}/members',
    tags: ['member'],
    summary: "List a team's members",
  })
  .input(z.object({ account_slug: z.string() }))
  .output(z.array(MemberSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountSlugMembers = os
  .route({
    method: 'POST',
    path: '/{account_slug}/members',
    tags: ['member'],
    summary: 'Add a member to a team',
  })
  .input(
    z.object({
      account_slug: z.string(),
      role: z.enum(['Owner', 'Developer', 'Billing Admin', 'Reviewer']).exactOptional(),
      email: z.string().exactOptional(),
    }),
  )
  .output(z.array(MemberSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountSlugMembersMemberId = os
  .route({
    method: 'GET',
    path: '/{account_slug}/members/{member_id}',
    tags: ['member'],
    summary: 'Get a team member',
  })
  .input(z.object({ account_slug: z.string(), member_id: z.string() }))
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
    z.object({
      account_slug: z.string(),
      member_id: z.string(),
      role: z.enum(['Owner', 'Developer', 'Billing Admin', 'Reviewer']).exactOptional(),
      site_access: z.enum(['all', 'none', 'selected']).exactOptional(),
      site_ids: z.array(z.string()).exactOptional(),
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
  .input(z.object({ account_slug: z.string(), member_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
