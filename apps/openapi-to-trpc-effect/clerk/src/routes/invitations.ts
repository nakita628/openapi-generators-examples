import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import { DeletedObjectSchema, InvitationSchema } from '../components'

const t = initTRPC.create()

export const invitationsRouter = t.router({
  getInvitations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Literals(['pending', 'accepted', 'revoked', 'expired']),
          ),
          query: Schema.optionalKey(Schema.String),
          email_address: Schema.optionalKey(Schema.Array(Schema.String)),
          order_by: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('-created_at'))),
          paginated: Schema.optionalKey(Schema.Boolean),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(InvitationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvitations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            email_address: Schema.String.annotate({
              description: 'The email address the invitation will be sent to',
            }),
            public_metadata: Schema.optionalKey(
              Schema.Unknown.annotate({
                description:
                  "Metadata that will be attached to the newly created invitation.\nThe value of this property should be a well-formed JSON object.\nOnce the user accepts the invitation and signs up, these metadata will end up in the user's public metadata.",
              }),
            ),
            redirect_url: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "Optional URL which specifies where to redirect the user once they click the invitation link.\nThis is only required if you have implemented a [custom flow](https://clerk.com/docs/authentication/invitations#custom-flow) and you're not using Clerk Hosted Pages or Clerk Components.",
              }),
            ),
            notify: Schema.NullOr(Schema.Boolean)
              .pipe(Schema.withDecodingDefault(Effect.succeed(true)))
              .annotate({
                description:
                  'Optional flag which denotes whether an email invitation should be sent to the given email address.\nDefaults to `true`.',
              }),
            ignore_existing: Schema.NullOr(Schema.Boolean)
              .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
              .annotate({
                description:
                  "Whether an invitation should be created if there is already an existing invitation for this email address, or it's claimed by another user.",
              }),
            expires_in_days: Schema.optionalKey(
              Schema.NullOr(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(1),
                  Schema.isLessThanOrEqualTo(365),
                ),
              ).annotate({
                description:
                  'The number of days the invitation will be valid for. By default, the invitation expires after 30 days.',
              }),
            ),
            template_slug: Schema.optionalKey(
              Schema.Literals(['invitation', 'waitlist_invitation']).annotate({
                description: 'The slug of the email template to use for the invitation email.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'email_address',
                'public_metadata',
                'redirect_url',
                'notify',
                'ignore_existing',
                'expires_in_days',
                'template_slug',
              ].includes(key),
            ),
          ),
        ),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvitationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvitationsBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              email_address: Schema.String.annotate({
                description: 'The email address the invitation will be sent to',
              }),
              public_metadata: Schema.optionalKey(
                Schema.NullOr(Schema.Unknown).annotate({
                  description:
                    "Metadata that will be attached to the newly created invitation.\nThe value of this property should be a well-formed JSON object.\nOnce the user accepts the invitation and signs up, these metadata will end up in the user's public metadata.",
                }),
              ),
              redirect_url: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'The URL where the user is redirected upon visiting the invitation link, where they can accept the invitation. Required if you have implemented a [custom flow for handling application invitations](/docs/custom-flows/invitations).',
                }),
              ),
              notify: Schema.NullOr(Schema.Boolean)
                .pipe(Schema.withDecodingDefault(Effect.succeed(true)))
                .annotate({
                  description:
                    'Optional flag which denotes whether an email invitation should be sent to the given email address.\nDefaults to true.',
                }),
              ignore_existing: Schema.NullOr(Schema.Boolean)
                .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
                .annotate({
                  description:
                    "Whether an invitation should be created if there is already an existing invitation for this email\naddress, or it's claimed by another user.",
                }),
              expires_in_days: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(1),
                    Schema.isLessThanOrEqualTo(365),
                  ),
                ).annotate({
                  description:
                    'The number of days the invitation will be valid for. By default, the invitation expires after 30 days.',
                }),
              ),
              template_slug: Schema.Literals(['invitation', 'waitlist_invitation'])
                .pipe(Schema.withDecodingDefault(Effect.succeed('invitation')))
                .annotate({
                  description: 'The slug of the email template to use for the invitation email.',
                }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'email_address',
                  'public_metadata',
                  'redirect_url',
                  'notify',
                  'ignore_existing',
                  'expires_in_days',
                  'template_slug',
                ].includes(key),
              ),
            ),
          ),
        ).check(Schema.isMinLength(1), Schema.isMaxLength(10)),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(InvitationSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInvitationsInvitationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ invitation_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeletedObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvitationsInvitationIdRevoke: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ invitation_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = InvitationSchema
          const M1 = Schema.Struct({
            revoked: Schema.optionalKey(
              Schema.Literal(true).annotate({ jsonSchemaExamples: [true] }),
            ),
            status: Schema.optionalKey(
              Schema.Literal('revoked').annotate({ jsonSchemaExamples: ['revoked'] }),
            ),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
