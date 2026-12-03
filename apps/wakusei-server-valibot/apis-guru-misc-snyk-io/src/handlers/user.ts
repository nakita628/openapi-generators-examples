import { os } from '@orpc/server'
import * as v from 'valibot'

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
  .input(v.object({ orgId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserMeNotificationSettingsOrgOrgId = os
  .route({
    method: 'PUT',
    path: '/user/me/notification-settings/org/{orgId}',
    tags: ['Users'],
    summary: 'Modify organization notification settings',
  })
  .input(
    v.object({
      orgId: v.string(),
      'new-issues-remediations': v.optional(
        v.object({
          enabled: v.pipe(v.boolean(), v.description('Whether notifications should be sent')),
          issueSeverity: v.pipe(
            v.picklist(['all', 'high']),
            v.description(
              'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
            ),
          ),
          issueType: v.pipe(
            v.picklist(['all', 'vuln', 'license', 'none']),
            v.description(
              'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
            ),
          ),
        }),
      ),
      'project-imported': v.optional(
        v.object({
          enabled: v.pipe(v.boolean(), v.description('Whether notifications should be sent')),
        }),
      ),
      'test-limit': v.optional(
        v.object({
          enabled: v.pipe(v.boolean(), v.description('Whether notifications should be sent')),
        }),
      ),
      'weekly-report': v.optional(
        v.object({
          enabled: v.pipe(v.boolean(), v.description('Whether notifications should be sent')),
        }),
      ),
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
  .input(v.object({ orgId: v.string(), projectId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserMeNotificationSettingsOrgOrgIdProjectProjectId = os
  .route({
    method: 'PUT',
    path: '/user/me/notification-settings/org/{orgId}/project/{projectId}',
    tags: ['Users'],
    summary: 'Modify project notification settings',
  })
  .input(
    v.object({
      orgId: v.string(),
      projectId: v.string(),
      'new-issues-remediations': v.optional(
        v.object({
          enabled: v.pipe(v.boolean(), v.description('Whether notifications should be sent')),
          issueSeverity: v.pipe(
            v.picklist(['all', 'high']),
            v.description(
              'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
            ),
          ),
          issueType: v.pipe(
            v.picklist(['all', 'vuln', 'license', 'none']),
            v.description(
              'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
            ),
          ),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserId = os
  .route({ method: 'GET', path: '/user/{userId}', tags: ['Users'], summary: 'Get User Details' })
  .input(v.object({ userId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
