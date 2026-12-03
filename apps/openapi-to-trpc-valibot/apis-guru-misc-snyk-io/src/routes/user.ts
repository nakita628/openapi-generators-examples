import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const userRouter = t.router({
  getUserMe: t.procedure
    .output(
      v.partial(
        v.object({
          email: v.pipe(v.string(), v.description('The email of the user.')),
          id: v.pipe(v.string(), v.description('The id of the user.')),
          orgs: v.pipe(v.any(), v.description('The organizations that the user belongs to.')),
          username: v.pipe(v.string(), v.description('The username of the user.')),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserMeNotificationSettingsOrgOrgId: t.procedure
    .input(v.object({ orgId: v.string() }))
    .output(
      v.partial(
        v.object({
          'new-issues-remediations': v.object({
            enabled: v.pipe(v.boolean(), v.description('Whether notifications should be sent')),
            inherited: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Whether the setting was found on the requested context directly or inherited from a parent',
                ),
              ),
            ),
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
          'project-imported': v.object({
            enabled: v.pipe(v.boolean(), v.description('Whether notifications should be sent')),
            inherited: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Whether the setting was found on the requested context directly or inherited from a parent',
                ),
              ),
            ),
          }),
          'test-limit': v.object({
            enabled: v.pipe(v.boolean(), v.description('Whether notifications should be sent')),
            inherited: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Whether the setting was found on the requested context directly or inherited from a parent',
                ),
              ),
            ),
          }),
          'weekly-report': v.object({
            enabled: v.pipe(v.boolean(), v.description('Whether notifications should be sent')),
            inherited: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Whether the setting was found on the requested context directly or inherited from a parent',
                ),
              ),
            ),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserMeNotificationSettingsOrgOrgId: t.procedure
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
    .output(
      v.partial(
        v.object({
          'new-issues-remediations': v.object({
            enabled: v.pipe(v.boolean(), v.description('Whether notifications should be sent')),
            inherited: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Whether the setting was found on the requested context directly or inherited from a parent',
                ),
              ),
            ),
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
          'project-imported': v.object({
            enabled: v.pipe(v.boolean(), v.description('Whether notifications should be sent')),
            inherited: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Whether the setting was found on the requested context directly or inherited from a parent',
                ),
              ),
            ),
          }),
          'test-limit': v.object({
            enabled: v.pipe(v.boolean(), v.description('Whether notifications should be sent')),
            inherited: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Whether the setting was found on the requested context directly or inherited from a parent',
                ),
              ),
            ),
          }),
          'weekly-report': v.object({
            enabled: v.pipe(v.boolean(), v.description('Whether notifications should be sent')),
            inherited: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Whether the setting was found on the requested context directly or inherited from a parent',
                ),
              ),
            ),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserMeNotificationSettingsOrgOrgIdProjectProjectId: t.procedure
    .input(v.object({ orgId: v.string(), projectId: v.string() }))
    .output(
      v.partial(
        v.object({
          'new-issues-remediations': v.object({
            enabled: v.pipe(v.boolean(), v.description('Whether notifications should be sent')),
            inherited: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Whether the setting was found on the requested context directly or inherited from a parent',
                ),
              ),
            ),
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
          'project-imported': v.object({
            enabled: v.pipe(v.boolean(), v.description('Whether notifications should be sent')),
            inherited: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Whether the setting was found on the requested context directly or inherited from a parent',
                ),
              ),
            ),
          }),
          'test-limit': v.object({
            enabled: v.pipe(v.boolean(), v.description('Whether notifications should be sent')),
            inherited: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Whether the setting was found on the requested context directly or inherited from a parent',
                ),
              ),
            ),
          }),
          'weekly-report': v.object({
            enabled: v.pipe(v.boolean(), v.description('Whether notifications should be sent')),
            inherited: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Whether the setting was found on the requested context directly or inherited from a parent',
                ),
              ),
            ),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserMeNotificationSettingsOrgOrgIdProjectProjectId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserId: t.procedure
    .input(v.object({ userId: v.string() }))
    .output(
      v.partial(
        v.object({
          email: v.pipe(v.string(), v.description('The email of the user.')),
          id: v.pipe(v.string(), v.description('The id of the user.')),
          name: v.pipe(v.string(), v.description('The name of the user.')),
          username: v.pipe(v.string(), v.description('The username of the user.')),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
