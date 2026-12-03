import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  FinAgentAttachmentSchema,
  FinAgentAttributeErrorsSchema,
  FinAgentConversationMetadataSchema,
  FinAgentMessageSchema,
  FinAgentUserSchema,
} from '../components'

const t = initTRPC.create()

export const finRouter = t.router({
  postFinStart: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String.annotate({
            description: 'The ID of the conversation that is calling Fin via this API.',
            jsonSchemaExamples: ['ext-123'],
          }),
          message: FinAgentMessageSchema,
          user: FinAgentUserSchema,
          attachments: Schema.optionalKey(
            Schema.Array(FinAgentAttachmentSchema)
              .check(Schema.isMaxLength(10))
              .annotate({
                description:
                  'An array of attachments to include with the message. Maximum of 10 attachments.',
              }),
          ),
          conversation_metadata: Schema.optionalKey(FinAgentConversationMetadataSchema),
          environment: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The identifier of the environment to start the conversation in. Only Fin for Platforms workspaces use it; other workspaces ignore it. Use the same value as `messenger_environment` in your Messenger installation. Defaults to the workspace's default environment. On a Fin for Platforms workspace, an identifier that matches no environment returns a 422 error.",
              jsonSchemaExamples: ['a1b2c3d4e5'],
            }),
          ),
          response_format: Schema.Literals(['html', 'markdown'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('html')))
            .annotate({
              description:
                "The format of the `body` in Fin's replies. Defaults to `html`. Requesting `markdown` on a workspace where it is not enabled returns a 403 error.",
              jsonSchemaExamples: ['html'],
            }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the conversation.',
              jsonSchemaExamples: ['ext-123'],
            }),
          ),
          intercom_conversation_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The internal Intercom conversation ID, useful for matching this Agent API session to the conversation in Intercom.',
              jsonSchemaExamples: ['192837465'],
            }),
          ),
          user_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the user.',
              jsonSchemaExamples: ['user-456'],
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
              'thinking',
              'replying',
              'awaiting_user_reply',
              'escalated',
              'resolved',
              'complete',
            ]).annotate({
              description:
                "Fin's status when the request was accepted. Always `thinking`; later statuses arrive as events.\n",
              jsonSchemaExamples: ['thinking'],
            }),
          ),
          created_at_ms: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The timestamp the response was created at, with millisecond precision.',
              jsonSchemaExamples: ['2025-01-24T10:00:00.123Z'],
            }),
          ),
          errors: Schema.optionalKey(FinAgentAttributeErrorsSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFinReply: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String.annotate({
            description: 'The ID of the conversation.',
            jsonSchemaExamples: ['123456'],
          }),
          message: FinAgentMessageSchema,
          user: FinAgentUserSchema,
          attachments: Schema.optionalKey(
            Schema.Array(FinAgentAttachmentSchema)
              .check(Schema.isMaxLength(10))
              .annotate({
                description:
                  'An array of attachments to include with the message. Maximum of 10 attachments.',
              }),
          ),
          response_format: Schema.Literals(['html', 'markdown'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('html')))
            .annotate({
              description:
                "The format of the `body` in Fin's replies. Defaults to `html`. Requesting `markdown` on a workspace where it is not enabled returns a 403 error.",
              jsonSchemaExamples: ['html'],
            }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the conversation.',
              jsonSchemaExamples: ['ext-123'],
            }),
          ),
          intercom_conversation_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The internal Intercom conversation ID, useful for matching this Agent API session to the conversation in Intercom.',
              jsonSchemaExamples: ['192837465'],
            }),
          ),
          user_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the user.',
              jsonSchemaExamples: ['user-456'],
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
              'thinking',
              'replying',
              'awaiting_user_reply',
              'escalated',
              'resolved',
              'complete',
            ]).annotate({
              description:
                "Fin's status when the request was accepted. Always `thinking`; later statuses arrive as events.\n",
              jsonSchemaExamples: ['thinking'],
            }),
          ),
          created_at_ms: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The timestamp the response was created at, with millisecond precision.',
              jsonSchemaExamples: ['2025-01-24T10:00:00.123Z'],
            }),
          ),
          errors: Schema.optionalKey(FinAgentAttributeErrorsSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFinCsat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String.annotate({
            description:
              'Your external conversation ID — the same ID you started the conversation with, and the one echoed on the `csat_requested` event.',
            jsonSchemaExamples: ['ext-123'],
          }),
          rating: Schema.Literals(['terrible', 'bad', 'ok', 'good', 'amazing']).annotate({
            description:
              "The rating the user selected — one of the `key` values from the `csat_requested` event's options.",
            jsonSchemaExamples: ['amazing'],
          }),
          remark: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional free-text comment the user left alongside the rating. Can be added to an already-rated survey, but only once — the rating locks after a remark is recorded.',
              jsonSchemaExamples: ['Fin solved my problem in seconds.'],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The external ID of the rated conversation.',
              jsonSchemaExamples: ['ext-123'],
            }),
          ),
          rating: Schema.optionalKey(
            Schema.Literals(['terrible', 'bad', 'ok', 'good', 'amazing']).annotate({
              description: 'The rating now recorded on the conversation.',
              jsonSchemaExamples: ['amazing'],
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literal('rated').annotate({
              description: 'The result of the submission.',
              jsonSchemaExamples: ['rated'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFinCapabilities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user: (() => {
            const M0 = FinAgentUserSchema
            const M1 = Schema.Unknown.annotate({
              description:
                'The user to list capabilities for. If no user exists for the id, one is created from the supplied details; if the user already exists, the supplied email and attributes update it.',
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
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The API version the capabilities document was generated for.',
              jsonSchemaExamples: ['2.17'],
            }),
          ),
          capabilities: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The capability name. Procedures are named `run_procedure_<title_slug>_<id>`, with the slug cut to 80 characters, or `run_procedure_<id>` when the title gives no usable slug (for example a blank or non-Latin title); the static actions are named `reply`, `ask`, and `escalate`.',
                    jsonSchemaExamples: ['run_procedure_reset_password_12345'],
                  }),
                ),
                description: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'A description of the capability. For a procedure, the text is wrapped in `<untrusted-content>` tags, and is null when the procedure has no description.',
                    jsonSchemaExamples: [
                      "Send a user reply into an existing Fin conversation and get Fin's next turn. Use this to continue any ongoing conversation — including one opened by a procedure run — whenever its status is `awaiting_user_reply`.",
                    ],
                  }),
                ),
                inputSchema: Schema.optionalKey(
                  Schema.Unknown.annotate({
                    description:
                      "A JSON Schema describing the request body to send to the capability's endpoint.",
                  }),
                ),
                endpoint: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The endpoint path to call to use this capability.',
                    jsonSchemaExamples: ['/fin/procedures/12345/run'],
                  }),
                ),
                method: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The HTTP method to use.',
                    jsonSchemaExamples: ['POST'],
                  }),
                ),
              }),
            ).annotate({
              description: 'The list of capabilities available to this user, as tool definitions.',
            }),
          ),
          errors: Schema.optionalKey(FinAgentAttributeErrorsSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFinAsk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String.annotate({
            description:
              'Your external conversation ID. Fin creates a conversation for this ID. If a conversation already exists for it, use `/fin/reply` instead.',
            jsonSchemaExamples: ['ext-123'],
          }),
          message: FinAgentMessageSchema,
          user: FinAgentUserSchema,
          conversation_metadata: Schema.optionalKey(FinAgentConversationMetadataSchema),
          attachments: Schema.optionalKey(
            Schema.Array(FinAgentAttachmentSchema)
              .check(Schema.isMaxLength(10))
              .annotate({
                description:
                  'An array of attachments to include with the message. Maximum of 10 attachments.',
              }),
          ),
          environment: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The identifier of the environment to start the conversation in. Only Fin for Platforms workspaces use it; other workspaces ignore it. Use the same value as `messenger_environment` in your Messenger installation. Defaults to the workspace's default environment. On a Fin for Platforms workspace, an identifier that matches no environment returns a 422 error.",
              jsonSchemaExamples: ['a1b2c3d4e5'],
            }),
          ),
          response_format: Schema.Literals(['html', 'markdown'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('html')))
            .annotate({
              description:
                "The format of the `body` in Fin's replies. Defaults to `html`. Requesting `markdown` on a workspace where it is not enabled returns a 403 error.",
              jsonSchemaExamples: ['html'],
            }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The external ID of the conversation.',
              jsonSchemaExamples: ['ext-123'],
            }),
          ),
          intercom_conversation_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The internal Intercom conversation ID, useful for matching this Agent API session to the conversation in Intercom.',
              jsonSchemaExamples: ['192837465'],
            }),
          ),
          user_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the user.',
              jsonSchemaExamples: ['user-456'],
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['thinking', 'replying', 'resolved', 'complete']).annotate({
              description:
                "Fin's status when the request was accepted. Always `thinking`; later statuses arrive as events.\n",
              jsonSchemaExamples: ['thinking'],
            }),
          ),
          created_at_ms: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The timestamp the response was created at, with millisecond precision.',
              jsonSchemaExamples: ['2025-01-24T10:00:00.123Z'],
            }),
          ),
          errors: Schema.optionalKey(FinAgentAttributeErrorsSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFinProceduresProcedureIdRun: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          procedure_id: Schema.String,
          conversation_id: Schema.String.annotate({
            description:
              'Your external conversation ID. Fin creates a conversation for this ID. If a conversation already exists for it, use `/fin/reply` instead.',
            jsonSchemaExamples: ['ext-123'],
          }),
          user: FinAgentUserSchema,
          message: Schema.optionalKey(
            Schema.Struct({
              body: Schema.String.annotate({
                description: 'The body of the message.',
                jsonSchemaExamples: ['Starting your refund request.'],
              }),
              author: Schema.optionalKey(
                Schema.Literals(['user', 'agent', 'fin']).annotate({
                  description:
                    'Accepted but has no effect. The trigger message is always posted as an operator message.',
                  jsonSchemaExamples: ['agent'],
                }),
              ),
            }).annotate({
              description:
                'Optional message posted to the conversation before the procedure runs. Only `body` is required.',
            }),
          ),
          conversation_metadata: Schema.optionalKey(
            Schema.Struct({
              attributes: Schema.optionalKey(
                Schema.Unknown.annotate({
                  description: 'A hash of conversation attributes. Limit to 20 attributes.\n',
                  jsonSchemaExamples: [{ order_id: '98765' }],
                }),
              ),
            }).annotate({
              description:
                'Metadata about the conversation. Only attributes are accepted (no history).',
            }),
          ),
          environment: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The identifier of the environment to start the conversation in. Only Fin for Platforms workspaces use it; other workspaces ignore it. Use the same value as `messenger_environment` in your Messenger installation. Defaults to the workspace's default environment. On a Fin for Platforms workspace, an identifier that matches no environment returns a 422 error.",
              jsonSchemaExamples: ['a1b2c3d4e5'],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the conversation.',
              jsonSchemaExamples: ['ext-123'],
            }),
          ),
          intercom_conversation_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The internal Intercom conversation ID, useful for matching this Agent API session to the conversation in Intercom.',
              jsonSchemaExamples: ['192837465'],
            }),
          ),
          user_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the user.',
              jsonSchemaExamples: ['user-456'],
            }),
          ),
          procedure_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the procedure that was run.',
              jsonSchemaExamples: ['12345'],
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
              'thinking',
              'replying',
              'awaiting_user_reply',
              'escalated',
              'resolved',
              'complete',
            ]).annotate({
              description:
                "Fin's status when the request was accepted. Always `thinking`; later statuses arrive as events.\n",
              jsonSchemaExamples: ['thinking'],
            }),
          ),
          created_at_ms: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The timestamp the response was created at, with millisecond precision.',
              jsonSchemaExamples: ['2025-01-24T10:00:00.123Z'],
            }),
          ),
          errors: Schema.optionalKey(FinAgentAttributeErrorsSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFinEscalate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Union([Schema.Unknown, Schema.Unknown])))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The external ID of the conversation. When you escalate an existing conversation by `conversation_id`, this echoes the ID you sent. When you escalate a `user`, Fin creates an agent conversation for the escalation and generates this ID for it.',
              jsonSchemaExamples: ['ext-123'],
            }),
          ),
          intercom_conversation_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The internal Intercom ID of the agent conversation created for the escalation. Returned only when escalating on behalf of a `user`. Fin closes this conversation once the handoff completes; the teammate works in a separate Helpdesk conversation.',
              jsonSchemaExamples: ['987654321'],
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literal('escalated').annotate({
              description: 'The resulting status of the conversation.',
              jsonSchemaExamples: ['escalated'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
