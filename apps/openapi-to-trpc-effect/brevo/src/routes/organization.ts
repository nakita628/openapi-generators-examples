import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { InviteuserSchema } from '../components'

const t = initTRPC.create()

export const organizationRouter = t.router({
  getOrganizationActivities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startDate: Schema.optionalKey(Schema.String),
          endDate: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          limit: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
              Schema.isLessThanOrEqualToBigInt(100n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10n))),
          offset: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          logs: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                action: Schema.String.annotate({
                  description: 'Type of activity in the account.',
                  jsonSchemaExamples: ['login-success'],
                }),
                date: Schema.String.annotate({
                  description: 'Time of the activity.',
                  jsonSchemaExamples: ['2023-03-27T16:30:00Z'],
                }),
                user_agent: Schema.String.annotate({
                  description: 'Browser details of the user who performed the activity.',
                  jsonSchemaExamples: ['Mozilla/5.0 (iPad; U; CPU OS 3_2_1 like Mac OS X; en-us)'],
                }),
                user_email: Schema.String.annotate({
                  description: 'Email address of the user who performed activity in the\naccount.',
                  jsonSchemaExamples: ['test@mycompany.com'],
                }),
                user_ip: Schema.String.annotate({
                  description: 'IP address of the user who performed activity in the\naccount.',
                  jsonSchemaExamples: ['192.158.1.38'],
                }),
              }),
            ).annotate({ description: 'Get user activity logs' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationInvitedUsers: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          users: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                email: Schema.String.annotate({
                  description: 'Email address of the user.',
                  jsonSchemaExamples: ['pendingInvitedUser@company.com'],
                }),
                feature_access: Schema.Struct({
                  conversations: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Conversations features accessiblity.',
                      jsonSchemaExamples: ['none'],
                    }),
                  ),
                  crm: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'CRM features accessiblity.',
                      jsonSchemaExamples: ['full'],
                    }),
                  ),
                  marketing: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Marketing features accessiblity.',
                      jsonSchemaExamples: ['custom'],
                    }),
                  ),
                }).annotate({ description: 'Feature accessiblity given to the user.' }),
                is_owner: Schema.String.annotate({
                  description: 'Flag for indicating is user owner of the organization.',
                  jsonSchemaExamples: [true],
                }),
                status: Schema.String.annotate({
                  description: 'Status of the invited user.',
                  jsonSchemaExamples: ['active'],
                }),
              }),
            ).annotate({ description: 'Get invited users list' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationUserInvitationRevokeEmail: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          credit_notes: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['TEST-123'] })).annotate({
              description: 'Credit note',
            }),
          ),
          status: Schema.String.annotate({
            description: 'Status of the API operation.',
            jsonSchemaExamples: ['OK'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationUserInvitationSend: t.procedure
    .input(Schema.toStandardSchemaV1(InviteuserSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoice_id: Schema.optionalKey(Schema.String.annotate({ description: 'Invoice id' })),
          status: Schema.String.annotate({
            description: 'Status of the API operation.',
            jsonSchemaExamples: ['OK'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationUserInvitationActionEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ action: Schema.Literals(['resend', 'cancel']), email: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          credit_notes: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['TEST-123'] })).annotate({
              description: 'Credit note',
            }),
          ),
          status: Schema.String.annotate({
            description: 'Status of the API operation.',
            jsonSchemaExamples: ['OK'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationUserUpdatePermissions: t.procedure
    .input(Schema.toStandardSchemaV1(InviteuserSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          credit_notes: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['TEST-123'] })).annotate({
              description: 'Credit note',
            }),
          ),
          invoice_id: Schema.optionalKey(Schema.String.annotate({ description: 'Invoice id' })),
          status: Schema.String.annotate({
            description: 'Status of the API operation.',
            jsonSchemaExamples: ['OK'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationUserEmailPermissions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String.annotate({
            description: 'Email address of the user.',
            jsonSchemaExamples: ['invitedUser@company.com'],
          }),
          privileges: Schema.Array(
            Schema.Struct({
              feature: Schema.String.annotate({ jsonSchemaExamples: ['Email campaign'] }),
              permissions: Schema.Array(
                Schema.String.annotate({ jsonSchemaExamples: ['Create / edit / delete'] }),
              ),
            }),
          ).annotate({ description: 'Granular feature permissions given to the user.' }),
          status: Schema.String.annotate({
            description: 'Status of the invited user.',
            jsonSchemaExamples: ['active'],
          }),
        }).annotate({ description: 'Check user permission' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
