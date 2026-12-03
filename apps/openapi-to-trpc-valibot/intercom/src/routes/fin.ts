import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        conversation_id: v.pipe(
          v.string(),
          v.description('The ID of the conversation that is calling Fin via this API.'),
          v.metadata({ examples: ['ext-123'] }),
        ),
        message: FinAgentMessageSchema,
        user: FinAgentUserSchema,
        attachments: v.optional(
          v.pipe(
            v.pipe(v.array(FinAgentAttachmentSchema), v.maxLength(10)),
            v.description(
              'An array of attachments to include with the message. Maximum of 10 attachments.',
            ),
          ),
        ),
        conversation_metadata: v.optional(FinAgentConversationMetadataSchema),
        environment: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The identifier of the environment to start the conversation in. Only Fin for Platforms workspaces use it; other workspaces ignore it. Use the same value as `messenger_environment` in your Messenger installation. Defaults to the workspace's default environment. On a Fin for Platforms workspace, an identifier that matches no environment returns a 422 error.",
            ),
            v.metadata({ examples: ['a1b2c3d4e5'] }),
          ),
        ),
        response_format: v.pipe(
          v.optional(v.picklist(['html', 'markdown']), 'html'),
          v.description(
            "The format of the `body` in Fin's replies. Defaults to `html`. Requesting `markdown` on a workspace where it is not enabled returns a 403 error.",
          ),
          v.metadata({ examples: ['html'] }),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          conversation_id: v.pipe(
            v.string(),
            v.description('The ID of the conversation.'),
            v.metadata({ examples: ['ext-123'] }),
          ),
          intercom_conversation_id: v.pipe(
            v.string(),
            v.description(
              'The internal Intercom conversation ID, useful for matching this Agent API session to the conversation in Intercom.',
            ),
            v.metadata({ examples: ['192837465'] }),
          ),
          user_id: v.pipe(
            v.string(),
            v.description('The ID of the user.'),
            v.metadata({ examples: ['user-456'] }),
          ),
          status: v.pipe(
            v.picklist([
              'thinking',
              'replying',
              'awaiting_user_reply',
              'escalated',
              'resolved',
              'complete',
            ]),
            v.description(
              "Fin's status when the request was accepted. Always `thinking`; later statuses arrive as events.\n",
            ),
            v.metadata({ examples: ['thinking'] }),
          ),
          created_at_ms: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The timestamp the response was created at, with millisecond precision.'),
            v.metadata({ examples: ['2025-01-24T10:00:00.123Z'] }),
          ),
          errors: FinAgentAttributeErrorsSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFinReply: t.procedure
    .input(
      v.object({
        conversation_id: v.pipe(
          v.string(),
          v.description('The ID of the conversation.'),
          v.metadata({ examples: ['123456'] }),
        ),
        message: FinAgentMessageSchema,
        user: FinAgentUserSchema,
        attachments: v.optional(
          v.pipe(
            v.pipe(v.array(FinAgentAttachmentSchema), v.maxLength(10)),
            v.description(
              'An array of attachments to include with the message. Maximum of 10 attachments.',
            ),
          ),
        ),
        response_format: v.pipe(
          v.optional(v.picklist(['html', 'markdown']), 'html'),
          v.description(
            "The format of the `body` in Fin's replies. Defaults to `html`. Requesting `markdown` on a workspace where it is not enabled returns a 403 error.",
          ),
          v.metadata({ examples: ['html'] }),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          conversation_id: v.pipe(
            v.string(),
            v.description('The ID of the conversation.'),
            v.metadata({ examples: ['ext-123'] }),
          ),
          intercom_conversation_id: v.pipe(
            v.string(),
            v.description(
              'The internal Intercom conversation ID, useful for matching this Agent API session to the conversation in Intercom.',
            ),
            v.metadata({ examples: ['192837465'] }),
          ),
          user_id: v.pipe(
            v.string(),
            v.description('The ID of the user.'),
            v.metadata({ examples: ['user-456'] }),
          ),
          status: v.pipe(
            v.picklist([
              'thinking',
              'replying',
              'awaiting_user_reply',
              'escalated',
              'resolved',
              'complete',
            ]),
            v.description(
              "Fin's status when the request was accepted. Always `thinking`; later statuses arrive as events.\n",
            ),
            v.metadata({ examples: ['thinking'] }),
          ),
          created_at_ms: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The timestamp the response was created at, with millisecond precision.'),
            v.metadata({ examples: ['2025-01-24T10:00:00.123Z'] }),
          ),
          errors: FinAgentAttributeErrorsSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFinCsat: t.procedure
    .input(
      v.object({
        conversation_id: v.pipe(
          v.string(),
          v.description(
            'Your external conversation ID — the same ID you started the conversation with, and the one echoed on the `csat_requested` event.',
          ),
          v.metadata({ examples: ['ext-123'] }),
        ),
        rating: v.pipe(
          v.picklist(['terrible', 'bad', 'ok', 'good', 'amazing']),
          v.description(
            "The rating the user selected — one of the `key` values from the `csat_requested` event's options.",
          ),
          v.metadata({ examples: ['amazing'] }),
        ),
        remark: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional free-text comment the user left alongside the rating. Can be added to an already-rated survey, but only once — the rating locks after a remark is recorded.',
            ),
            v.metadata({ examples: ['Fin solved my problem in seconds.'] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          conversation_id: v.pipe(
            v.string(),
            v.description('The external ID of the rated conversation.'),
            v.metadata({ examples: ['ext-123'] }),
          ),
          rating: v.pipe(
            v.picklist(['terrible', 'bad', 'ok', 'good', 'amazing']),
            v.description('The rating now recorded on the conversation.'),
            v.metadata({ examples: ['amazing'] }),
          ),
          status: v.pipe(
            v.literal('rated'),
            v.description('The result of the submission.'),
            v.metadata({ examples: ['rated'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFinCapabilities: t.procedure
    .input(
      v.object({
        user: v.intersect([
          FinAgentUserSchema,
          v.pipe(
            v.any(),
            v.description(
              'The user to list capabilities for. If no user exists for the id, one is created from the supplied details; if the user already exists, the supplied email and attributes update it.',
            ),
          ),
        ]),
      }),
    )
    .output(
      v.partial(
        v.object({
          version: v.pipe(
            v.string(),
            v.description('The API version the capabilities document was generated for.'),
            v.metadata({ examples: ['2.17'] }),
          ),
          capabilities: v.pipe(
            v.array(
              v.partial(
                v.object({
                  name: v.pipe(
                    v.string(),
                    v.description(
                      'The capability name. Procedures are named `run_procedure_<title_slug>_<id>`, with the slug cut to 80 characters, or `run_procedure_<id>` when the title gives no usable slug (for example a blank or non-Latin title); the static actions are named `reply`, `ask`, and `escalate`.',
                    ),
                    v.metadata({ examples: ['run_procedure_reset_password_12345'] }),
                  ),
                  description: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'A description of the capability. For a procedure, the text is wrapped in `<untrusted-content>` tags, and is null when the procedure has no description.',
                    ),
                    v.metadata({
                      examples: [
                        "Send a user reply into an existing Fin conversation and get Fin's next turn. Use this to continue any ongoing conversation — including one opened by a procedure run — whenever its status is `awaiting_user_reply`.",
                      ],
                    }),
                  ),
                  inputSchema: v.pipe(
                    v.any(),
                    v.description(
                      "A JSON Schema describing the request body to send to the capability's endpoint.",
                    ),
                  ),
                  endpoint: v.pipe(
                    v.string(),
                    v.description('The endpoint path to call to use this capability.'),
                    v.metadata({ examples: ['/fin/procedures/12345/run'] }),
                  ),
                  method: v.pipe(
                    v.string(),
                    v.description('The HTTP method to use.'),
                    v.metadata({ examples: ['POST'] }),
                  ),
                }),
              ),
            ),
            v.description('The list of capabilities available to this user, as tool definitions.'),
          ),
          errors: FinAgentAttributeErrorsSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFinAsk: t.procedure
    .input(
      v.object({
        conversation_id: v.pipe(
          v.string(),
          v.description(
            'Your external conversation ID. Fin creates a conversation for this ID. If a conversation already exists for it, use `/fin/reply` instead.',
          ),
          v.metadata({ examples: ['ext-123'] }),
        ),
        message: FinAgentMessageSchema,
        user: FinAgentUserSchema,
        conversation_metadata: v.optional(FinAgentConversationMetadataSchema),
        attachments: v.optional(
          v.pipe(
            v.pipe(v.array(FinAgentAttachmentSchema), v.maxLength(10)),
            v.description(
              'An array of attachments to include with the message. Maximum of 10 attachments.',
            ),
          ),
        ),
        environment: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The identifier of the environment to start the conversation in. Only Fin for Platforms workspaces use it; other workspaces ignore it. Use the same value as `messenger_environment` in your Messenger installation. Defaults to the workspace's default environment. On a Fin for Platforms workspace, an identifier that matches no environment returns a 422 error.",
            ),
            v.metadata({ examples: ['a1b2c3d4e5'] }),
          ),
        ),
        response_format: v.pipe(
          v.optional(v.picklist(['html', 'markdown']), 'html'),
          v.description(
            "The format of the `body` in Fin's replies. Defaults to `html`. Requesting `markdown` on a workspace where it is not enabled returns a 403 error.",
          ),
          v.metadata({ examples: ['html'] }),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          conversation_id: v.pipe(
            v.string(),
            v.description('The external ID of the conversation.'),
            v.metadata({ examples: ['ext-123'] }),
          ),
          intercom_conversation_id: v.pipe(
            v.string(),
            v.description(
              'The internal Intercom conversation ID, useful for matching this Agent API session to the conversation in Intercom.',
            ),
            v.metadata({ examples: ['192837465'] }),
          ),
          user_id: v.pipe(
            v.string(),
            v.description('The ID of the user.'),
            v.metadata({ examples: ['user-456'] }),
          ),
          status: v.pipe(
            v.picklist(['thinking', 'replying', 'resolved', 'complete']),
            v.description(
              "Fin's status when the request was accepted. Always `thinking`; later statuses arrive as events.\n",
            ),
            v.metadata({ examples: ['thinking'] }),
          ),
          created_at_ms: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The timestamp the response was created at, with millisecond precision.'),
            v.metadata({ examples: ['2025-01-24T10:00:00.123Z'] }),
          ),
          errors: FinAgentAttributeErrorsSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFinProceduresProcedureIdRun: t.procedure
    .input(
      v.object({
        procedure_id: v.string(),
        conversation_id: v.pipe(
          v.string(),
          v.description(
            'Your external conversation ID. Fin creates a conversation for this ID. If a conversation already exists for it, use `/fin/reply` instead.',
          ),
          v.metadata({ examples: ['ext-123'] }),
        ),
        user: FinAgentUserSchema,
        message: v.optional(
          v.pipe(
            v.object({
              body: v.pipe(
                v.string(),
                v.description('The body of the message.'),
                v.metadata({ examples: ['Starting your refund request.'] }),
              ),
              author: v.optional(
                v.pipe(
                  v.picklist(['user', 'agent', 'fin']),
                  v.description(
                    'Accepted but has no effect. The trigger message is always posted as an operator message.',
                  ),
                  v.metadata({ examples: ['agent'] }),
                ),
              ),
            }),
            v.description(
              'Optional message posted to the conversation before the procedure runs. Only `body` is required.',
            ),
          ),
        ),
        conversation_metadata: v.optional(
          v.pipe(
            v.partial(
              v.object({
                attributes: v.pipe(
                  v.any(),
                  v.description('A hash of conversation attributes. Limit to 20 attributes.\n'),
                  v.metadata({ examples: [{ order_id: '98765' }] }),
                ),
              }),
            ),
            v.description(
              'Metadata about the conversation. Only attributes are accepted (no history).',
            ),
          ),
        ),
        environment: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The identifier of the environment to start the conversation in. Only Fin for Platforms workspaces use it; other workspaces ignore it. Use the same value as `messenger_environment` in your Messenger installation. Defaults to the workspace's default environment. On a Fin for Platforms workspace, an identifier that matches no environment returns a 422 error.",
            ),
            v.metadata({ examples: ['a1b2c3d4e5'] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          conversation_id: v.pipe(
            v.string(),
            v.description('The ID of the conversation.'),
            v.metadata({ examples: ['ext-123'] }),
          ),
          intercom_conversation_id: v.pipe(
            v.string(),
            v.description(
              'The internal Intercom conversation ID, useful for matching this Agent API session to the conversation in Intercom.',
            ),
            v.metadata({ examples: ['192837465'] }),
          ),
          user_id: v.pipe(
            v.string(),
            v.description('The ID of the user.'),
            v.metadata({ examples: ['user-456'] }),
          ),
          procedure_id: v.pipe(
            v.string(),
            v.description('The ID of the procedure that was run.'),
            v.metadata({ examples: ['12345'] }),
          ),
          status: v.pipe(
            v.picklist([
              'thinking',
              'replying',
              'awaiting_user_reply',
              'escalated',
              'resolved',
              'complete',
            ]),
            v.description(
              "Fin's status when the request was accepted. Always `thinking`; later statuses arrive as events.\n",
            ),
            v.metadata({ examples: ['thinking'] }),
          ),
          created_at_ms: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The timestamp the response was created at, with millisecond precision.'),
            v.metadata({ examples: ['2025-01-24T10:00:00.123Z'] }),
          ),
          errors: FinAgentAttributeErrorsSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFinEscalate: t.procedure
    .input(v.union([v.any(), v.any()]))
    .output(
      v.partial(
        v.object({
          conversation_id: v.pipe(
            v.string(),
            v.description(
              'The external ID of the conversation. When you escalate an existing conversation by `conversation_id`, this echoes the ID you sent. When you escalate a `user`, Fin creates an agent conversation for the escalation and generates this ID for it.',
            ),
            v.metadata({ examples: ['ext-123'] }),
          ),
          intercom_conversation_id: v.pipe(
            v.string(),
            v.description(
              'The internal Intercom ID of the agent conversation created for the escalation. Returned only when escalating on behalf of a `user`. Fin closes this conversation once the handoff completes; the teammate works in a separate Helpdesk conversation.',
            ),
            v.metadata({ examples: ['987654321'] }),
          ),
          status: v.pipe(
            v.literal('escalated'),
            v.description('The resulting status of the conversation.'),
            v.metadata({ examples: ['escalated'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
