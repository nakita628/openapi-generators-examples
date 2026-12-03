import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  FormattedApiOrgPublicSchema,
  FormattedApiOrgSettingsSchema,
  FormattedOrgMembershipSchema,
  GetInstances200ResponseSchema,
  GetOrgBilledUsage200ResponseSchema,
  OrgBilledUsageHistorySchema,
  OrgMemberListResponseSchema,
} from '../components'

export const getOrgsOrgSlugOrIdBilledUsage = os
  .route({
    method: 'GET',
    path: '/orgs/{orgSlugOrId}/billed-usage',
    tags: ['orgs'],
    summary: "Retrieve an org's billed usage for a specific month",
  })
  .input(
    type({
      orgSlugOrId: type('string'),
      month: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      year: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': type("'csv'"),
    }),
  )
  .output(GetOrgBilledUsage200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsOrgSlugOrIdBilledUsageHistory = os
  .route({
    method: 'GET',
    path: '/orgs/{orgSlugOrId}/billed-usage-history',
    tags: ['orgs'],
    summary: "Retrieve an org's billed usage items for the last 12 months",
  })
  .input(type({ orgSlugOrId: type('string') }))
  .output(OrgBilledUsageHistorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsOrgSlugInstances = os
  .route({
    method: 'GET',
    path: '/orgs/{orgSlug}/instances',
    tags: ['orgs'],
    summary: 'Get the list of instances belonging to the org',
  })
  .input(
    type({
      orgSlug: type('string'),
      'cluster?': type('string'),
      'direction?': type("'asc' | 'desc'"),
      'id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'idIn?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'name?': type('string'),
      'nameIn?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'orderBy?': type(
        "'id' | 'name' | 'version' | 'createdAt' | 'runningVersion' | 'billingActiveUsers' | 'billingGrafanaActiveUsers' | 'billingOnCallActiveUsers' | 'currentActiveUsers' | 'currentActiveAdminUsers' | 'currentActiveEditorUsers' | 'currentActiveViewerUsers'",
      ),
      'plan?': type(
        "'free' | 'free-trial' | 'gcloud' | 'enterprise' | 'advanced' | 'payg' | 'fedramp' | 'trial' | 'logsdemo' | 'starter' | 'starter-prom' | 'basic' | 'basic-prom' | 'bundled' | 'fog'",
      ),
      'planIn?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'free' | 'free-trial' | 'gcloud' | 'enterprise' | 'advanced' | 'payg' | 'fedramp' | 'trial' | 'logsdemo' | 'starter' | 'starter-prom' | 'basic' | 'basic-prom' | 'bundled' | 'fog'",
        ).array(),
      ),
      'planNot?': type('string'),
      'slug?': type('string'),
      'slugIn?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'url?': type('string'),
      'urlIn?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(GetInstances200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsSlugOrId = os
  .route({ method: 'GET', path: '/orgs/{slugOrId}', tags: ['orgs'] })
  .input(type({ slugOrId: type('string') }))
  .output(FormattedApiOrgPublicSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsSlugOrIdCheckVisibility = os
  .route({
    method: 'GET',
    path: '/orgs/{slugOrId}/check-visibility',
    tags: ['orgs'],
    description: 'Check visibility of the org',
  })
  .input(type({ slugOrId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsSlugOrIdMembers = os
  .route({ method: 'GET', path: '/orgs/{slugOrId}/members', tags: ['orgs'] })
  .input(
    type({
      slugOrId: type('string'),
      'billing?': type('string'),
      'direction?': type('string'),
      'orderBy?': type('string'),
      'privacy?': type('string'),
      'privacyIn?': type('string'),
    }),
  )
  .output(OrgMemberListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgsSlugOrIdMembers = os
  .route({ method: 'POST', path: '/orgs/{slugOrId}/members', tags: ['orgs'] })
  .input(
    type({
      slugOrId: type('string'),
      'billing?': type('number.integer'),
      'privacy?': type('string'),
      'role?': type('string'),
      'security?': type('number.integer'),
      username: type('string'),
    }),
  )
  .output(FormattedOrgMembershipSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsSlugOrIdMembersUsernameOrId = os
  .route({ method: 'GET', path: '/orgs/{slugOrId}/members/{usernameOrId}', tags: ['orgs'] })
  .input(type({ slugOrId: type('string'), usernameOrId: type('string') }))
  .output(FormattedOrgMembershipSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgsSlugOrIdMembersUsernameOrId = os
  .route({ method: 'POST', path: '/orgs/{slugOrId}/members/{usernameOrId}', tags: ['orgs'] })
  .input(
    type({
      slugOrId: type('string'),
      usernameOrId: type('string'),
      'billing?': type('number.integer'),
      'defaultOrg?': type('string'),
      'privacy?': type('string'),
      'role?': type('string'),
      'security?': type('number.integer'),
    }),
  )
  .output(FormattedOrgMembershipSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrgsSlugOrIdMembersUsernameOrId = os
  .route({ method: 'DELETE', path: '/orgs/{slugOrId}/members/{usernameOrId}', tags: ['orgs'] })
  .input(type({ slugOrId: type('string'), usernameOrId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsSlugOrIdSettings = os
  .route({
    method: 'GET',
    path: '/orgs/{slugOrId}/settings',
    tags: ['orgs'],
    summary: 'Get org settings',
  })
  .input(type({ slugOrId: type('string') }))
  .output(FormattedApiOrgSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgsSlugOrIdSettings = os
  .route({
    method: 'POST',
    path: '/orgs/{slugOrId}/settings',
    tags: ['orgs'],
    summary: 'Update org settings',
  })
  .input(
    type({
      slugOrId: type('string'),
      'aiDataSharingOptOut?': type('boolean | null'),
      'allowedInviteDomains?': type('string | null'),
      'disableTokenExpirationEmails?': type('boolean | null'),
      'maxTokenExpirationDays?': type('number.integer | null'),
      'mfaAdminRecoveryOnly?': type('boolean | null'),
      'mfaRequired?': type('boolean | null'),
    }),
  )
  .output(FormattedApiOrgSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
