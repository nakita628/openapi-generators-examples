import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ account_id: type('string') }))
  .output(type(BuildStatusSchema).array())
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
    type({
      account_slug: type('string'),
      'name?': type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(SiteSchema).array())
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
    type({
      account_slug: type('string'),
      'configure_dns?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(type({ account_slug: type('string') }))
  .output(type(MemberSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountSlugMembers = os
  .route({
    method: 'POST',
    path: '/{account_slug}/members',
    tags: ['member'],
    summary: 'Add a member to a team',
  })
  .input(
    type({
      account_slug: type('string'),
      'role?': type("'Owner' | 'Developer' | 'Billing Admin' | 'Reviewer'"),
      'email?': type('string'),
    }),
  )
  .output(type(MemberSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountSlugMembersMemberId = os
  .route({
    method: 'GET',
    path: '/{account_slug}/members/{member_id}',
    tags: ['member'],
    summary: 'Get a team member',
  })
  .input(type({ account_slug: type('string'), member_id: type('string') }))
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
    type({
      account_slug: type('string'),
      member_id: type('string'),
      'role?': type("'Owner' | 'Developer' | 'Billing Admin' | 'Reviewer'"),
      'site_access?': type("'all' | 'none' | 'selected'"),
      'site_ids?': type('string[]'),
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
  .input(type({ account_slug: type('string'), member_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
