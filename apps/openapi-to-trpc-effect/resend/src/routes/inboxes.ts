import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AttachmentSchema,
  CreateInboxDraftResponseSuccessSchema,
  CreateInboxLabelResponseSuccessSchema,
  CreateInboxOptionsSchema,
  CreateInboxResponseSuccessSchema,
  ForwardInboxThreadEmailResponseSuccessSchema,
  InboxAgentSchema,
  InboxDraftAttachmentInputSchema,
  InboxDraftSchema,
  InboxSchema,
  InboxThreadEmailSchema,
  InboxThreadLabelListSchema,
  InboxThreadSummarySchema,
  ListInboxDraftsResponseSuccessSchema,
  ListInboxLabelsResponseSuccessSchema,
  ListInboxThreadEmailsResponseSuccessSchema,
  ListInboxThreadsResponseSuccessSchema,
  ListInboxesResponseSuccessSchema,
  RemoveInboxDraftResponseSuccessSchema,
  RemoveInboxLabelResponseSuccessSchema,
  RemoveInboxResponseSuccessSchema,
  RemoveInboxThreadResponseSuccessSchema,
  ReplyInboxThreadEmailResponseSuccessSchema,
  SearchInboxThreadsResponseSuccessSchema,
  SendInboxDraftResponseSuccessSchema,
  UpdateInboxAgentResponseSuccessSchema,
  UpdateInboxDraftResponseSuccessSchema,
  UpdateInboxLabelResponseSuccessSchema,
  UpdateInboxResponseSuccessSchema,
} from '../components'

const t = initTRPC.create()

