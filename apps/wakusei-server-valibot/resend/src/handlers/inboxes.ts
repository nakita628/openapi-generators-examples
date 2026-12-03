import { os } from '@orpc/server'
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

export const getInboxes = os
  .route({
    method: 'GET',
    path: '/inboxes',
    tags: ['Inboxes'],
    summary: 'Retrieve a list of inboxes',
    description:
      'Returns the inboxes of the team, newest first. The list items carry fewer fields than a single inbox. Retrieve an inbox to get all its fields. The `after` and `before` cursors take an inbox ID, and only one of them can be passed, or the request returns a 422. A value that is not a UUID returns a 422, and an unknown ID returns a 404.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      after: v.optional(v.string()),
      before: v.optional(v.string()),
    }),
  )
  .output(ListInboxesResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInboxes = os
  .route({
    method: 'POST',
    path: '/inboxes',
    tags: ['Inboxes'],
    summary: 'Create an inbox',
    description:
      'Creates an inbox that sends and receives email at an address on one of your domains. The domain must belong to the team. Without `forwarding`, the domain must have receiving enabled, with DKIM and SPF verified and the inbound MX record verified or pending. With `forwarding` set to `true`, the domain only needs DKIM and SPF verified for sending, and Resend generates a `receiving_address` on the team inbound domain, and a team without an inbound domain gets a 422. A domain that does not meet these rules returns a 422 validation_error. An address or receiving address that is already in use returns a 409. A team that has reached the inbox limit of its plan returns a 403 validation_error. A blocked account returns a 451.',
    successStatus: 201,
  })
  .input(CreateInboxOptionsSchema)
  .output(CreateInboxResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInboxesInboxId = os
  .route({
    method: 'GET',
    path: '/inboxes/{inbox_id}',
    tags: ['Inboxes'],
    summary: 'Retrieve a single inbox by ID or email address',
  })
  .input(v.object({ inbox_id: v.string() }))
  .output(InboxSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteInboxesInboxId = os
  .route({
    method: 'DELETE',
    path: '/inboxes/{inbox_id}',
    tags: ['Inboxes'],
    summary: 'Remove an existing inbox by ID or email address',
    description:
      'Removes the inbox. An inbox that does not exist or was already removed returns a 404 not_found.',
  })
  .input(v.object({ inbox_id: v.string() }))
  .output(RemoveInboxResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchInboxesInboxId = os
  .route({
    method: 'PATCH',
    path: '/inboxes/{inbox_id}',
    tags: ['Inboxes'],
    summary: 'Update an existing inbox by ID or email address',
    description:
      'Updates the internal name of the inbox or the name recipients see when mail is sent from it. At least one of `name` or `from_name` is required.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInboxesInboxIdAgent = os
  .route({
    method: 'GET',
    path: '/inboxes/{inbox_id}/agent',
    tags: ['Inboxes'],
    summary: 'Retrieve the agent settings for an inbox',
    description:
      'Returns the agent settings of the inbox. An inbox without a configured agent returns empty settings: `instructions` and `tone` are null and `actions` is an empty array.',
  })
  .input(v.object({ inbox_id: v.string() }))
  .output(InboxAgentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchInboxesInboxIdAgent = os
  .route({
    method: 'PATCH',
    path: '/inboxes/{inbox_id}/agent',
    tags: ['Inboxes'],
    summary: 'Update the agent settings for an inbox',
    description:
      'Updates the agent settings of the inbox. The agent is created when the inbox has none. Omitted fields keep their current value.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInboxesInboxIdLabels = os
  .route({
    method: 'GET',
    path: '/inboxes/{inbox_id}/labels',
    tags: ['Inboxes'],
    summary: 'Retrieve a list of inbox labels',
    description: 'Returns every label on the inbox, oldest first. The list is not paginated.',
  })
  .input(v.object({ inbox_id: v.string() }))
  .output(ListInboxLabelsResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInboxesInboxIdLabels = os
  .route({
    method: 'POST',
    path: '/inboxes/{inbox_id}/labels',
    tags: ['Inboxes'],
    summary: 'Create a label on an inbox',
    description:
      'A label is a named, colored tag that belongs to one inbox. An inbox can have at most 100 labels. Label names are unique per inbox, compared without case. A duplicate name or a full inbox returns a 422 validation_error.',
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteInboxesInboxIdLabelsLabelId = os
  .route({
    method: 'DELETE',
    path: '/inboxes/{inbox_id}/labels/{label_id}',
    tags: ['Inboxes'],
    summary: 'Remove an existing inbox label',
    description: 'Deletes the label and removes it from every thread that carries it.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchInboxesInboxIdLabelsLabelId = os
  .route({
    method: 'PATCH',
    path: '/inboxes/{inbox_id}/labels/{label_id}',
    tags: ['Inboxes'],
    summary: 'Update an existing inbox label',
    description:
      'Renames or recolors a label. Omitted fields keep their current value. A new name must not match another label on the inbox, compared without case, or the request returns a 422 validation_error.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInboxesInboxIdThreads = os
  .route({
    method: 'GET',
    path: '/inboxes/{inbox_id}/threads',
    tags: ['Inboxes'],
    summary: 'Retrieve a list of inbox threads',
    description:
      'Returns the threads in an inbox, most recently active first. A thread is a conversation made up of one or more emails. The `after` and `before` cursors take a thread ID, and only one of them can be passed. A cursor that is not a UUID, such as a date, returns a 422 validation_error. A cursor thread that is not in the selected folders returns a 404. To find threads by text, sender, recipient, attachment, or date, use the search threads endpoint.',
  })
  .input(
    v.object({
      inbox_id: v.string(),
      folders: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['inbox', 'archive', 'spam', 'sent', 'trash'])),
        ),
      ),
      labels: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      read: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      after: v.optional(v.string()),
      before: v.optional(v.string()),
    }),
  )
  .output(ListInboxThreadsResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInboxesInboxIdThreadsSearch = os
  .route({
    method: 'GET',
    path: '/inboxes/{inbox_id}/threads/search',
    tags: ['Inboxes'],
    summary: 'Search the threads of an inbox',
    description:
      'Finds threads by the text of their emails, who sent or received them, whether they have attachments, and their dates. Results are ordered by latest activity, newest first, and paginate like the list threads endpoint, so a cursor that is not a thread ID returns a 422. Search can be up to about a minute behind new emails. Different parameters combine, so a thread must match all of them. `folders`, `labels`, and `read` apply to the thread. `query`, `from`, `to`, `cc`, `bcc`, `has_attachment`, `start_date`, and `end_date` must all match the same email in the thread. When any of these email filters is set, the matching email must itself be in one of `folders`. For `sent`, that means an email the inbox sent. When more than 10,000 threads match, search covers the 10,000 with the newest matching email.',
  })
  .input(
    v.object({
      inbox_id: v.string(),
      query: v.optional(v.pipe(v.string(), v.maxCodePoints(256))),
      from: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.maxLength(20),
        ),
      ),
      to: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.maxLength(20),
        ),
      ),
      cc: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.maxLength(20),
        ),
      ),
      bcc: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.maxLength(20),
        ),
      ),
      has_attachment: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      start_date: v.optional(v.string()),
      end_date: v.optional(v.string()),
      folders: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['inbox', 'archive', 'spam', 'sent', 'trash'])),
        ),
      ),
      labels: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      read: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      after: v.optional(v.string()),
      before: v.optional(v.string()),
    }),
  )
  .output(SearchInboxThreadsResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInboxesInboxIdThreadsThreadId = os
  .route({
    method: 'GET',
    path: '/inboxes/{inbox_id}/threads/{thread_id}',
    tags: ['Inboxes'],
    summary: 'Retrieve a single inbox thread',
    description:
      'Returns the thread summary. The emails in the thread are listed with the list thread emails endpoint.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteInboxesInboxIdThreadsThreadId = os
  .route({
    method: 'DELETE',
    path: '/inboxes/{inbox_id}/threads/{thread_id}',
    tags: ['Inboxes'],
    summary: 'Remove an existing inbox thread',
    description:
      'Moves the thread to `trash` and schedules it for deletion in 30 days. This is reversible. To restore the thread, update its `folder` to `inbox`, `archive`, or `spam`, which also clears the deletion deadline.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchInboxesInboxIdThreadsThreadId = os
  .route({
    method: 'PATCH',
    path: '/inboxes/{inbox_id}/threads/{thread_id}',
    tags: ['Inboxes'],
    summary: 'Update an existing inbox thread',
    description:
      'Marks a thread read or unread, or moves it to a folder. At least one of `read` or `folder` is required. To change the labels of a thread, use the add, set, and remove thread labels endpoints. This endpoint ignores the removed `add_label_ids` and `remove_label_ids` fields, so a body with only those fields returns a 422 validation_error. Moving a thread out of `trash` restores it and clears its deletion deadline. The changes apply in this order: `read`, then `folder`. They are not atomic.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInboxesInboxIdThreadsThreadIdLabels = os
  .route({
    method: 'POST',
    path: '/inboxes/{inbox_id}/threads/{thread_id}/labels',
    tags: ['Inboxes'],
    summary: 'Add labels to an inbox thread',
    description:
      'Applies one or more labels to the thread. Labels already on the thread stay on it. The response lists every label on the thread after the change. A label ID that is not a label of the inbox returns a 404 `Label not found.`, and nothing changes. A thread that does not exist in the inbox returns a 404 `Thread not found.`. To replace the labels of the thread, use the set thread labels endpoint.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInboxesInboxIdThreadsThreadIdLabels = os
  .route({
    method: 'PUT',
    path: '/inboxes/{inbox_id}/threads/{thread_id}/labels',
    tags: ['Inboxes'],
    summary: 'Set the labels of an inbox thread',
    description:
      'Replaces every label on the thread with the given labels, in one atomic change. Labels on the thread that are not in the list are taken off it. The labels themselves are kept. An empty array takes every label off the thread. The response lists every label on the thread after the change. A label ID that is not a label of the inbox returns a 404 `Label not found.`, and nothing changes. A thread that does not exist in the inbox returns a 404 `Thread not found.`.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteInboxesInboxIdThreadsThreadIdLabelsLabelId = os
  .route({
    method: 'DELETE',
    path: '/inboxes/{inbox_id}/threads/{thread_id}/labels/{label_id}',
    tags: ['Inboxes'],
    summary: 'Remove a label from an inbox thread',
    description:
      'Takes one label off the thread. The label itself is kept, and stays on every other thread that carries it. To delete the label, use the remove inbox label endpoint. The response lists every label on the thread after the change. A label that is not on the thread returns a 200 with the current labels. A label ID that is not a label of the inbox returns a 404 `Label not found.`. A thread that does not exist in the inbox returns a 404 `Thread not found.`.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInboxesInboxIdThreadsThreadIdEmails = os
  .route({
    method: 'GET',
    path: '/inboxes/{inbox_id}/threads/{thread_id}/emails',
    tags: ['Inboxes'],
    summary: 'Retrieve a list of thread emails',
    description:
      'Returns the messages of a thread, oldest first. Pass the `id` of the last message as `after` to get the next, newer page. Pass the `id` of the first message as `before` to get the previous, older page. Passing both `after` and `before`, or a cursor that is not a UUID, returns a 422. A cursor that is not a message of the thread returns a 404.',
  })
  .input(
    v.object({
      inbox_id: v.string(),
      thread_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      after: v.optional(v.string()),
      before: v.optional(v.string()),
    }),
  )
  .output(ListInboxThreadEmailsResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInboxesInboxIdThreadsThreadIdEmailsEmailId = os
  .route({
    method: 'GET',
    path: '/inboxes/{inbox_id}/threads/{thread_id}/emails/{email_id}',
    tags: ['Inboxes'],
    summary: 'Retrieve a single thread email',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInboxesInboxIdThreadsThreadIdEmailsEmailIdReply = os
  .route({
    method: 'POST',
    path: '/inboxes/{inbox_id}/threads/{thread_id}/emails/{email_id}/reply',
    tags: ['Inboxes'],
    summary: 'Reply to a thread email',
    description:
      "Sends a reply from the inbox address right away, with no stored draft. The `to` recipients come from the message you reply to. For a message the inbox received, the reply goes to its `Reply-To` addresses, or to its sender when it has no `Reply-To`. For a message the inbox sent, the reply goes to that message's `to` recipients. Set `reply_all` to also copy the other recipients of the message. The reply threads under the message through the `In-Reply-To` and `References` headers. When no recipient can be found for the reply, the request returns a 422. The whole email, encoded, can be at most 40 MB, or the request returns a 422.",
  })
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
      reply_all: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "Reply to everyone on the original message. For a message the inbox received, the reply goes to its `Reply-To` addresses, or to its sender when it has none, and copies the other addresses of its `To` header and its `cc` recipients in `cc`. For a message the inbox sent, the reply goes to that message's `Reply-To` addresses when they are not the inbox address, otherwise to its `to` recipients, and copies its `cc` recipients. The inbox address is always excluded, and duplicates are removed.",
          ),
          v.metadata({ examples: [false] }),
        ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInboxesInboxIdThreadsThreadIdEmailsEmailIdForward = os
  .route({
    method: 'POST',
    path: '/inboxes/{inbox_id}/threads/{thread_id}/emails/{email_id}/forward',
    tags: ['Inboxes'],
    summary: 'Forward a thread email',
    description:
      'Forwards a message from the inbox address right away, with no stored draft. The original message is quoted under a forwarded-message banner, below the optional `html` or `text` note. The attachments of the original message are sent with the forward, together with any `attachments` you add. The request returns a 422 when they exceed 25 MB of `content` in total. An original attachment that was sent from a URL (`path`) cannot be forwarded, and the request returns a 422. The whole email, encoded, can be at most 40 MB, or the request returns a 422.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInboxesInboxIdDrafts = os
  .route({
    method: 'GET',
    path: '/inboxes/{inbox_id}/drafts',
    tags: ['Inboxes'],
    summary: 'Retrieve a list of drafts',
    description:
      'Returns the unsent drafts on the inbox, most recently updated first. The `after` and `before` cursors take a Draft ID from the current page, and only one of them can be passed. A cursor that is not a UUID, or both cursors together, return a 422. A cursor that is not an unsent draft on this inbox returns a 404.',
  })
  .input(
    v.object({
      inbox_id: v.string(),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      after: v.optional(v.string()),
      before: v.optional(v.string()),
    }),
  )
  .output(ListInboxDraftsResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInboxesInboxIdDrafts = os
  .route({
    method: 'POST',
    path: '/inboxes/{inbox_id}/drafts',
    tags: ['Inboxes'],
    summary: 'Create a draft',
    description:
      "Creates an unsent draft on the inbox. Omit `thread_id` and `reply_to_email_id` for a draft that starts a new thread. Pass both together for a reply draft in an existing thread. A reply draft without `to` is addressed to the sender of the email it replies to, or to its Reply-To when set. For an email the inbox sent, it defaults to that email's `to` recipients. Send `to: []` to leave it empty. At least one of `to`, `cc`, `bcc`, `subject`, `text`, `html` or `attachments` must be non-empty. The combined recipients of `to`, `cc` and `bcc` cannot exceed 50. Attachments are stored on the draft, so a `path` file is downloaded when the request is made. Returns 201 for a new draft. Only one unsent reply draft can target an email, so a reply draft request for an email that already has one returns 200 with the ID of the existing draft. An unknown `thread_id`, or a `reply_to_email_id` that is not in that thread, returns a 404. That request ignores every other field, except `attachments`, which replaces the attachments of the existing draft when sent. A reply draft created without `subject` stores an empty subject. When it is sent, it takes the thread subject, prefixed with `Re:` when it does not already start with it.",
    successDescription:
      'The reply draft for this email already exists. The response holds the ID of the existing draft, and the request fields other than `attachments` are not applied.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInboxesInboxIdDraftsDraftId = os
  .route({
    method: 'GET',
    path: '/inboxes/{inbox_id}/drafts/{draft_id}',
    tags: ['Inboxes'],
    summary: 'Retrieve a single draft',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteInboxesInboxIdDraftsDraftId = os
  .route({
    method: 'DELETE',
    path: '/inboxes/{inbox_id}/drafts/{draft_id}',
    tags: ['Inboxes'],
    summary: 'Remove an existing draft',
    description:
      'Discards an unsent draft. A draft that was already sent, or that changed during the request, returns a 409.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchInboxesInboxIdDraftsDraftId = os
  .route({
    method: 'PATCH',
    path: '/inboxes/{inbox_id}/drafts/{draft_id}',
    tags: ['Inboxes'],
    summary: 'Update an existing draft',
    description:
      'Updates the content of an unsent draft. Omitted fields are left unchanged. Send at least one of `to`, `cc`, `bcc`, `subject`, `text`, `html` or `attachments`. Sending `attachments` replaces every attachment on the draft. A request that sets `text` or `html` replaces the whole body. The body part you omit from that request becomes `null`. The merged draft must still contain at least one non-empty field, and its combined recipients cannot exceed 50. A draft that was already sent, or that changed during the request, returns a 409. The response holds only the Draft ID. Retrieve the draft to read its content.',
  })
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
        v.pipe(v.nullable(v.string()), v.description('The plain text body. Pass `null` to clear.')),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInboxesInboxIdDraftsDraftIdSend = os
  .route({
    method: 'POST',
    path: '/inboxes/{inbox_id}/drafts/{draft_id}/send',
    tags: ['Inboxes'],
    summary: 'Send a draft',
    description:
      'Sends the draft from the inbox address. A reply draft is sent in its thread. A draft without a thread starts a new thread. The draft must have at least one `to` recipient and `html` or `text`, or the request returns a 422. A standalone draft also needs a non-empty `subject`. A reply draft with an empty `subject` is sent with the thread subject, prefixed with `Re:` when it does not already start with it. A draft that was already sent returns a 409. The request body is optional and takes only `headers`. The whole email, encoded, can be at most 40 MB, or the request returns a 422.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
