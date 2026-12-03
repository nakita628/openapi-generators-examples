import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      orgSlugOrId: z.string(),
      month: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      year: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      format: z.literal('csv').exactOptional(),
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
  .input(z.object({ orgSlugOrId: z.string() }))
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
    z.object({
      orgSlug: z.string(),
      cluster: z.string().exactOptional(),
      direction: z.enum(['asc', 'desc']).exactOptional(),
      id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      idIn: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ),
        )
        .exactOptional(),
      name: z.string().exactOptional(),
      nameIn: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      orderBy: z
        .enum([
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
        ])
        .exactOptional(),
      plan: z
        .enum([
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
        ])
        .exactOptional(),
      planIn: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.enum([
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
        )
        .exactOptional(),
      planNot: z.string().exactOptional(),
      slug: z.string().exactOptional(),
      slugIn: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      url: z.string().exactOptional(),
      urlIn: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(GetInstances200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsSlugOrId = os
  .route({ method: 'GET', path: '/orgs/{slugOrId}', tags: ['orgs'] })
  .input(z.object({ slugOrId: z.string() }))
  .output(FormattedApiOrgPublicSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsSlugOrIdCheckVisibility = os
  .route({
    method: 'GET',
    path: '/orgs/{slugOrId}/check-visibility',
    tags: ['orgs'],
    description: 'Check visibility of the org',
  })
  .input(z.object({ slugOrId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsSlugOrIdMembers = os
  .route({ method: 'GET', path: '/orgs/{slugOrId}/members', tags: ['orgs'] })
  .input(
    z.object({
      slugOrId: z.string(),
      billing: z.string().exactOptional(),
      direction: z.string().exactOptional(),
      orderBy: z.string().exactOptional(),
      privacy: z.string().exactOptional(),
      privacyIn: z.string().exactOptional(),
    }),
  )
  .output(OrgMemberListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgsSlugOrIdMembers = os
  .route({ method: 'POST', path: '/orgs/{slugOrId}/members', tags: ['orgs'] })
  .input(
    z.object({
      slugOrId: z.string(),
      billing: z.int().exactOptional(),
      privacy: z.string().exactOptional(),
      role: z.string().exactOptional(),
      security: z.int().exactOptional(),
      username: z.string(),
    }),
  )
  .output(FormattedOrgMembershipSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsSlugOrIdMembersUsernameOrId = os
  .route({ method: 'GET', path: '/orgs/{slugOrId}/members/{usernameOrId}', tags: ['orgs'] })
  .input(z.object({ slugOrId: z.string(), usernameOrId: z.string() }))
  .output(FormattedOrgMembershipSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgsSlugOrIdMembersUsernameOrId = os
  .route({ method: 'POST', path: '/orgs/{slugOrId}/members/{usernameOrId}', tags: ['orgs'] })
  .input(
    z.object({
      slugOrId: z.string(),
      usernameOrId: z.string(),
      billing: z.int().exactOptional(),
      defaultOrg: z.string().exactOptional(),
      privacy: z.string().exactOptional(),
      role: z.string().exactOptional(),
      security: z.int().exactOptional(),
    }),
  )
  .output(FormattedOrgMembershipSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrgsSlugOrIdMembersUsernameOrId = os
  .route({ method: 'DELETE', path: '/orgs/{slugOrId}/members/{usernameOrId}', tags: ['orgs'] })
  .input(z.object({ slugOrId: z.string(), usernameOrId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsSlugOrIdSettings = os
  .route({
    method: 'GET',
    path: '/orgs/{slugOrId}/settings',
    tags: ['orgs'],
    summary: 'Get org settings',
  })
  .input(z.object({ slugOrId: z.string() }))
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
    z.object({
      slugOrId: z.string(),
      aiDataSharingOptOut: z.boolean().nullable().exactOptional(),
      allowedInviteDomains: z.string().nullable().exactOptional(),
      disableTokenExpirationEmails: z.boolean().nullable().exactOptional(),
      maxTokenExpirationDays: z.int().nullable().exactOptional(),
      mfaAdminRecoveryOnly: z.boolean().nullable().exactOptional(),
      mfaRequired: z.boolean().nullable().exactOptional(),
    }),
  )
  .output(FormattedApiOrgSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