export const inboxesRouter = t.router({
  getInboxes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListInboxesResponseSuccessSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInboxes: t.procedure
    .input(Schema.toStandardSchemaV1(CreateInboxOptionsSchema))
    .output(Schema.toStandardSchemaV1(CreateInboxResponseSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboxesInboxId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ inbox_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(InboxSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInboxesInboxId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ inbox_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(RemoveInboxResponseSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchInboxesInboxId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbox_id: Schema.String,
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({
              description:
                'New internal name for the inbox. Recipients do not see it. Between 1 and 64 characters after trimming.',
              jsonSchemaExamples: ['Customer Support'],
            }),
          ),
          from_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 78, {
                expected: 'a string of at most 78 characters',
              }),
            ).annotate({
              description:
                'The name recipients see when mail is sent from this inbox. A plain name, not a `Name <email>` address. Max 78 characters. It cannot contain a colon, `<`, `>`, line breaks, or other control characters. An email address inside the name must be on a domain the team has verified for sending. An empty string removes it.',
              jsonSchemaExamples: ['Ada from Support'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateInboxResponseSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboxesInboxIdAgent: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ inbox_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(InboxAgentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchInboxesInboxIdAgent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbox_id: Schema.String,
          instructions: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 4000, {
                  expected: 'a string of at most 4000 characters',
                }),
              ),
            ).annotate({
              description:
                'Instructions the agent follows when it handles the threads of the inbox. Max 4000 characters. Leading and trailing whitespace is trimmed, and the trimmed value must not be empty. Send null to clear the instructions.',
              jsonSchemaExamples: ['Answer refund questions yourself. Escalate legal threats.'],
            }),
          ),
          tone: Schema.optionalKey(
            Schema.NullOr(
              Schema.Literals([
                'concise_professional',
                'concise_casual',
                'expanded_professional',
                'expanded_casual',
              ]),
            ).annotate({
              description: 'The tone the agent writes in. Send null to clear the tone.',
              jsonSchemaExamples: ['concise_professional'],
            }),
          ),
          actions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'draft_reply',
                'forward_thread',
                'add_labels',
                'assign_thread',
                'mark_as_spam',
                'archive',
                'move_to_trash',
              ]),
            ).annotate({
              description:
                'The actions the agent can take. Replaces the whole set. Duplicates are removed. Send an empty array to disable all actions. The old names `archive_thread` and `delete_thread` return a 422. Use `archive` and `move_to_trash`.',
              jsonSchemaExamples: [['draft_reply', 'add_labels']],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateInboxAgentResponseSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboxesInboxIdLabels: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ inbox_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ListInboxLabelsResponseSuccessSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInboxesInboxIdLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbox_id: Schema.String,
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({
            description:
              'The name of the label. Max 64 characters. Leading and trailing whitespace is trimmed. Must not match another label on the inbox, compared without case.',
            jsonSchemaExamples: ['Urgent'],
          }),
          color: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^#[0-9A-Fa-f]{6}$/)).annotate({
              description:
                'The color of the label, as a `#RRGGBB` hex color. It is stored in uppercase. When omitted, a random color from the dashboard palette is used.',
              jsonSchemaExamples: ['#E93D82'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateInboxLabelResponseSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInboxesInboxIdLabelsLabelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ inbox_id: Schema.String, label_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RemoveInboxLabelResponseSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchInboxesInboxIdLabelsLabelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbox_id: Schema.String,
          label_id: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({
              description:
                'A new name for the label. Max 64 characters. Leading and trailing whitespace is trimmed. Must not match another label on the inbox, compared without case.',
              jsonSchemaExamples: ['Billing'],
            }),
          ),
          color: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^#[0-9A-Fa-f]{6}$/)).annotate({
              description:
                'A new color for the label, as a `#RRGGBB` hex color. It is stored in uppercase.',
              jsonSchemaExamples: ['#F76B15'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateInboxLabelResponseSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboxesInboxIdThreads: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbox_id: Schema.String,
          folders: Schema.optionalKey(
            Schema.Array(Schema.Literals(['inbox', 'archive', 'spam', 'sent', 'trash'])),
          ),
          labels: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).check(Schema.isMaxLength(50)),
          ),
          read: Schema.optionalKey(Schema.Boolean),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListInboxThreadsResponseSuccessSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboxesInboxIdThreadsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbox_id: Schema.String,
          query: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ),
          ),
          from: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isMaxLength(20))),
          to: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isMaxLength(20))),
          cc: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isMaxLength(20))),
          bcc: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isMaxLength(20))),
          has_attachment: Schema.optionalKey(Schema.Boolean),
          start_date: Schema.optionalKey(Schema.String),
          end_date: Schema.optionalKey(Schema.String),
          folders: Schema.optionalKey(
            Schema.Array(Schema.Literals(['inbox', 'archive', 'spam', 'sent', 'trash'])),
          ),
          labels: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).check(Schema.isMaxLength(50)),
          ),
          read: Schema.optionalKey(Schema.Boolean),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchInboxThreadsResponseSuccessSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboxesInboxIdThreadsThreadId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ inbox_id: Schema.String, thread_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InboxThreadSummarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInboxesInboxIdThreadsThreadId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ inbox_id: Schema.String, thread_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RemoveInboxThreadResponseSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchInboxesInboxIdThreadsThreadId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbox_id: Schema.String,
          thread_id: Schema.String.check(Schema.isUUID()),
          read: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Marks every email in the thread read or unread.',
              jsonSchemaExamples: [true],
            }),
          ),
          folder: Schema.optionalKey(
            Schema.Literals(['inbox', 'archive', 'spam', 'trash']).annotate({
              description:
                'Moves the thread to this folder. `sent` is assigned automatically and cannot be set.',
              jsonSchemaExamples: ['archive'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InboxThreadSummarySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInboxesInboxIdThreadsThreadIdLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbox_id: Schema.String,
          thread_id: Schema.String.check(Schema.isUUID()),
          labels: Schema.Array(Schema.String.check(Schema.isUUID()))
            .check(Schema.isMaxLength(100))
            .annotate({
              description:
                'The IDs of the labels the thread carries after the change. Up to 100 IDs, each a label of the inbox. Pass an empty array to take every label off the thread.',
              jsonSchemaExamples: [['7f9c1d2e-4a6b-4c3d-8e15-9b0a7c6d5e34']],
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InboxThreadLabelListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInboxesInboxIdThreadsThreadIdLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbox_id: Schema.String,
          thread_id: Schema.String.check(Schema.isUUID()),
          labels: Schema.Array(Schema.String.check(Schema.isUUID()))
            .check(Schema.isMinLength(1), Schema.isMaxLength(10))
            .annotate({
              description:
                'The IDs of the labels to apply to the thread. Between 1 and 10 IDs, each a label of the inbox.',
              jsonSchemaExamples: [['7f9c1d2e-4a6b-4c3d-8e15-9b0a7c6d5e34']],
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InboxThreadLabelListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInboxesInboxIdThreadsThreadIdLabelsLabelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbox_id: Schema.String,
          thread_id: Schema.String.check(Schema.isUUID()),
          label_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InboxThreadLabelListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboxesInboxIdThreadsThreadIdEmails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbox_id: Schema.String,
          thread_id: Schema.String.check(Schema.isUUID()),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListInboxThreadEmailsResponseSuccessSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboxesInboxIdThreadsThreadIdEmailsEmailId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbox_id: Schema.String,
          thread_id: Schema.String.check(Schema.isUUID()),
          email_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InboxThreadEmailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInboxesInboxIdThreadsThreadIdEmailsEmailIdReply: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbox_id: Schema.String,
          thread_id: Schema.String.check(Schema.isUUID()),
          email_id: Schema.String.check(Schema.isUUID()),
          cc: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Array(Schema.String).check(Schema.isMaxLength(49)),
              Schema.Null,
            ]).annotate({
              description:
                'CC recipient email address. For multiple addresses, send as an array of strings. Without `reply_all`, the reply copies only these addresses. With `reply_all`, these addresses are merged with the copied recipients, without duplicates. `cc` and `bcc` combined must be fewer than 50 addresses. After the `to` recipients are added, the reply cannot exceed 50 recipients. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
              jsonSchemaExamples: [['billing@acme.com']],
            }),
          ),
          bcc: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Array(Schema.String).check(Schema.isMaxLength(49)),
              Schema.Null,
            ]).annotate({
              description:
                'BCC recipient email address. For multiple addresses, send as an array of strings. BCC recipients of the original message are never copied. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
              jsonSchemaExamples: [['records@acme.com']],
            }),
          ),
          html: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The HTML body of the reply.',
              jsonSchemaExamples: ['<p>Refund issued for order 1041.</p>'],
            }),
          ),
          text: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The plain-text body of the reply.',
              jsonSchemaExamples: ['Refund issued for order 1041.'],
            }),
          ),
          subject: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ).annotate({
              description:
                'The subject of the reply. Cannot be only whitespace or contain a line break. When omitted, the thread subject is used, prefixed with `Re:` if it does not already start with it.',
              jsonSchemaExamples: ['Re: Refund for order 1041'],
            }),
          ),
          reply_all: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              "Reply to everyone on the original message. For a message the inbox received, the reply goes to its `Reply-To` addresses, or to its sender when it has none, and copies the other addresses of its `To` header and its `cc` recipients in `cc`. For a message the inbox sent, the reply goes to that message's `Reply-To` addresses when they are not the inbox address, otherwise to its `to` recipients, and copies its `cc` recipients. The inbox address is always excluded, and duplicates are removed.",
            jsonSchemaExamples: [false],
          }),
          attachments: Schema.optionalKey(
            Schema.NullOr(Schema.Array(AttachmentSchema)).annotate({
              description:
                'Files to attach, as on `POST /emails`. Each one needs `content` or `path`. The `content` of all files can total at most 25 MB. A `path` file does not count toward the 25 MB, because it is fetched when the email is sent. An empty file, a blocked file type, a `path` that does not start with `http` or that starts with `http://localhost:`, or a `content_type` that is not a valid MIME type returns a 422. Other `path` problems fail the email when it is sent, not the request.',
            }),
          ),
          headers: Schema.optionalKey(
            Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
              description:
                'Custom headers to add to the email. The `In-Reply-To`, `References` and `Reply-To` headers are set by Resend and cannot be set here. Sending one of them, in any letter case, returns a 422. Header names cannot be empty, and names and values cannot contain line breaks or null characters, or the request returns a 422. `null` means no custom headers.',
              jsonSchemaExamples: [{ 'X-Ticket-Id': '4821' }],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReplyInboxThreadEmailResponseSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInboxesInboxIdThreadsThreadIdEmailsEmailIdForward: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbox_id: Schema.String,
          thread_id: Schema.String.check(Schema.isUUID()),
          email_id: Schema.String.check(Schema.isUUID()),
          to: Schema.Union([
            Schema.String,
            Schema.Array(Schema.String).check(Schema.isMinLength(1), Schema.isMaxLength(50)),
          ]).annotate({
            description:
              'Recipient email address. For multiple addresses, send as an array of strings. Must name at least one address. `to`, `cc` and `bcc` combined cannot exceed 50 recipients. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
            jsonSchemaExamples: [['colleague@example.org']],
          }),
          cc: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Array(Schema.String).check(Schema.isMaxLength(50)),
              Schema.Null,
            ]).annotate({
              description:
                'CC recipient email address. For multiple addresses, send as an array of strings. Counts toward the 50-recipient limit. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
              jsonSchemaExamples: [['billing@acme.com']],
            }),
          ),
          bcc: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Array(Schema.String).check(Schema.isMaxLength(50)),
              Schema.Null,
            ]).annotate({
              description:
                'BCC recipient email address. For multiple addresses, send as an array of strings. Counts toward the 50-recipient limit. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
              jsonSchemaExamples: [['records@acme.com']],
            }),
          ),
          html: Schema.optionalKey(
            Schema.String.annotate({
              description: 'An HTML note sent above the quoted original.',
              jsonSchemaExamples: ['<p>Flagging this refund request for you.</p>'],
            }),
          ),
          text: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A plain-text note sent above the quoted original.',
              jsonSchemaExamples: ['Flagging this refund request for you.'],
            }),
          ),
          subject: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ).annotate({
              description:
                'The subject of the forward. Cannot be only whitespace or contain a line break. When omitted, the thread subject is used, prefixed with `Fwd:` if it does not already start with it.',
              jsonSchemaExamples: ['Fwd: Refund for order 1041'],
            }),
          ),
          attachments: Schema.optionalKey(
            Schema.NullOr(Schema.Array(AttachmentSchema)).annotate({
              description:
                'Files to attach, as on `POST /emails`. Each one needs `content` or `path`. They share one limit with the attachments of the original message, which the forward also sends. Together they can have at most 25 MB of `content`. A `path` file does not count toward the 25 MB, because it is fetched when the email is sent. An empty file, a blocked file type, a `path` that does not start with `http` or that starts with `http://localhost:`, or a `content_type` that is not a valid MIME type returns a 422. Other `path` problems fail the email when it is sent, not the request.',
            }),
          ),
          headers: Schema.optionalKey(
            Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
              description:
                'Custom headers to add to the email. The `In-Reply-To`, `References` and `Reply-To` headers are set by Resend and cannot be set here. Sending one of them, in any letter case, returns a 422. Header names cannot be empty, and names and values cannot contain line breaks or null characters, or the request returns a 422. `null` means no custom headers.',
              jsonSchemaExamples: [{ 'X-Ticket-Id': '4821' }],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ForwardInboxThreadEmailResponseSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboxesInboxIdDrafts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbox_id: Schema.String,
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListInboxDraftsResponseSuccessSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInboxesInboxIdDrafts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbox_id: Schema.String,
          to: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Array(Schema.String).check(Schema.isMaxLength(50)),
              Schema.Null,
            ]).annotate({
              description:
                'The recipients. For multiple addresses, send an array of strings. Each value can include a friendly name, for example `Ada Lovelace <ada@example.org>`. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
              jsonSchemaExamples: [['ada@example.org']],
            }),
          ),
          cc: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Array(Schema.String).check(Schema.isMaxLength(50)),
              Schema.Null,
            ]).annotate({
              description:
                'The CC recipients. For multiple addresses, send an array of strings. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
            }),
          ),
          bcc: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Array(Schema.String).check(Schema.isMaxLength(50)),
              Schema.Null,
            ]).annotate({
              description:
                'The BCC recipients. For multiple addresses, send an array of strings. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
            }),
          ),
          subject: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 2000, {
                  expected: 'a string of at most 2000 characters',
                }),
              ),
            ).annotate({
              description:
                'The subject. Max 2000 characters. A string that is only whitespace, or that contains a line break, is rejected.',
              jsonSchemaExamples: ['Refund for order 1041'],
            }),
          ),
          html: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The HTML body.',
              jsonSchemaExamples: ['<p>Refund issued for order 1041.</p>'],
            }),
          ),
          text: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The plain text body.',
              jsonSchemaExamples: ['Refund issued for order 1041.'],
            }),
          ),
          attachments: Schema.optionalKey(
            Schema.NullOr(Schema.Array(InboxDraftAttachmentInputSchema)).annotate({
              description:
                'Files to store on the draft. Each one needs a `filename` and either `content` or a `path` URL. A `path` file is downloaded when the request is made and stored on the draft. When both are sent, `path` is ignored. A `content_id` returns a 422. The files on a draft, downloaded ones included, can total at most 25 MB. A `path` that does not start with `http` or `https`, or that cannot be downloaded, returns a 422, and so does a request whose downloads take more than 20 seconds together. An empty file or a blocked file type returns a 422.',
            }),
          ),
          thread_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'The Thread ID to reply in. Must be sent with `reply_to_email_id`.',
              jsonSchemaExamples: ['4d8e2a1c-9b3f-4c6d-8a21-3e5f7c9c0d12'],
            }),
          ),
          reply_to_email_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'The Email ID to reply to, as returned in `data[].id` by the list thread emails endpoint. Must be sent with `thread_id`.',
              jsonSchemaExamples: ['5b1a9f47-2c8d-4e6f-9a03-1d2e3f4a5b60'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateInboxDraftResponseSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboxesInboxIdDraftsDraftId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ inbox_id: Schema.String, draft_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InboxDraftSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInboxesInboxIdDraftsDraftId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ inbox_id: Schema.String, draft_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RemoveInboxDraftResponseSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchInboxesInboxIdDraftsDraftId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbox_id: Schema.String,
          draft_id: Schema.String.check(Schema.isUUID()),
          to: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Array(Schema.String).check(Schema.isMaxLength(50)),
              Schema.Null,
            ]).annotate({
              description:
                'The recipients. For multiple addresses, send an array of strings. Each value can include a friendly name. Pass `null` to clear. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
              jsonSchemaExamples: [['ada@example.org']],
            }),
          ),
          cc: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Array(Schema.String).check(Schema.isMaxLength(50)),
              Schema.Null,
            ]).annotate({
              description:
                'The CC recipients. Pass `null` or `[]` to clear. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
            }),
          ),
          bcc: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Array(Schema.String).check(Schema.isMaxLength(50)),
              Schema.Null,
            ]).annotate({
              description:
                'The BCC recipients. Pass `null` or `[]` to clear. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
            }),
          ),
          subject: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 2000, {
                  expected: 'a string of at most 2000 characters',
                }),
              ),
            ).annotate({
              description:
                'The subject. Max 2000 characters. Cannot be only whitespace or contain a line break. Pass `null` to clear.',
              jsonSchemaExamples: ['Refund issued for order 1041'],
            }),
          ),
          html: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The HTML body. Pass `null` to clear.',
            }),
          ),
          text: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The plain text body. Pass `null` to clear.',
            }),
          ),
          attachments: Schema.optionalKey(
            Schema.NullOr(Schema.Array(InboxDraftAttachmentInputSchema)).annotate({
              description:
                'Files to store on the draft. Each one needs a `filename` and either `content` or a `path` URL. A `path` file is downloaded when the request is made and stored on the draft. When both are sent, `path` is ignored. A `content_id` returns a 422. The files on a draft, downloaded ones included, can total at most 25 MB. A `path` that does not start with `http` or `https`, or that cannot be downloaded, returns a 422, and so does a request whose downloads take more than 20 seconds together. An empty file or a blocked file type returns a 422. Sending the field replaces every attachment on the draft. Send `[]` to remove them all. `null` also removes them all.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateInboxDraftResponseSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInboxesInboxIdDraftsDraftIdSend: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbox_id: Schema.String,
          draft_id: Schema.String.check(Schema.isUUID()),
          headers: Schema.optionalKey(
            Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
              description:
                'Custom headers to add to the email. The `In-Reply-To`, `References` and `Reply-To` headers are set by Resend and cannot be set here. Sending one of them, in any letter case, returns a 422. Header names cannot be empty, and names and values cannot contain line breaks or null characters, or the request returns a 422. `null` means no custom headers.',
              jsonSchemaExamples: [{ 'X-Ticket-Id': '4821' }],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SendInboxDraftResponseSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
