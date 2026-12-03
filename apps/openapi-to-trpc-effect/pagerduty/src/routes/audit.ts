import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AuditRecordResponseSchemaSchema } from '../components'

const t = initTRPC.create()

export const auditRouter = t.router({
  getAuditRecords: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          cursor: Schema.optionalKey(Schema.String),
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'root_resource_types[]': Schema.optionalKey(
            Schema.Literals([
              'users',
              'teams',
              'schedules',
              'escalation_policies',
              'services',
              'ip_allow_lists',
            ]).annotate({ jsonSchemaExamples: ['users'] }),
          ),
          actor_type: Schema.optionalKey(
            Schema.Literals(['user_reference', 'api_key_reference', 'app_reference']).annotate({
              jsonSchemaExamples: ['user_reference'],
            }),
          ),
          actor_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P123456'] })),
          method_type: Schema.optionalKey(
            Schema.Literals([
              'browser',
              'oauth',
              'api_token',
              'identity_provider',
              'other',
            ]).annotate({
              description:
                'Describes the method used to perform the action:\n\n`browser` -- authenticated user session. Session value is not returned in the `truncated_token` field.\n\n`oauth` -- access token obtained via the OAuth flow. Truncated token value is returned in the `truncated_token` field.\n\n`api_token` -- Pagerduty API token. Truncated token value is returned in the `truncated_token` field.\n\n`identity_provider` -- action performed by an Identity provider on behalf of a user. No value is returned in the `truncated_token` field.\n\n`other` -- Method that does not fall in the predefined categories. Truncated token value MAY be returned in the `truncated_token` field.\n',
            }),
          ),
          method_truncated_token: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['3xyz'] }),
          ),
          'actions[]': Schema.optionalKey(
            Schema.Literals(['create', 'update', 'delete']).annotate({
              description: 'The action executed on the aggregate\n',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuditRecordResponseSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
