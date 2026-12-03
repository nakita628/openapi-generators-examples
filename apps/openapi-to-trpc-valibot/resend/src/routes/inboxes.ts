import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          after: v.string(),
          before: v.string(),
        }),
      ),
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
    .input(v.object({ inbox_id: v.string() }))
    .output(InboxSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInboxesInboxId: t.procedure
    .input(v.object({ inbox_id: v.string() }))
    .output(RemoveInboxResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchInboxesInboxId: t.procedure
    .input(
      v.object({
        inbox_id: v.string(),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description(
              'New internal name for the inbox. Recipients do not see it. Between 1 and 64 characters after trimming.',
            ),
            v.metadata({ examples: ['Customer Support'] }),
          ),
        ),
        from_name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(78)),
            v.description(
              'The name recipients see when mail is sent from this inbox. A plain name, not a `Name <email>` address. Max 78 characters. It cannot contain a colon, `<`, `>`, line breaks, or other control characters. An email address inside the name must be on a domain the team has verified for sending. An empty string removes it.',
            ),
            v.metadata({ examples: ['Ada from Support'] }),
          ),
        ),
      }),
    )
    .output(UpdateInboxResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboxesInboxIdAgent: t.procedure
    .input(v.object({ inbox_id: v.string() }))
    .output(InboxAgentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchInboxesInboxIdAgent: t.procedure
    .input(
      v.object({
        inbox_id: v.string(),
        instructions: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4000))),
            v.description(
              'Instructions the agent follows when it handles the threads of the inbox. Max 4000 characters. Leading and trailing whitespace is trimmed, and the trimmed value must not be empty. Send null to clear the instructions.',
            ),
            v.metadata({ examples: ['Answer refund questions yourself. Escalate legal threats.'] }),
          ),
        ),
        tone: v.optional(
          v.pipe(
            v.nullable(
              v.picklist([
                'concise_professional',
                'concise_casual',
                'expanded_professional',
                'expanded_casual',
              ]),
            ),
            v.description('The tone the agent writes in. Send null to clear the tone.'),
            v.metadata({ examples: ['concise_professional'] }),
          ),
        ),
        actions: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'draft_reply',
                'forward_thread',
                'add_labels',
                'assign_thread',
                'mark_as_spam',
                'archive',
                'move_to_trash',
              ]),
            ),
            v.description(
              'The actions the agent can take. Replaces the whole set. Duplicates are removed. Send an empty array to disable all actions. The old names `archive_thread` and `delete_thread` return a 422. Use `archive` and `move_to_trash`.',
            ),
            v.metadata({ examples: [['draft_reply', 'add_labels']] }),
          ),
        ),
      }),
    )
    .output(UpdateInboxAgentResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboxesInboxIdLabels: t.procedure
    .input(v.object({ inbox_id: v.string() }))
    .output(ListInboxLabelsResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInboxesInboxIdLabels: t.procedure
    .input(
      v.object({
        inbox_id: v.string(),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            'The name of the label. Max 64 characters. Leading and trailing whitespace is trimmed. Must not match another label on the inbox, compared without case.',
          ),
          v.metadata({ examples: ['Urgent'] }),
        ),
        color: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^#[0-9A-Fa-f]{6}$/)),
            v.description(
              'The color of the label, as a `#RRGGBB` hex color. It is stored in uppercase. When omitted, a random color from the dashboard palette is used.',
            ),
            v.metadata({ examples: ['#E93D82'] }),
          ),
        ),
      }),
    )
    .output(CreateInboxLabelResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInboxesInboxIdLabelsLabelId: t.procedure
    .input(
      v.object({
        inbox_id: v.string(),
        label_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(RemoveInboxLabelResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchInboxesInboxIdLabelsLabelId: t.procedure
    .input(
      v.object({
        inbox_id: v.string(),
        label_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description(
              'A new name for the label. Max 64 characters. Leading and trailing whitespace is trimmed. Must not match another label on the inbox, compared without case.',
            ),
            v.metadata({ examples: ['Billing'] }),
          ),
        ),
        color: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^#[0-9A-Fa-f]{6}$/)),
            v.description(
              'A new color for the label, as a `#RRGGBB` hex color. It is stored in uppercase.',
            ),
            v.metadata({ examples: ['#F76B15'] }),
          ),
        ),
      }),
    )
    .output(UpdateInboxLabelResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboxesInboxIdThreads: t.procedure
    .input(
      v.object({
        inbox_id: v.string(),
        folders: v.optional(v.array(v.picklist(['inbox', 'archive', 'spam', 'sent', 'trash']))),
        labels: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.maxLength(50),
          ),
        ),
        read: v.optional(v.boolean()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    )
    .output(ListInboxThreadsResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboxesInboxIdThreadsSearch: t.procedure
    .input(
      v.object({
        inbox_id: v.string(),
        query: v.optional(v.pipe(v.string(), v.maxCodePoints(256))),
        from: v.optional(v.pipe(v.array(v.string()), v.maxLength(20))),
        to: v.optional(v.pipe(v.array(v.string()), v.maxLength(20))),
        cc: v.optional(v.pipe(v.array(v.string()), v.maxLength(20))),
        bcc: v.optional(v.pipe(v.array(v.string()), v.maxLength(20))),
        has_attachment: v.optional(v.boolean()),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        folders: v.optional(v.array(v.picklist(['inbox', 'archive', 'spam', 'sent', 'trash']))),
        labels: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.maxLength(50),
          ),
        ),
        read: v.optional(v.boolean()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    )
    .output(SearchInboxThreadsResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboxesInboxIdThreadsThreadId: t.procedure
    .input(
      v.object({
        inbox_id: v.string(),
        thread_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(InboxThreadSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInboxesInboxIdThreadsThreadId: t.procedure
    .input(
      v.object({
        inbox_id: v.string(),
        thread_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(RemoveInboxThreadResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchInboxesInboxIdThreadsThreadId: t.procedure
    .input(
      v.object({
        inbox_id: v.string(),
        thread_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        read: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Marks every email in the thread read or unread.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        folder: v.optional(
          v.pipe(
            v.picklist(['inbox', 'archive', 'spam', 'trash']),
            v.description(
              'Moves the thread to this folder. `sent` is assigned automatically and cannot be set.',
            ),
            v.metadata({ examples: ['archive'] }),
          ),
        ),
      }),
    )
    .output(InboxThreadSummarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInboxesInboxIdThreadsThreadIdLabels: t.procedure
    .input(
      v.object({
        inbox_id: v.string(),
        thread_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        labels: v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.maxLength(100),
          ),
          v.description(
            'The IDs of the labels the thread carries after the change. Up to 100 IDs, each a label of the inbox. Pass an empty array to take every label off the thread.',
          ),
          v.metadata({ examples: [['7f9c1d2e-4a6b-4c3d-8e15-9b0a7c6d5e34']] }),
        ),
      }),
    )
    .output(InboxThreadLabelListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInboxesInboxIdThreadsThreadIdLabels: t.procedure
    .input(
      v.object({
        inbox_id: v.string(),
        thread_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        labels: v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.minLength(1),
            v.maxLength(10),
          ),
          v.description(
            'The IDs of the labels to apply to the thread. Between 1 and 10 IDs, each a label of the inbox.',
          ),
          v.metadata({ examples: [['7f9c1d2e-4a6b-4c3d-8e15-9b0a7c6d5e34']] }),
        ),
      }),
    )
    .output(InboxThreadLabelListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInboxesInboxIdThreadsThreadIdLabelsLabelId: t.procedure
    .input(
      v.object({
        inbox_id: v.string(),
        thread_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        label_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(InboxThreadLabelListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboxesInboxIdThreadsThreadIdEmails: t.procedure
    .input(
      v.object({
        inbox_id: v.string(),
        thread_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    )
    .output(ListInboxThreadEmailsResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboxesInboxIdThreadsThreadIdEmailsEmailId: t.procedure
    .input(
      v.object({
        inbox_id: v.string(),
        thread_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        email_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(InboxThreadEmailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInboxesInboxIdThreadsThreadIdEmailsEmailIdReply: t.procedure
    .input(
      v.object({
        inbox_id: v.string(),
        thread_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        email_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        cc: v.optional(
          v.pipe(
            v.union([v.string(), v.pipe(v.array(v.string()), v.maxLength(49)), v.null()]),
            v.description(
              'CC recipient email address. For multiple addresses, send as an array of strings. Without `reply_all`, the reply copies only these addresses. With `reply_all`, these addresses are merged with the copied recipients, without duplicates. `cc` and `bcc` combined must be fewer than 50 addresses. After the `to` recipients are added, the reply cannot exceed 50 recipients. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
            ),
            v.metadata({ examples: [['billing@acme.com']] }),
          ),
        ),
        bcc: v.optional(
          v.pipe(
            v.union([v.string(), v.pipe(v.array(v.string()), v.maxLength(49)), v.null()]),
            v.description(
              'BCC recipient email address. For multiple addresses, send as an array of strings. BCC recipients of the original message are never copied. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
            ),
            v.metadata({ examples: [['records@acme.com']] }),
          ),
        ),
        html: v.optional(
          v.pipe(
            v.string(),
            v.description('The HTML body of the reply.'),
            v.metadata({ examples: ['<p>Refund issued for order 1041.</p>'] }),
          ),
        ),
        text: v.optional(
          v.pipe(
            v.string(),
            v.description('The plain-text body of the reply.'),
            v.metadata({ examples: ['Refund issued for order 1041.'] }),
          ),
        ),
        subject: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
            v.description(
              'The subject of the reply. Cannot be only whitespace or contain a line break. When omitted, the thread subject is used, prefixed with `Re:` if it does not already start with it.',
            ),
            v.metadata({ examples: ['Re: Refund for order 1041'] }),
          ),
        ),
        reply_all: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "Reply to everyone on the original message. For a message the inbox received, the reply goes to its `Reply-To` addresses, or to its sender when it has none, and copies the other addresses of its `To` header and its `cc` recipients in `cc`. For a message the inbox sent, the reply goes to that message's `Reply-To` addresses when they are not the inbox address, otherwise to its `to` recipients, and copies its `cc` recipients. The inbox address is always excluded, and duplicates are removed.",
          ),
          v.metadata({ examples: [false] }),
        ),
        attachments: v.optional(
          v.pipe(
            v.nullable(v.array(AttachmentSchema)),
            v.description(
              'Files to attach, as on `POST /emails`. Each one needs `content` or `path`. The `content` of all files can total at most 25 MB. A `path` file does not count toward the 25 MB, because it is fetched when the email is sent. An empty file, a blocked file type, a `path` that does not start with `http` or that starts with `http://localhost:`, or a `content_type` that is not a valid MIME type returns a 422. Other `path` problems fail the email when it is sent, not the request.',
            ),
          ),
        ),
        headers: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), v.string())),
            v.description(
              'Custom headers to add to the email. The `In-Reply-To`, `References` and `Reply-To` headers are set by Resend and cannot be set here. Sending one of them, in any letter case, returns a 422. Header names cannot be empty, and names and values cannot contain line breaks or null characters, or the request returns a 422. `null` means no custom headers.',
            ),
            v.metadata({ examples: [{ 'X-Ticket-Id': '4821' }] }),
          ),
        ),
      }),
    )
    .output(ReplyInboxThreadEmailResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInboxesInboxIdThreadsThreadIdEmailsEmailIdForward: t.procedure
    .input(
      v.object({
        inbox_id: v.string(),
        thread_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        email_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        to: v.pipe(
          v.union([v.string(), v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(50))]),
          v.description(
            'Recipient email address. For multiple addresses, send as an array of strings. Must name at least one address. `to`, `cc` and `bcc` combined cannot exceed 50 recipients. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
          ),
          v.metadata({ examples: [['colleague@example.org']] }),
        ),
        cc: v.optional(
          v.pipe(
            v.union([v.string(), v.pipe(v.array(v.string()), v.maxLength(50)), v.null()]),
            v.description(
              'CC recipient email address. For multiple addresses, send as an array of strings. Counts toward the 50-recipient limit. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
            ),
            v.metadata({ examples: [['billing@acme.com']] }),
          ),
        ),
        bcc: v.optional(
          v.pipe(
            v.union([v.string(), v.pipe(v.array(v.string()), v.maxLength(50)), v.null()]),
            v.description(
              'BCC recipient email address. For multiple addresses, send as an array of strings. Counts toward the 50-recipient limit. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
            ),
            v.metadata({ examples: [['records@acme.com']] }),
          ),
        ),
        html: v.optional(
          v.pipe(
            v.string(),
            v.description('An HTML note sent above the quoted original.'),
            v.metadata({ examples: ['<p>Flagging this refund request for you.</p>'] }),
          ),
        ),
        text: v.optional(
          v.pipe(
            v.string(),
            v.description('A plain-text note sent above the quoted original.'),
            v.metadata({ examples: ['Flagging this refund request for you.'] }),
          ),
        ),
        subject: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
            v.description(
              'The subject of the forward. Cannot be only whitespace or contain a line break. When omitted, the thread subject is used, prefixed with `Fwd:` if it does not already start with it.',
            ),
            v.metadata({ examples: ['Fwd: Refund for order 1041'] }),
          ),
        ),
        attachments: v.optional(
          v.pipe(
            v.nullable(v.array(AttachmentSchema)),
            v.description(
              'Files to attach, as on `POST /emails`. Each one needs `content` or `path`. They share one limit with the attachments of the original message, which the forward also sends. Together they can have at most 25 MB of `content`. A `path` file does not count toward the 25 MB, because it is fetched when the email is sent. An empty file, a blocked file type, a `path` that does not start with `http` or that starts with `http://localhost:`, or a `content_type` that is not a valid MIME type returns a 422. Other `path` problems fail the email when it is sent, not the request.',
            ),
          ),
        ),
        headers: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), v.string())),
            v.description(
              'Custom headers to add to the email. The `In-Reply-To`, `References` and `Reply-To` headers are set by Resend and cannot be set here. Sending one of them, in any letter case, returns a 422. Header names cannot be empty, and names and values cannot contain line breaks or null characters, or the request returns a 422. `null` means no custom headers.',
            ),
            v.metadata({ examples: [{ 'X-Ticket-Id': '4821' }] }),
          ),
        ),
      }),
    )
    .output(ForwardInboxThreadEmailResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboxesInboxIdDrafts: t.procedure
    .input(
      v.object({
        inbox_id: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    )
    .output(ListInboxDraftsResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInboxesInboxIdDrafts: t.procedure
    .input(
      v.object({
        inbox_id: v.string(),
        to: v.optional(
          v.pipe(
            v.union([v.string(), v.pipe(v.array(v.string()), v.maxLength(50)), v.null()]),
            v.description(
              'The recipients. For multiple addresses, send an array of strings. Each value can include a friendly name, for example `Ada Lovelace <ada@example.org>`. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
            ),
            v.metadata({ examples: [['ada@example.org']] }),
          ),
        ),
        cc: v.optional(
          v.pipe(
            v.union([v.string(), v.pipe(v.array(v.string()), v.maxLength(50)), v.null()]),
            v.description(
              'The CC recipients. For multiple addresses, send an array of strings. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
            ),
          ),
        ),
        bcc: v.optional(
          v.pipe(
            v.union([v.string(), v.pipe(v.array(v.string()), v.maxLength(50)), v.null()]),
            v.description(
              'The BCC recipients. For multiple addresses, send an array of strings. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
            ),
          ),
        ),
        subject: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000))),
            v.description(
              'The subject. Max 2000 characters. A string that is only whitespace, or that contains a line break, is rejected.',
            ),
            v.metadata({ examples: ['Refund for order 1041'] }),
          ),
        ),
        html: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The HTML body.'),
            v.metadata({ examples: ['<p>Refund issued for order 1041.</p>'] }),
          ),
        ),
        text: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The plain text body.'),
            v.metadata({ examples: ['Refund issued for order 1041.'] }),
          ),
        ),
        attachments: v.optional(
          v.pipe(
            v.nullable(v.array(InboxDraftAttachmentInputSchema)),
            v.description(
              'Files to store on the draft. Each one needs a `filename` and either `content` or a `path` URL. A `path` file is downloaded when the request is made and stored on the draft. When both are sent, `path` is ignored. A `content_id` returns a 422. The files on a draft, downloaded ones included, can total at most 25 MB. A `path` that does not start with `http` or `https`, or that cannot be downloaded, returns a 422, and so does a request whose downloads take more than 20 seconds together. An empty file or a blocked file type returns a 422.',
            ),
          ),
        ),
        thread_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('The Thread ID to reply in. Must be sent with `reply_to_email_id`.'),
            v.metadata({ examples: ['4d8e2a1c-9b3f-4c6d-8a21-3e5f7c9c0d12'] }),
          ),
        ),
        reply_to_email_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'The Email ID to reply to, as returned in `data[].id` by the list thread emails endpoint. Must be sent with `thread_id`.',
            ),
            v.metadata({ examples: ['5b1a9f47-2c8d-4e6f-9a03-1d2e3f4a5b60'] }),
          ),
        ),
      }),
    )
    .output(CreateInboxDraftResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboxesInboxIdDraftsDraftId: t.procedure
    .input(
      v.object({
        inbox_id: v.string(),
        draft_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(InboxDraftSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInboxesInboxIdDraftsDraftId: t.procedure
    .input(
      v.object({
        inbox_id: v.string(),
        draft_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(RemoveInboxDraftResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchInboxesInboxIdDraftsDraftId: t.procedure
    .input(
      v.object({
        inbox_id: v.string(),
        draft_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        to: v.optional(
          v.pipe(
            v.union([v.string(), v.pipe(v.array(v.string()), v.maxLength(50)), v.null()]),
            v.description(
              'The recipients. For multiple addresses, send an array of strings. Each value can include a friendly name. Pass `null` to clear. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
            ),
            v.metadata({ examples: [['ada@example.org']] }),
          ),
        ),
        cc: v.optional(
          v.pipe(
            v.union([v.string(), v.pipe(v.array(v.string()), v.maxLength(50)), v.null()]),
            v.description(
              'The CC recipients. Pass `null` or `[]` to clear. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
            ),
          ),
        ),
        bcc: v.optional(
          v.pipe(
            v.union([v.string(), v.pipe(v.array(v.string()), v.maxLength(50)), v.null()]),
            v.description(
              'The BCC recipients. Pass `null` or `[]` to clear. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
            ),
          ),
        ),
        subject: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000))),
            v.description(
              'The subject. Max 2000 characters. Cannot be only whitespace or contain a line break. Pass `null` to clear.',
            ),
            v.metadata({ examples: ['Refund issued for order 1041'] }),
          ),
        ),
        html: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The HTML body. Pass `null` to clear.')),
        ),
        text: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The plain text body. Pass `null` to clear.'),
          ),
        ),
        attachments: v.optional(
          v.pipe(
            v.nullable(v.array(InboxDraftAttachmentInputSchema)),
            v.description(
              'Files to store on the draft. Each one needs a `filename` and either `content` or a `path` URL. A `path` file is downloaded when the request is made and stored on the draft. When both are sent, `path` is ignored. A `content_id` returns a 422. The files on a draft, downloaded ones included, can total at most 25 MB. A `path` that does not start with `http` or `https`, or that cannot be downloaded, returns a 422, and so does a request whose downloads take more than 20 seconds together. An empty file or a blocked file type returns a 422. Sending the field replaces every attachment on the draft. Send `[]` to remove them all. `null` also removes them all.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateInboxDraftResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInboxesInboxIdDraftsDraftIdSend: t.procedure
    .input(
      v.object({
        inbox_id: v.string(),
        draft_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        headers: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), v.string())),
            v.description(
              'Custom headers to add to the email. The `In-Reply-To`, `References` and `Reply-To` headers are set by Resend and cannot be set here. Sending one of them, in any letter case, returns a 422. Header names cannot be empty, and names and values cannot contain line breaks or null characters, or the request returns a 422. `null` means no custom headers.',
            ),
            v.metadata({ examples: [{ 'X-Ticket-Id': '4821' }] }),
          ),
        ),
      }),
    )
    .output(SendInboxDraftResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
