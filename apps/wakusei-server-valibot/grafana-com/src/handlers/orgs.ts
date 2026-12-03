import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      orgSlugOrId: v.string(),
      month: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      year: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      format: v.optional(v.literal('csv')),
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
  .input(v.object({ orgSlugOrId: v.string() }))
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
    v.object({
      orgSlug: v.string(),
      cluster: v.optional(v.string()),
      direction: v.optional(v.picklist(['asc', 'desc'])),
      id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      idIn: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
      name: v.optional(v.string()),
      nameIn: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      orderBy: v.optional(
        v.picklist([
          'id',
          'name',
          'version',
          'createdAt',
          'runningVersion',
          'billingActiveUsers',
          'billingGrafanaActiveUsers',
          'billingOnCallActiveUsers',
          'currentActiveUsers',
          'currentActiveAdminUsers',
          'currentActiveEditorUsers',
          'currentActiveViewerUsers',
        ]),
      ),
      plan: v.optional(
        v.picklist([
          'free',
          'free-trial',
          'gcloud',
          'enterprise',
          'advanced',
          'payg',
          'fedramp',
          'trial',
          'logsdemo',
          'starter',
          'starter-prom',
          'basic',
          'basic-prom',
          'bundled',
          'fog',
        ]),
      ),
      planIn: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'free',
              'free-trial',
              'gcloud',
              'enterprise',
              'advanced',
              'payg',
              'fedramp',
              'trial',
              'logsdemo',
              'starter',
              'starter-prom',
              'basic',
              'basic-prom',
              'bundled',
              'fog',
            ]),
          ),
        ),
      ),
      planNot: v.optional(v.string()),
      slug: v.optional(v.string()),
      slugIn: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      url: v.optional(v.string()),
      urlIn: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(GetInstances200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsSlugOrId = os
  .route({ method: 'GET', path: '/orgs/{slugOrId}', tags: ['orgs'] })
  .input(v.object({ slugOrId: v.string() }))
  .output(FormattedApiOrgPublicSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsSlugOrIdCheckVisibility = os
  .route({
    method: 'GET',
    path: '/orgs/{slugOrId}/check-visibility',
    tags: ['orgs'],
    description: 'Check visibility of the org',
  })
  .input(v.object({ slugOrId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsSlugOrIdMembers = os
  .route({ method: 'GET', path: '/orgs/{slugOrId}/members', tags: ['orgs'] })
  .input(
    v.object({
      slugOrId: v.string(),
      billing: v.optional(v.string()),
      direction: v.optional(v.string()),
      orderBy: v.optional(v.string()),
      privacy: v.optional(v.string()),
      privacyIn: v.optional(v.string()),
    }),
  )
  .output(OrgMemberListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgsSlugOrIdMembers = os
  .route({ method: 'POST', path: '/orgs/{slugOrId}/members', tags: ['orgs'] })
  .input(
    v.object({
      slugOrId: v.string(),
      billing: v.optional(v.pipe(v.number(), v.integer())),
      privacy: v.optional(v.string()),
      role: v.optional(v.string()),
      security: v.optional(v.pipe(v.number(), v.integer())),
      username: v.string(),
    }),
  )
  .output(FormattedOrgMembershipSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsSlugOrIdMembersUsernameOrId = os
  .route({ method: 'GET', path: '/orgs/{slugOrId}/members/{usernameOrId}', tags: ['orgs'] })
  .input(v.object({ slugOrId: v.string(), usernameOrId: v.string() }))
  .output(FormattedOrgMembershipSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgsSlugOrIdMembersUsernameOrId = os
  .route({ method: 'POST', path: '/orgs/{slugOrId}/members/{usernameOrId}', tags: ['orgs'] })
  .input(
    v.object({
      slugOrId: v.string(),
      usernameOrId: v.string(),
      billing: v.optional(v.pipe(v.number(), v.integer())),
      defaultOrg: v.optional(v.string()),
      privacy: v.optional(v.string()),
      role: v.optional(v.string()),
      security: v.optional(v.pipe(v.number(), v.integer())),
    }),
  )
  .output(FormattedOrgMembershipSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrgsSlugOrIdMembersUsernameOrId = os
  .route({ method: 'DELETE', path: '/orgs/{slugOrId}/members/{usernameOrId}', tags: ['orgs'] })
  .input(v.object({ slugOrId: v.string(), usernameOrId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsSlugOrIdSettings = os
  .route({
    method: 'GET',
    path: '/orgs/{slugOrId}/settings',
    tags: ['orgs'],
    summary: 'Get org settings',
  })
  .input(v.object({ slugOrId: v.string() }))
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
    v.object({
      slugOrId: v.string(),
      aiDataSharingOptOut: v.optional(v.nullable(v.boolean())),
      allowedInviteDomains: v.optional(v.nullable(v.string())),
      disableTokenExpirationEmails: v.optional(v.nullable(v.boolean())),
      maxTokenExpirationDays: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      mfaAdminRecoveryOnly: v.optional(v.nullable(v.boolean())),
      mfaRequired: v.optional(v.nullable(v.boolean())),
    }),
  )
  .output(FormattedApiOrgSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
