import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        conversation_id: z
          .string()
          .meta({
            description: 'The ID of the conversation that is calling Fin via this API.',
            examples: ['ext-123'],
          }),
        message: FinAgentMessageSchema,
        user: FinAgentUserSchema,
        attachments: z
          .array(FinAgentAttachmentSchema)
          .max(10)
          .meta({
            description:
              'An array of attachments to include with the message. Maximum of 10 attachments.',
          })
          .exactOptional(),
        conversation_metadata: FinAgentConversationMetadataSchema.exactOptional(),
        environment: z
          .string()
          .meta({
            description:
              "The identifier of the environment to start the conversation in. Only Fin for Platforms workspaces use it; other workspaces ignore it. Use the same value as `messenger_environment` in your Messenger installation. Defaults to the workspace's default environment. On a Fin for Platforms workspace, an identifier that matches no environment returns a 422 error.",
            examples: ['a1b2c3d4e5'],
          })
          .exactOptional(),
        response_format: z
          .enum(['html', 'markdown'])
          .default('html')
          .meta({
            description:
              "The format of the `body` in Fin's replies. Defaults to `html`. Requesting `markdown` on a workspace where it is not enabled returns a 403 error.",
            examples: ['html'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        conversation_id: z
          .string()
          .meta({ description: 'The ID of the conversation.', examples: ['ext-123'] })
          .exactOptional(),
        intercom_conversation_id: z
          .string()
          .meta({
            description:
              'The internal Intercom conversation ID, useful for matching this Agent API session to the conversation in Intercom.',
            examples: ['192837465'],
          })
          .exactOptional(),
        user_id: z
          .string()
          .meta({ description: 'The ID of the user.', examples: ['user-456'] })
          .exactOptional(),
        status: z
          .enum([
            'thinking',
            'replying',
            'awaiting_user_reply',
            'escalated',
            'resolved',
            'complete',
          ])
          .meta({
            description:
              "Fin's status when the request was accepted. Always `thinking`; later statuses arrive as events.\n",
            examples: ['thinking'],
          })
          .exactOptional(),
        created_at_ms: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The timestamp the response was created at, with millisecond precision.',
            examples: ['2025-01-24T10:00:00.123Z'],
          })
          .exactOptional(),
        errors: FinAgentAttributeErrorsSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFinReply: t.procedure
    .input(
      z.object({
        conversation_id: z
          .string()
          .meta({ description: 'The ID of the conversation.', examples: ['123456'] }),
        message: FinAgentMessageSchema,
        user: FinAgentUserSchema,
        attachments: z
          .array(FinAgentAttachmentSchema)
          .max(10)
          .meta({
            description:
              'An array of attachments to include with the message. Maximum of 10 attachments.',
          })
          .exactOptional(),
        response_format: z
          .enum(['html', 'markdown'])
          .default('html')
          .meta({
            description:
              "The format of the `body` in Fin's replies. Defaults to `html`. Requesting `markdown` on a workspace where it is not enabled returns a 403 error.",
            examples: ['html'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        conversation_id: z
          .string()
          .meta({ description: 'The ID of the conversation.', examples: ['ext-123'] })
          .exactOptional(),
        intercom_conversation_id: z
          .string()
          .meta({
            description:
              'The internal Intercom conversation ID, useful for matching this Agent API session to the conversation in Intercom.',
            examples: ['192837465'],
          })
          .exactOptional(),
        user_id: z
          .string()
          .meta({ description: 'The ID of the user.', examples: ['user-456'] })
          .exactOptional(),
        status: z
          .enum([
            'thinking',
            'replying',
            'awaiting_user_reply',
            'escalated',
            'resolved',
            'complete',
          ])
          .meta({
            description:
              "Fin's status when the request was accepted. Always `thinking`; later statuses arrive as events.\n",
            examples: ['thinking'],
          })
          .exactOptional(),
        created_at_ms: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The timestamp the response was created at, with millisecond precision.',
            examples: ['2025-01-24T10:00:00.123Z'],
          })
          .exactOptional(),
        errors: FinAgentAttributeErrorsSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFinCsat: t.procedure
    .input(
      z.object({
        conversation_id: z
          .string()
          .meta({
            description:
              'Your external conversation ID — the same ID you started the conversation with, and the one echoed on the `csat_requested` event.',
            examples: ['ext-123'],
          }),
        rating: z
          .enum(['terrible', 'bad', 'ok', 'good', 'amazing'])
          .meta({
            description:
              "The rating the user selected — one of the `key` values from the `csat_requested` event's options.",
            examples: ['amazing'],
          }),
        remark: z
          .string()
          .meta({
            description:
              'Optional free-text comment the user left alongside the rating. Can be added to an already-rated survey, but only once — the rating locks after a remark is recorded.',
            examples: ['Fin solved my problem in seconds.'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        conversation_id: z
          .string()
          .meta({
            description: 'The external ID of the rated conversation.',
            examples: ['ext-123'],
          })
          .exactOptional(),
        rating: z
          .enum(['terrible', 'bad', 'ok', 'good', 'amazing'])
          .meta({
            description: 'The rating now recorded on the conversation.',
            examples: ['amazing'],
          })
          .exactOptional(),
        status: z
          .literal('rated')
          .meta({ description: 'The result of the submission.', examples: ['rated'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFinCapabilities: t.procedure
    .input(
      z.object({
        user: z.intersection(
          FinAgentUserSchema,
          z
            .any()
            .meta({
              description:
                'The user to list capabilities for. If no user exists for the id, one is created from the supplied details; if the user already exists, the supplied email and attributes update it.',
            }),
        ),
      }),
    )
    .output(
      z.object({
        version: z
          .string()
          .meta({
            description: 'The API version the capabilities document was generated for.',
            examples: ['2.17'],
          })
          .exactOptional(),
        capabilities: z
          .array(
            z.object({
              name: z
                .string()
                .meta({
                  description:
                    'The capability name. Procedures are named `run_procedure_<title_slug>_<id>`, with the slug cut to 80 characters, or `run_procedure_<id>` when the title gives no usable slug (for example a blank or non-Latin title); the static actions are named `reply`, `ask`, and `escalate`.',
                  examples: ['run_procedure_reset_password_12345'],
                })
                .exactOptional(),
              description: z
                .string()
                .nullable()
                .meta({
                  description:
                    'A description of the capability. For a procedure, the text is wrapped in `<untrusted-content>` tags, and is null when the procedure has no description.',
                  examples: [
                    "Send a user reply into an existing Fin conversation and get Fin's next turn. Use this to continue any ongoing conversation — including one opened by a procedure run — whenever its status is `awaiting_user_reply`.",
                  ],
                })
                .exactOptional(),
              inputSchema: z
                .any()
                .meta({
                  description:
                    "A JSON Schema describing the request body to send to the capability's endpoint.",
                })
                .exactOptional(),
              endpoint: z
                .string()
                .meta({
                  description: 'The endpoint path to call to use this capability.',
                  examples: ['/fin/procedures/12345/run'],
                })
                .exactOptional(),
              method: z
                .string()
                .meta({ description: 'The HTTP method to use.', examples: ['POST'] })
                .exactOptional(),
            }),
          )
          .meta({
            description: 'The list of capabilities available to this user, as tool definitions.',
          })
          .exactOptional(),
        errors: FinAgentAttributeErrorsSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFinAsk: t.procedure
    .input(
      z.object({
        conversation_id: z
          .string()
          .meta({
            description:
              'Your external conversation ID. Fin creates a conversation for this ID. If a conversation already exists for it, use `/fin/reply` instead.',
            examples: ['ext-123'],
          }),
        message: FinAgentMessageSchema,
        user: FinAgentUserSchema,
        conversation_metadata: FinAgentConversationMetadataSchema.exactOptional(),
        attachments: z
          .array(FinAgentAttachmentSchema)
          .max(10)
          .meta({
            description:
              'An array of attachments to include with the message. Maximum of 10 attachments.',
          })
          .exactOptional(),
        environment: z
          .string()
          .meta({
            description:
              "The identifier of the environment to start the conversation in. Only Fin for Platforms workspaces use it; other workspaces ignore it. Use the same value as `messenger_environment` in your Messenger installation. Defaults to the workspace's default environment. On a Fin for Platforms workspace, an identifier that matches no environment returns a 422 error.",
            examples: ['a1b2c3d4e5'],
          })
          .exactOptional(),
        response_format: z
          .enum(['html', 'markdown'])
          .default('html')
          .meta({
            description:
              "The format of the `body` in Fin's replies. Defaults to `html`. Requesting `markdown` on a workspace where it is not enabled returns a 403 error.",
            examples: ['html'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        conversation_id: z
          .string()
          .meta({ description: 'The external ID of the conversation.', examples: ['ext-123'] })
          .exactOptional(),
        intercom_conversation_id: z
          .string()
          .meta({
            description:
              'The internal Intercom conversation ID, useful for matching this Agent API session to the conversation in Intercom.',
            examples: ['192837465'],
          })
          .exactOptional(),
        user_id: z
          .string()
          .meta({ description: 'The ID of the user.', examples: ['user-456'] })
          .exactOptional(),
        status: z
          .enum(['thinking', 'replying', 'resolved', 'complete'])
          .meta({
            description:
              "Fin's status when the request was accepted. Always `thinking`; later statuses arrive as events.\n",
            examples: ['thinking'],
          })
          .exactOptional(),
        created_at_ms: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The timestamp the response was created at, with millisecond precision.',
            examples: ['2025-01-24T10:00:00.123Z'],
          })
          .exactOptional(),
        errors: FinAgentAttributeErrorsSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFinProceduresProcedureIdRun: t.procedure
    .input(
      z.object({
        procedure_id: z.string(),
        conversation_id: z
          .string()
          .meta({
            description:
              'Your external conversation ID. Fin creates a conversation for this ID. If a conversation already exists for it, use `/fin/reply` instead.',
            examples: ['ext-123'],
          }),
        user: FinAgentUserSchema,
        message: z
          .object({
            body: z
              .string()
              .meta({
                description: 'The body of the message.',
                examples: ['Starting your refund request.'],
              }),
            author: z
              .enum(['user', 'agent', 'fin'])
              .meta({
                description:
                  'Accepted but has no effect. The trigger message is always posted as an operator message.',
                examples: ['agent'],
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Optional message posted to the conversation before the procedure runs. Only `body` is required.',
          })
          .exactOptional(),
        conversation_metadata: z
          .object({
            attributes: z
              .any()
              .meta({
                description: 'A hash of conversation attributes. Limit to 20 attributes.\n',
                examples: [{ order_id: '98765' }],
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Metadata about the conversation. Only attributes are accepted (no history).',
          })
          .exactOptional(),
        environment: z
          .string()
          .meta({
            description:
              "The identifier of the environment to start the conversation in. Only Fin for Platforms workspaces use it; other workspaces ignore it. Use the same value as `messenger_environment` in your Messenger installation. Defaults to the workspace's default environment. On a Fin for Platforms workspace, an identifier that matches no environment returns a 422 error.",
            examples: ['a1b2c3d4e5'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        conversation_id: z
          .string()
          .meta({ description: 'The ID of the conversation.', examples: ['ext-123'] })
          .exactOptional(),
        intercom_conversation_id: z
          .string()
          .meta({
            description:
              'The internal Intercom conversation ID, useful for matching this Agent API session to the conversation in Intercom.',
            examples: ['192837465'],
          })
          .exactOptional(),
        user_id: z
          .string()
          .meta({ description: 'The ID of the user.', examples: ['user-456'] })
          .exactOptional(),
        procedure_id: z
          .string()
          .meta({ description: 'The ID of the procedure that was run.', examples: ['12345'] })
          .exactOptional(),
        status: z
          .enum([
            'thinking',
            'replying',
            'awaiting_user_reply',
            'escalated',
            'resolved',
            'complete',
          ])
          .meta({
            description:
              "Fin's status when the request was accepted. Always `thinking`; later statuses arrive as events.\n",
            examples: ['thinking'],
          })
          .exactOptional(),
        created_at_ms: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The timestamp the response was created at, with millisecond precision.',
            examples: ['2025-01-24T10:00:00.123Z'],
          })
          .exactOptional(),
        errors: FinAgentAttributeErrorsSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFinEscalate: t.procedure
    .input(z.xor([z.any(), z.any()]))
    .output(
      z.object({
        conversation_id: z
          .string()
          .meta({
            description:
              'The external ID of the conversation. When you escalate an existing conversation by `conversation_id`, this echoes the ID you sent. When you escalate a `user`, Fin creates an agent conversation for the escalation and generates this ID for it.',
            examples: ['ext-123'],
          })
          .exactOptional(),
        intercom_conversation_id: z
          .string()
          .meta({
            description:
              'The internal Intercom ID of the agent conversation created for the escalation. Returned only when escalating on behalf of a `user`. Fin closes this conversation once the handoff completes; the teammate works in a separate Helpdesk conversation.',
            examples: ['987654321'],
          })
          .exactOptional(),
        status: z
          .literal('escalated')
          .meta({
            description: 'The resulting status of the conversation.',
            examples: ['escalated'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
