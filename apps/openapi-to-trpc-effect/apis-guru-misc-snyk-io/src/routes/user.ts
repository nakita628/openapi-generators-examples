import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const userRouter = t.router({
  getUserMe: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.annotate({ description: 'The email of the user.' }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'The id of the user.' })),
          orgs: Schema.optionalKey(
            Schema.Unknown.annotate({ description: 'The organizations that the user belongs to.' }),
          ),
          username: Schema.optionalKey(
            Schema.String.annotate({ description: 'The username of the user.' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserMeNotificationSettingsOrgOrgId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'new-issues-remediations': Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.Boolean.annotate({
                description: 'Whether notifications should be sent',
              }),
              inherited: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the setting was found on the requested context directly or inherited from a parent',
                }),
              ),
              issueSeverity: Schema.Literals(['all', 'high']).annotate({
                description:
                  'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
              }),
              issueType: Schema.Literals(['all', 'vuln', 'license', 'none']).annotate({
                description:
                  'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
              }),
            }),
          ),
          'project-imported': Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.Boolean.annotate({
                description: 'Whether notifications should be sent',
              }),
              inherited: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the setting was found on the requested context directly or inherited from a parent',
                }),
              ),
            }),
          ),
          'test-limit': Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.Boolean.annotate({
                description: 'Whether notifications should be sent',
              }),
              inherited: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the setting was found on the requested context directly or inherited from a parent',
                }),
              ),
            }),
          ),
          'weekly-report': Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.Boolean.annotate({
                description: 'Whether notifications should be sent',
              }),
              inherited: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the setting was found on the requested context directly or inherited from a parent',
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserMeNotificationSettingsOrgOrgId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgId: Schema.String,
          'new-issues-remediations': Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.Boolean.annotate({
                description: 'Whether notifications should be sent',
              }),
              issueSeverity: Schema.Literals(['all', 'high']).annotate({
                description:
                  'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
              }),
              issueType: Schema.Literals(['all', 'vuln', 'license', 'none']).annotate({
                description:
                  'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
              }),
            }),
          ),
          'project-imported': Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.Boolean.annotate({
                description: 'Whether notifications should be sent',
              }),
            }),
          ),
          'test-limit': Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.Boolean.annotate({
                description: 'Whether notifications should be sent',
              }),
            }),
          ),
          'weekly-report': Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.Boolean.annotate({
                description: 'Whether notifications should be sent',
              }),
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'new-issues-remediations': Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.Boolean.annotate({
                description: 'Whether notifications should be sent',
              }),
              inherited: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the setting was found on the requested context directly or inherited from a parent',
                }),
              ),
              issueSeverity: Schema.Literals(['all', 'high']).annotate({
                description:
                  'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
              }),
              issueType: Schema.Literals(['all', 'vuln', 'license', 'none']).annotate({
                description:
                  'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
              }),
            }),
          ),
          'project-imported': Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.Boolean.annotate({
                description: 'Whether notifications should be sent',
              }),
              inherited: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the setting was found on the requested context directly or inherited from a parent',
                }),
              ),
            }),
          ),
          'test-limit': Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.Boolean.annotate({
                description: 'Whether notifications should be sent',
              }),
              inherited: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the setting was found on the requested context directly or inherited from a parent',
                }),
              ),
            }),
          ),
          'weekly-report': Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.Boolean.annotate({
                description: 'Whether notifications should be sent',
              }),
              inherited: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the setting was found on the requested context directly or inherited from a parent',
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserMeNotificationSettingsOrgOrgIdProjectProjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, projectId: Schema.String })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'new-issues-remediations': Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.Boolean.annotate({
                description: 'Whether notifications should be sent',
              }),
              inherited: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the setting was found on the requested context directly or inherited from a parent',
                }),
              ),
              issueSeverity: Schema.Literals(['all', 'high']).annotate({
                description:
                  'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
              }),
              issueType: Schema.Literals(['all', 'vuln', 'license', 'none']).annotate({
                description:
                  'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
              }),
            }),
          ),
          'project-imported': Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.Boolean.annotate({
                description: 'Whether notifications should be sent',
              }),
              inherited: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the setting was found on the requested context directly or inherited from a parent',
                }),
              ),
            }),
          ),
          'test-limit': Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.Boolean.annotate({
                description: 'Whether notifications should be sent',
              }),
              inherited: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the setting was found on the requested context directly or inherited from a parent',
                }),
              ),
            }),
          ),
          'weekly-report': Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.Boolean.annotate({
                description: 'Whether notifications should be sent',
              }),
              inherited: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the setting was found on the requested context directly or inherited from a parent',
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserMeNotificationSettingsOrgOrgIdProjectProjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgId: Schema.String,
          projectId: Schema.String,
          'new-issues-remediations': Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.Boolean.annotate({
                description: 'Whether notifications should be sent',
              }),
              issueSeverity: Schema.Literals(['all', 'high']).annotate({
                description:
                  'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
              }),
              issueType: Schema.Literals(['all', 'vuln', 'license', 'none']).annotate({
                description:
                  'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
              }),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.annotate({ description: 'The email of the user.' }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'The id of the user.' })),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the user.' }),
          ),
          username: Schema.optionalKey(
            Schema.String.annotate({ description: 'The username of the user.' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
