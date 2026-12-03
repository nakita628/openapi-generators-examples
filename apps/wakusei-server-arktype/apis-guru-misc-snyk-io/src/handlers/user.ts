import { os } from '@orpc/server'
import { type } from 'arktype'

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
  .input(type({ orgId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserMeNotificationSettingsOrgOrgId = os
  .route({
    method: 'PUT',
    path: '/user/me/notification-settings/org/{orgId}',
    tags: ['Users'],
    summary: 'Modify organization notification settings',
  })
  .input(
    type({
      orgId: type('string'),
      'new-issues-remediations?': type({
        enabled: type('boolean').describe('Whether notifications should be sent'),
        issueSeverity: type("'all' | 'high'").describe(
          'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
        ),
        issueType: type("'all' | 'vuln' | 'license' | 'none'").describe(
          'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
        ),
      }),
      'project-imported?': type({
        enabled: type('boolean').describe('Whether notifications should be sent'),
      }),
      'test-limit?': type({
        enabled: type('boolean').describe('Whether notifications should be sent'),
      }),
      'weekly-report?': type({
        enabled: type('boolean').describe('Whether notifications should be sent'),
      }),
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
  .input(type({ orgId: type('string'), projectId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserMeNotificationSettingsOrgOrgIdProjectProjectId = os
  .route({
    method: 'PUT',
    path: '/user/me/notification-settings/org/{orgId}/project/{projectId}',
    tags: ['Users'],
    summary: 'Modify project notification settings',
  })
  .input(
    type({
      orgId: type('string'),
      projectId: type('string'),
      'new-issues-remediations?': type({
        enabled: type('boolean').describe('Whether notifications should be sent'),
        issueSeverity: type("'all' | 'high'").describe(
          'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
        ),
        issueType: type("'all' | 'vuln' | 'license' | 'none'").describe(
          'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
        ),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserId = os
  .route({ method: 'GET', path: '/user/{userId}', tags: ['Users'], summary: 'Get User Details' })
  .input(type({ userId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
