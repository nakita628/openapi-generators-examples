import { os } from '@orpc/server'
import * as z from 'zod'

export const getUserMe = os
  .route({ method: 'GET', path: '/user/me', tags: ['Users'], summary: 'Get My Details' })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserMeNotificationSettingsOrgOrgId = os
  .route({
    method: 'GET',
    path: '/user/me/notification-settings/org/{orgId}',
    tags: ['Users'],
    summary: 'Get organization notification settings',
  })
  .input(z.object({ orgId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserMeNotificationSettingsOrgOrgId = os
  .route({
    method: 'PUT',
    path: '/user/me/notification-settings/org/{orgId}',
    tags: ['Users'],
    summary: 'Modify organization notification settings',
  })
  .input(
    z.object({
      orgId: z.string(),
      'new-issues-remediations': z
        .object({
          enabled: z.boolean().meta({ description: 'Whether notifications should be sent' }),
          issueSeverity: z
            .enum(['all', 'high'])
            .meta({
              description:
                'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
            }),
          issueType: z
            .enum(['all', 'vuln', 'license', 'none'])
            .meta({
              description:
                'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
            }),
        })
        .exactOptional(),
      'project-imported': z
        .object({
          enabled: z.boolean().meta({ description: 'Whether notifications should be sent' }),
        })
        .exactOptional(),
      'test-limit': z
        .object({
          enabled: z.boolean().meta({ description: 'Whether notifications should be sent' }),
        })
        .exactOptional(),
      'weekly-report': z
        .object({
          enabled: z.boolean().meta({ description: 'Whether notifications should be sent' }),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserMeNotificationSettingsOrgOrgIdProjectProjectId = os
  .route({
    method: 'GET',
    path: '/user/me/notification-settings/org/{orgId}/project/{projectId}',
    tags: ['Users'],
    summary: 'Get project notification settings',
  })
  .input(z.object({ orgId: z.string(), projectId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserMeNotificationSettingsOrgOrgIdProjectProjectId = os
  .route({
    method: 'PUT',
    path: '/user/me/notification-settings/org/{orgId}/project/{projectId}',
    tags: ['Users'],
    summary: 'Modify project notification settings',
  })
  .input(
    z.object({
      orgId: z.string(),
      projectId: z.string(),
      'new-issues-remediations': z
        .object({
          enabled: z.boolean().meta({ description: 'Whether notifications should be sent' }),
          issueSeverity: z
            .enum(['all', 'high'])
            .meta({
              description:
                'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
            }),
          issueType: z
            .enum(['all', 'vuln', 'license', 'none'])
            .meta({
              description:
                'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
            }),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserId = os
  .route({ method: 'GET', path: '/user/{userId}', tags: ['Users'], summary: 'Get User Details' })
  .input(z.object({ userId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
