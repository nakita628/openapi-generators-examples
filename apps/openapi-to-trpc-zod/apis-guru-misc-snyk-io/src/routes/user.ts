import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const userRouter = t.router({
  getUserMe: t.procedure
    .output(
      z.object({
        email: z.string().meta({ description: 'The email of the user.' }).exactOptional(),
        id: z.string().meta({ description: 'The id of the user.' }).exactOptional(),
        orgs: z
          .any()
          .meta({ description: 'The organizations that the user belongs to.' })
          .exactOptional(),
        username: z.string().meta({ description: 'The username of the user.' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserMeNotificationSettingsOrgOrgId: t.procedure
    .input(z.object({ orgId: z.string() }))
    .output(
      z.object({
        'new-issues-remediations': z
          .object({
            enabled: z.boolean().meta({ description: 'Whether notifications should be sent' }),
            inherited: z
              .boolean()
              .meta({
                description:
                  'Whether the setting was found on the requested context directly or inherited from a parent',
              })
              .exactOptional(),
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
            inherited: z
              .boolean()
              .meta({
                description:
                  'Whether the setting was found on the requested context directly or inherited from a parent',
              })
              .exactOptional(),
          })
          .exactOptional(),
        'test-limit': z
          .object({
            enabled: z.boolean().meta({ description: 'Whether notifications should be sent' }),
            inherited: z
              .boolean()
              .meta({
                description:
                  'Whether the setting was found on the requested context directly or inherited from a parent',
              })
              .exactOptional(),
          })
          .exactOptional(),
        'weekly-report': z
          .object({
            enabled: z.boolean().meta({ description: 'Whether notifications should be sent' }),
            inherited: z
              .boolean()
              .meta({
                description:
                  'Whether the setting was found on the requested context directly or inherited from a parent',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserMeNotificationSettingsOrgOrgId: t.procedure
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
    .output(
      z.object({
        'new-issues-remediations': z
          .object({
            enabled: z.boolean().meta({ description: 'Whether notifications should be sent' }),
            inherited: z
              .boolean()
              .meta({
                description:
                  'Whether the setting was found on the requested context directly or inherited from a parent',
              })
              .exactOptional(),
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
            inherited: z
              .boolean()
              .meta({
                description:
                  'Whether the setting was found on the requested context directly or inherited from a parent',
              })
              .exactOptional(),
          })
          .exactOptional(),
        'test-limit': z
          .object({
            enabled: z.boolean().meta({ description: 'Whether notifications should be sent' }),
            inherited: z
              .boolean()
              .meta({
                description:
                  'Whether the setting was found on the requested context directly or inherited from a parent',
              })
              .exactOptional(),
          })
          .exactOptional(),
        'weekly-report': z
          .object({
            enabled: z.boolean().meta({ description: 'Whether notifications should be sent' }),
            inherited: z
              .boolean()
              .meta({
                description:
                  'Whether the setting was found on the requested context directly or inherited from a parent',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserMeNotificationSettingsOrgOrgIdProjectProjectId: t.procedure
    .input(z.object({ orgId: z.string(), projectId: z.string() }))
    .output(
      z.object({
        'new-issues-remediations': z
          .object({
            enabled: z.boolean().meta({ description: 'Whether notifications should be sent' }),
            inherited: z
              .boolean()
              .meta({
                description:
                  'Whether the setting was found on the requested context directly or inherited from a parent',
              })
              .exactOptional(),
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
            inherited: z
              .boolean()
              .meta({
                description:
                  'Whether the setting was found on the requested context directly or inherited from a parent',
              })
              .exactOptional(),
          })
          .exactOptional(),
        'test-limit': z
          .object({
            enabled: z.boolean().meta({ description: 'Whether notifications should be sent' }),
            inherited: z
              .boolean()
              .meta({
                description:
                  'Whether the setting was found on the requested context directly or inherited from a parent',
              })
              .exactOptional(),
          })
          .exactOptional(),
        'weekly-report': z
          .object({
            enabled: z.boolean().meta({ description: 'Whether notifications should be sent' }),
            inherited: z
              .boolean()
              .meta({
                description:
                  'Whether the setting was found on the requested context directly or inherited from a parent',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserMeNotificationSettingsOrgOrgIdProjectProjectId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserId: t.procedure
    .input(z.object({ userId: z.string() }))
    .output(
      z.object({
        email: z.string().meta({ description: 'The email of the user.' }).exactOptional(),
        id: z.string().meta({ description: 'The id of the user.' }).exactOptional(),
        name: z.string().meta({ description: 'The name of the user.' }).exactOptional(),
        username: z.string().meta({ description: 'The username of the user.' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
