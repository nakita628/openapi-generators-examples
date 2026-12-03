import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  FinAgentAttachmentSchema,
  FinAgentAttributeErrorsSchema,
  FinAgentConversationMetadataSchema,
  FinAgentMessageSchema,
  FinAgentUserSchema,
} from '../components'

export const postFinStart = os
  .route({
    method: 'POST',
    path: '/fin/start',
    tags: ['Fin Agent'],
    summary: 'Start a conversation with Fin',
    description:
      'Initialize Fin by passing it the user\'s message along with conversation history and user details.\n\nThese additional pieces of context will be used by Fin to provide a better and more contextual answer to the user.\n\n{% admonition type="warning" %}\nTo request access to the Fin Agent API, go to **Settings > Integrations > Fin Agent API** in your workspace and tell us about your use case. Once access is granted, **Fin Agent API** appears under **Fin AI Agent > Deploy**.\n{% /admonition %}\n\nOnce Fin is initialized, it progresses through a series of statuses such as *thinking*, *replying*, *awaiting_user_reply*, or *resolved* before ending with a status of *complete*.\n\nDuring this workflow, the client should allow Fin to continue uninterrupted until a final *complete* status is returned via webhook, at which point control of the conversation passes back to the client.\n',
    successDescription: 'Fin conversation started successfully',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFinReply = os
  .route({
    method: 'POST',
    path: '/fin/reply',
    tags: ['Fin Agent'],
    summary: 'Reply to Fin',
    description:
      'Once Fin has returned a response to a user\'s message, its status will be `awaiting_user_reply`.\n\nIf a user replies, use this endpoint to send this response to Fin.\n\n{% admonition type="warning" %}\nTo request access to the Fin Agent API, go to **Settings > Integrations > Fin Agent API** in your workspace and tell us about your use case. Once access is granted, **Fin Agent API** appears under **Fin AI Agent > Deploy**.\n{% /admonition %}\n',
    successDescription: 'Reply sent successfully',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFinCsat = os
  .route({
    method: 'POST',
    path: '/fin/csat',
    tags: ['Fin Agent'],
    summary: 'Submit a CSAT rating',
    description:
      'Record a customer\'s satisfaction rating for a conversation, with an optional free-text\nremark.\n\nFin decides *when* to ask for a rating — this reuses the CSAT settings on your Fin\nworkflow, not this API. When Fin asks, it fires a `csat_requested` event over webhooks\ncarrying the rating options to show the user. Present those options, then submit the\nuser\'s choice here.\n\nSubmitting the same rating again, with no new remark, is a no-op and stays successful,\nso an at-least-once client can safely retry. Submitting a *different* rating updates the\nstored rating while the update window is still open, and a first remark can be added to\nan already-rated survey. Once a remark has been recorded the rating is locked and can no\nlonger be changed.\n\n{% admonition type="warning" %}\nTo request access to the Fin Agent API, go to **Settings > Integrations > Fin Agent API** in your workspace and tell us about your use case. Once access is granted, **Fin Agent API** appears under **Fin AI Agent > Deploy**.\n{% /admonition %}\n',
    successDescription: 'Rating recorded successfully',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFinCapabilities = os
  .route({
    method: 'POST',
    path: '/fin/capabilities',
    tags: ['Fin Agent'],
    summary: "Discover Fin's capabilities",
    description:
      'Return a machine-readable, per-user list of what Fin can do for a given end user, so an\norchestrating agent can decide which endpoint to call.\n\nThe response is audience-matched to the supplied user: each live, API-triggerable\nprocedure is checked against that user before being included, alongside the static\n`reply`, `ask`, and `escalate` actions.\n\n{% admonition type="warning" %}\nTo request access to the Fin Agent API, go to **Settings > Integrations > Fin Agent API** in your workspace and tell us about your use case. Once access is granted, **Fin Agent API** appears under **Fin AI Agent > Deploy**.\n{% /admonition %}\n',
    successDescription: 'Capabilities returned successfully',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFinAsk = os
  .route({
    method: 'POST',
    path: '/fin/ask',
    tags: ['Fin Agent'],
    summary: 'Ask Fin',
    description:
      'Ask Fin a single, self-contained question and receive one informational answer.\n\nUnlike a conversation, `/fin/ask` is non-conversational: Fin will not ask follow-up\nquestions, will not run procedures, and will not decide to hand over to a human itself.\nEscalation rules can still match, and the conversation can still be routed to a team or\nfinish without resolution. You can also escalate one yourself with `POST /fin/escalate`;\nthe ask conversation is already closed after its one-shot answer, and escalation leaves\nit closed while routing the handoff separately.\n\nFin\'s answer is delivered asynchronously via the `fin_replied` event. The conversation\nends with a `complete` status — there is no `awaiting_user_reply` cycle.\n\n{% admonition type="warning" %}\nTo request access to the Fin Agent API, go to **Settings > Integrations > Fin Agent API** in your workspace and tell us about your use case. Once access is granted, **Fin Agent API** appears under **Fin AI Agent > Deploy**.\n{% /admonition %}\n',
    successDescription: 'Question accepted successfully',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFinProceduresProcedureIdRun = os
  .route({
    method: 'POST',
    path: '/fin/procedures/{procedure_id}/run',
    tags: ['Fin Agent'],
    summary: 'Run a Fin procedure',
    description:
      'Deterministically run a specific procedure on a new conversation. Calling this endpoint\nguarantees that the named procedure runs — there is no non-deterministic routing.\n\nFin\'s progress is delivered asynchronously via events. If the\nprocedure pauses for user input, the conversation status becomes `awaiting_user_reply` —\nsend the user\'s response with [`/fin/reply`](/docs/references/rest-api/api.intercom.io/fin-agent/replytofin).\n\n{% admonition type="warning" %}\nTo request access to the Fin Agent API, go to **Settings > Integrations > Fin Agent API** in your workspace and tell us about your use case. Once access is granted, **Fin Agent API** appears under **Fin AI Agent > Deploy**.\n{% /admonition %}\n',
    successDescription: 'Procedure run started successfully',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFinEscalate = os
  .route({
    method: 'POST',
    path: '/fin/escalate',
    tags: ['Fin Agent'],
    summary: 'Escalate to a human',
    description:
      'Hand a conversation off to a human teammate. If you use the Intercom Helpdesk, the\nhandoff lands in your team inbox.\n\nProvide either `conversation_id` or `user`:\n\n- `conversation_id` — escalate an existing agent conversation, including one started\n  with `/fin/ask`. On the Intercom Helpdesk, Fin by default summarises the conversation\n  and opens a new Helpdesk conversation that carries the summary as an internal note.\n  Configure an escalation Operator Workflow to change this default. Escalation closes the\n  original agent conversation if it is open.\n- `user` — escalate on behalf of a user with no prior agent conversation. Fin creates an\n  agent conversation for the escalation and closes it once the handoff completes. On the\n  Intercom Helpdesk, the teammate works in a separate new Helpdesk conversation. Not\n  supported on Fin for Platforms — see below.\n\nIn both cases, pass the optional `context` to give the receiving teammate background your\norchestrating agent has and Fin does not. On the Intercom Helpdesk, it appears above the\nsummary in the internal note of the new conversation the teammate picks up. It is never\nshown to the end user.\n\nEscalating an existing conversation also sets its AI Agent resolution state to\n`escalated`, readable as `ai_agent.resolution_state` on the Conversations API. This is a\nresolution state, not a billable resolution.\n\nOn Fin for Platforms, `conversation_id` is required — `user` is not supported and is\nrejected, because there is no Intercom Helpdesk in which to create a conversation. There\nis no Intercom inbox either, so an escalation that no workflow handles does not open a\nHelpdesk conversation for a teammate. `context` is not surfaced. The conversation is closed,\nas on the Intercom Helpdesk, and your platform hands the user off to a human.\n\nYou are notified via webhooks with an `escalated` status\nfollowed by `complete`. The `complete` status signals that Fin is done. By then the\noriginal agent conversation has been closed. An escalation Operator Workflow may act\non it afterwards, but it is closed again once the workflow\'s first steps have run, so\nonly steps that run later (for example after a wait) can reopen it. On the Intercom\nHelpdesk, the new human conversation remains open.\n\n{% admonition type="warning" %}\nTo request access to the Fin Agent API, go to **Settings > Integrations > Fin Agent API** in your workspace and tell us about your use case. Once access is granted, **Fin Agent API** appears under **Fin AI Agent > Deploy**.\n{% /admonition %}\n',
    successDescription: 'Conversation escalated successfully',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
