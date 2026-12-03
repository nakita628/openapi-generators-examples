import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        limit: z.int().min(1).max(100).exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    )
    .output(ListInboxesResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInboxes: t.procedure
    .input(CreateInboxOptionsSchema)
    .output(CreateInboxResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboxesInboxId: t.procedure
    .input(z.object({ inbox_id: z.string() }))
    .output(InboxSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInboxesInboxId: t.procedure
    .input(z.object({ inbox_id: z.string() }))
    .output(RemoveInboxResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchInboxesInboxId: t.procedure
    .input(
      z.object({
        inbox_id: z.string(),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({
            description:
              'New internal name for the inbox. Recipients do not see it. Between 1 and 64 characters after trimming.',
            examples: ['Customer Support'],
          })
          .exactOptional(),
        from_name: z
          .string()
          .max(78)
          .meta({
            description:
              'The name recipients see when mail is sent from this inbox. A plain name, not a `Name <email>` address. Max 78 characters. It cannot contain a colon, `<`, `>`, line breaks, or other control characters. An email address inside the name must be on a domain the team has verified for sending. An empty string removes it.',
            examples: ['Ada from Support'],
          })
          .exactOptional(),
      }),
    )
    .output(UpdateInboxResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboxesInboxIdAgent: t.procedure
    .input(z.object({ inbox_id: z.string() }))
    .output(InboxAgentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchInboxesInboxIdAgent: t.procedure
    .input(
      z.object({
        inbox_id: z.string(),
        instructions: z
          .string()
          .min(1)
          .max(4000)
          .nullable()
          .meta({
            description:
              'Instructions the agent follows when it handles the threads of the inbox. Max 4000 characters. Leading and trailing whitespace is trimmed, and the trimmed value must not be empty. Send null to clear the instructions.',
            examples: ['Answer refund questions yourself. Escalate legal threats.'],
          })
          .exactOptional(),
        tone: z
          .enum([
            'concise_professional',
            'concise_casual',
            'expanded_professional',
            'expanded_casual',
          ])
          .nullable()
          .meta({
            description: 'The tone the agent writes in. Send null to clear the tone.',
            examples: ['concise_professional'],
          })
          .exactOptional(),
        actions: z
          .array(
            z.enum([
              'draft_reply',
              'forward_thread',
              'add_labels',
              'assign_thread',
              'mark_as_spam',
              'archive',
              'move_to_trash',
            ]),
          )
          .meta({
            description:
              'The actions the agent can take. Replaces the whole set. Duplicates are removed. Send an empty array to disable all actions. The old names `archive_thread` and `delete_thread` return a 422. Use `archive` and `move_to_trash`.',
            examples: [['draft_reply', 'add_labels']],
          })
          .exactOptional(),
      }),
    )
    .output(UpdateInboxAgentResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboxesInboxIdLabels: t.procedure
    .input(z.object({ inbox_id: z.string() }))
    .output(ListInboxLabelsResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInboxesInboxIdLabels: t.procedure
    .input(
      z.object({
        inbox_id: z.string(),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({
            description:
              'The name of the label. Max 64 characters. Leading and trailing whitespace is trimmed. Must not match another label on the inbox, compared without case.',
            examples: ['Urgent'],
          }),
        color: z
          .string()
          .regex(/^#[0-9A-Fa-f]{6}$/)
          .meta({
            description:
              'The color of the label, as a `#RRGGBB` hex color. It is stored in uppercase. When omitted, a random color from the dashboard palette is used.',
            examples: ['#E93D82'],
          })
          .exactOptional(),
      }),
    )
    .output(CreateInboxLabelResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInboxesInboxIdLabelsLabelId: t.procedure
    .input(z.object({ inbox_id: z.string(), label_id: z.uuid() }))
    .output(RemoveInboxLabelResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchInboxesInboxIdLabelsLabelId: t.procedure
    .input(
      z.object({
        inbox_id: z.string(),
        label_id: z.uuid(),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({
            description:
              'A new name for the label. Max 64 characters. Leading and trailing whitespace is trimmed. Must not match another label on the inbox, compared without case.',
            examples: ['Billing'],
          })
          .exactOptional(),
        color: z
          .string()
          .regex(/^#[0-9A-Fa-f]{6}$/)
          .meta({
            description:
              'A new color for the label, as a `#RRGGBB` hex color. It is stored in uppercase.',
            examples: ['#F76B15'],
          })
          .exactOptional(),
      }),
    )
    .output(UpdateInboxLabelResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboxesInboxIdThreads: t.procedure
    .input(
      z.object({
        inbox_id: z.string(),
        folders: z.array(z.enum(['inbox', 'archive', 'spam', 'sent', 'trash'])).exactOptional(),
        labels: z.array(z.uuid()).max(50).exactOptional(),
        read: z.boolean().exactOptional(),
        limit: z.int().min(1).max(100).exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    )
    .output(ListInboxThreadsResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboxesInboxIdThreadsSearch: t.procedure
    .input(
      z.object({
        inbox_id: z.string(),
        query: z.string().max(256).exactOptional(),
        from: z.array(z.string()).max(20).exactOptional(),
        to: z.array(z.string()).max(20).exactOptional(),
        cc: z.array(z.string()).max(20).exactOptional(),
        bcc: z.array(z.string()).max(20).exactOptional(),
        has_attachment: z.boolean().exactOptional(),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
        folders: z.array(z.enum(['inbox', 'archive', 'spam', 'sent', 'trash'])).exactOptional(),
        labels: z.array(z.uuid()).max(50).exactOptional(),
        read: z.boolean().exactOptional(),
        limit: z.int().min(1).max(100).exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    )
    .output(SearchInboxThreadsResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboxesInboxIdThreadsThreadId: t.procedure
    .input(z.object({ inbox_id: z.string(), thread_id: z.uuid() }))
    .output(InboxThreadSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInboxesInboxIdThreadsThreadId: t.procedure
    .input(z.object({ inbox_id: z.string(), thread_id: z.uuid() }))
    .output(RemoveInboxThreadResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchInboxesInboxIdThreadsThreadId: t.procedure
    .input(
      z.object({
        inbox_id: z.string(),
        thread_id: z.uuid(),
        read: z
          .boolean()
          .meta({
            description: 'Marks every email in the thread read or unread.',
            examples: [true],
          })
          .exactOptional(),
        folder: z
          .enum(['inbox', 'archive', 'spam', 'trash'])
          .meta({
            description:
              'Moves the thread to this folder. `sent` is assigned automatically and cannot be set.',
            examples: ['archive'],
          })
          .exactOptional(),
      }),
    )
    .output(InboxThreadSummarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInboxesInboxIdThreadsThreadIdLabels: t.procedure
    .input(
      z.object({
        inbox_id: z.string(),
        thread_id: z.uuid(),
        labels: z
          .array(z.uuid())
          .max(100)
          .meta({
            description:
              'The IDs of the labels the thread carries after the change. Up to 100 IDs, each a label of the inbox. Pass an empty array to take every label off the thread.',
            examples: [['7f9c1d2e-4a6b-4c3d-8e15-9b0a7c6d5e34']],
          }),
      }),
    )
    .output(InboxThreadLabelListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInboxesInboxIdThreadsThreadIdLabels: t.procedure
    .input(
      z.object({
        inbox_id: z.string(),
        thread_id: z.uuid(),
        labels: z
          .array(z.uuid())
          .min(1)
          .max(10)
          .meta({
            description:
              'The IDs of the labels to apply to the thread. Between 1 and 10 IDs, each a label of the inbox.',
            examples: [['7f9c1d2e-4a6b-4c3d-8e15-9b0a7c6d5e34']],
          }),
      }),
    )
    .output(InboxThreadLabelListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInboxesInboxIdThreadsThreadIdLabelsLabelId: t.procedure
    .input(z.object({ inbox_id: z.string(), thread_id: z.uuid(), label_id: z.uuid() }))
    .output(InboxThreadLabelListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboxesInboxIdThreadsThreadIdEmails: t.procedure
    .input(
      z.object({
        inbox_id: z.string(),
        thread_id: z.uuid(),
        limit: z.int().min(1).max(100).exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    )
    .output(ListInboxThreadEmailsResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboxesInboxIdThreadsThreadIdEmailsEmailId: t.procedure
    .input(z.object({ inbox_id: z.string(), thread_id: z.uuid(), email_id: z.uuid() }))
    .output(InboxThreadEmailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInboxesInboxIdThreadsThreadIdEmailsEmailIdReply: t.procedure
    .input(
      z.object({
        inbox_id: z.string(),
        thread_id: z.uuid(),
        email_id: z.uuid(),
        cc: z
          .xor([z.string(), z.array(z.string()).max(49), z.null()])
          .meta({
            description:
              'CC recipient email address. For multiple addresses, send as an array of strings. Without `reply_all`, the reply copies only these addresses. With `reply_all`, these addresses are merged with the copied recipients, without duplicates. `cc` and `bcc` combined must be fewer than 50 addresses. After the `to` recipients are added, the reply cannot exceed 50 recipients. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
            examples: [['billing@acme.com']],
          })
          .exactOptional(),
        bcc: z
          .xor([z.string(), z.array(z.string()).max(49), z.null()])
          .meta({
            description:
              'BCC recipient email address. For multiple addresses, send as an array of strings. BCC recipients of the original message are never copied. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
            examples: [['records@acme.com']],
          })
          .exactOptional(),
        html: z
          .string()
          .meta({
            description: 'The HTML body of the reply.',
            examples: ['<p>Refund issued for order 1041.</p>'],
          })
          .exactOptional(),
        text: z
          .string()
          .meta({
            description: 'The plain-text body of the reply.',
            examples: ['Refund issued for order 1041.'],
          })
          .exactOptional(),
        subject: z
          .string()
          .min(1)
          .max(2000)
          .meta({
            description:
              'The subject of the reply. Cannot be only whitespace or contain a line break. When omitted, the thread subject is used, prefixed with `Re:` if it does not already start with it.',
            examples: ['Re: Refund for order 1041'],
          })
          .exactOptional(),
        reply_all: z
          .boolean()
          .default(false)
          .meta({
            description:
              "Reply to everyone on the original message. For a message the inbox received, the reply goes to its `Reply-To` addresses, or to its sender when it has none, and copies the other addresses of its `To` header and its `cc` recipients in `cc`. For a message the inbox sent, the reply goes to that message's `Reply-To` addresses when they are not the inbox address, otherwise to its `to` recipients, and copies its `cc` recipients. The inbox address is always excluded, and duplicates are removed.",
            examples: [false],
          })
          .exactOptional(),
        attachments: z
          .array(AttachmentSchema)
          .nullable()
          .meta({
            description:
              'Files to attach, as on `POST /emails`. Each one needs `content` or `path`. The `content` of all files can total at most 25 MB. A `path` file does not count toward the 25 MB, because it is fetched when the email is sent. An empty file, a blocked file type, a `path` that does not start with `http` or that starts with `http://localhost:`, or a `content_type` that is not a valid MIME type returns a 422. Other `path` problems fail the email when it is sent, not the request.',
          })
          .exactOptional(),
        headers: z
          .record(z.string(), z.string())
          .nullable()
          .meta({
            description:
              'Custom headers to add to the email. The `In-Reply-To`, `References` and `Reply-To` headers are set by Resend and cannot be set here. Sending one of them, in any letter case, returns a 422. Header names cannot be empty, and names and values cannot contain line breaks or null characters, or the request returns a 422. `null` means no custom headers.',
            examples: [{ 'X-Ticket-Id': '4821' }],
          })
          .exactOptional(),
      }),
    )
    .output(ReplyInboxThreadEmailResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInboxesInboxIdThreadsThreadIdEmailsEmailIdForward: t.procedure
    .input(
      z.object({
        inbox_id: z.string(),
        thread_id: z.uuid(),
        email_id: z.uuid(),
        to: z
          .xor([z.string(), z.array(z.string()).min(1).max(50)])
          .meta({
            description:
              'Recipient email address. For multiple addresses, send as an array of strings. Must name at least one address. `to`, `cc` and `bcc` combined cannot exceed 50 recipients. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
            examples: [['colleague@example.org']],
          }),
        cc: z
          .xor([z.string(), z.array(z.string()).max(50), z.null()])
          .meta({
            description:
              'CC recipient email address. For multiple addresses, send as an array of strings. Counts toward the 50-recipient limit. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
            examples: [['billing@acme.com']],
          })
          .exactOptional(),
        bcc: z
          .xor([z.string(), z.array(z.string()).max(50), z.null()])
          .meta({
            description:
              'BCC recipient email address. For multiple addresses, send as an array of strings. Counts toward the 50-recipient limit. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
            examples: [['records@acme.com']],
          })
          .exactOptional(),
        html: z
          .string()
          .meta({
            description: 'An HTML note sent above the quoted original.',
            examples: ['<p>Flagging this refund request for you.</p>'],
          })
          .exactOptional(),
        text: z
          .string()
          .meta({
            description: 'A plain-text note sent above the quoted original.',
            examples: ['Flagging this refund request for you.'],
          })
          .exactOptional(),
        subject: z
          .string()
          .min(1)
          .max(2000)
          .meta({
            description:
              'The subject of the forward. Cannot be only whitespace or contain a line break. When omitted, the thread subject is used, prefixed with `Fwd:` if it does not already start with it.',
            examples: ['Fwd: Refund for order 1041'],
          })
          .exactOptional(),
        attachments: z
          .array(AttachmentSchema)
          .nullable()
          .meta({
            description:
              'Files to attach, as on `POST /emails`. Each one needs `content` or `path`. They share one limit with the attachments of the original message, which the forward also sends. Together they can have at most 25 MB of `content`. A `path` file does not count toward the 25 MB, because it is fetched when the email is sent. An empty file, a blocked file type, a `path` that does not start with `http` or that starts with `http://localhost:`, or a `content_type` that is not a valid MIME type returns a 422. Other `path` problems fail the email when it is sent, not the request.',
          })
          .exactOptional(),
        headers: z
          .record(z.string(), z.string())
          .nullable()
          .meta({
            description:
              'Custom headers to add to the email. The `In-Reply-To`, `References` and `Reply-To` headers are set by Resend and cannot be set here. Sending one of them, in any letter case, returns a 422. Header names cannot be empty, and names and values cannot contain line breaks or null characters, or the request returns a 422. `null` means no custom headers.',
            examples: [{ 'X-Ticket-Id': '4821' }],
          })
          .exactOptional(),
      }),
    )
    .output(ForwardInboxThreadEmailResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboxesInboxIdDrafts: t.procedure
    .input(
      z.object({
        inbox_id: z.string(),
        limit: z.int().min(1).max(100).exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    )
    .output(ListInboxDraftsResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInboxesInboxIdDrafts: t.procedure
    .input(
      z.object({
        inbox_id: z.string(),
        to: z
          .xor([z.string(), z.array(z.string()).max(50), z.null()])
          .meta({
            description:
              'The recipients. For multiple addresses, send an array of strings. Each value can include a friendly name, for example `Ada Lovelace <ada@example.org>`. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
            examples: [['ada@example.org']],
          })
          .exactOptional(),
        cc: z
          .xor([z.string(), z.array(z.string()).max(50), z.null()])
          .meta({
            description:
              'The CC recipients. For multiple addresses, send an array of strings. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
          })
          .exactOptional(),
        bcc: z
          .xor([z.string(), z.array(z.string()).max(50), z.null()])
          .meta({
            description:
              'The BCC recipients. For multiple addresses, send an array of strings. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
          })
          .exactOptional(),
        subject: z
          .string()
          .min(1)
          .max(2000)
          .nullable()
          .meta({
            description:
              'The subject. Max 2000 characters. A string that is only whitespace, or that contains a line break, is rejected.',
            examples: ['Refund for order 1041'],
          })
          .exactOptional(),
        html: z
          .string()
          .nullable()
          .meta({
            description: 'The HTML body.',
            examples: ['<p>Refund issued for order 1041.</p>'],
          })
          .exactOptional(),
        text: z
          .string()
          .nullable()
          .meta({
            description: 'The plain text body.',
            examples: ['Refund issued for order 1041.'],
          })
          .exactOptional(),
        attachments: z
          .array(InboxDraftAttachmentInputSchema)
          .nullable()
          .meta({
            description:
              'Files to store on the draft. Each one needs a `filename` and either `content` or a `path` URL. A `path` file is downloaded when the request is made and stored on the draft. When both are sent, `path` is ignored. A `content_id` returns a 422. The files on a draft, downloaded ones included, can total at most 25 MB. A `path` that does not start with `http` or `https`, or that cannot be downloaded, returns a 422, and so does a request whose downloads take more than 20 seconds together. An empty file or a blocked file type returns a 422.',
          })
          .exactOptional(),
        thread_id: z
          .uuid()
          .meta({
            description: 'The Thread ID to reply in. Must be sent with `reply_to_email_id`.',
            examples: ['4d8e2a1c-9b3f-4c6d-8a21-3e5f7c9c0d12'],
          })
          .exactOptional(),
        reply_to_email_id: z
          .uuid()
          .meta({
            description:
              'The Email ID to reply to, as returned in `data[].id` by the list thread emails endpoint. Must be sent with `thread_id`.',
            examples: ['5b1a9f47-2c8d-4e6f-9a03-1d2e3f4a5b60'],
          })
          .exactOptional(),
      }),
    )
    .output(CreateInboxDraftResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboxesInboxIdDraftsDraftId: t.procedure
    .input(z.object({ inbox_id: z.string(), draft_id: z.uuid() }))
    .output(InboxDraftSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInboxesInboxIdDraftsDraftId: t.procedure
    .input(z.object({ inbox_id: z.string(), draft_id: z.uuid() }))
    .output(RemoveInboxDraftResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchInboxesInboxIdDraftsDraftId: t.procedure
    .input(
      z.object({
        inbox_id: z.string(),
        draft_id: z.uuid(),
        to: z
          .xor([z.string(), z.array(z.string()).max(50), z.null()])
          .meta({
            description:
              'The recipients. For multiple addresses, send an array of strings. Each value can include a friendly name. Pass `null` to clear. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
            examples: [['ada@example.org']],
          })
          .exactOptional(),
        cc: z
          .xor([z.string(), z.array(z.string()).max(50), z.null()])
          .meta({
            description:
              'The CC recipients. Pass `null` or `[]` to clear. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
          })
          .exactOptional(),
        bcc: z
          .xor([z.string(), z.array(z.string()).max(50), z.null()])
          .meta({
            description:
              'The BCC recipients. Pass `null` or `[]` to clear. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
          })
          .exactOptional(),
        subject: z
          .string()
          .min(1)
          .max(2000)
          .nullable()
          .meta({
            description:
              'The subject. Max 2000 characters. Cannot be only whitespace or contain a line break. Pass `null` to clear.',
            examples: ['Refund issued for order 1041'],
          })
          .exactOptional(),
        html: z
          .string()
          .nullable()
          .meta({ description: 'The HTML body. Pass `null` to clear.' })
          .exactOptional(),
        text: z
          .string()
          .nullable()
          .meta({ description: 'The plain text body. Pass `null` to clear.' })
          .exactOptional(),
        attachments: z
          .array(InboxDraftAttachmentInputSchema)
          .nullable()
          .meta({
            description:
              'Files to store on the draft. Each one needs a `filename` and either `content` or a `path` URL. A `path` file is downloaded when the request is made and stored on the draft. When both are sent, `path` is ignored. A `content_id` returns a 422. The files on a draft, downloaded ones included, can total at most 25 MB. A `path` that does not start with `http` or `https`, or that cannot be downloaded, returns a 422, and so does a request whose downloads take more than 20 seconds together. An empty file or a blocked file type returns a 422. Sending the field replaces every attachment on the draft. Send `[]` to remove them all. `null` also removes them all.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateInboxDraftResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInboxesInboxIdDraftsDraftIdSend: t.procedure
    .input(
      z.object({
        inbox_id: z.string(),
        draft_id: z.uuid(),
        headers: z
          .record(z.string(), z.string())
          .nullable()
          .meta({
            description:
              'Custom headers to add to the email. The `In-Reply-To`, `References` and `Reply-To` headers are set by Resend and cannot be set here. Sending one of them, in any letter case, returns a 422. Header names cannot be empty, and names and values cannot contain line breaks or null characters, or the request returns a 422. `null` means no custom headers.',
            examples: [{ 'X-Ticket-Id': '4821' }],
          })
          .exactOptional(),
      }),
    )
    .output(SendInboxDraftResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
