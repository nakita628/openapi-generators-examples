import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AutoForwardingSchema,
  CseIdentitySchema,
  CseKeyPairSchema,
  CsePrivateKeyMetadataSchema,
  DelegateSchema,
  DraftSchema,
  FilterActionSchema,
  FilterCriteriaSchema,
  FilterSchema,
  ForwardingAddressSchema,
  ImapSettingsSchema,
  LabelColorSchema,
  LabelSchema,
  LanguageSettingsSchema,
  ListCseIdentitiesResponseSchema,
  ListCseKeyPairsResponseSchema,
  ListDelegatesResponseSchema,
  ListDraftsResponseSchema,
  ListFiltersResponseSchema,
  ListForwardingAddressesResponseSchema,
  ListHistoryResponseSchema,
  ListLabelsResponseSchema,
  ListMessagesResponseSchema,
  ListSendAsResponseSchema,
  ListSmimeInfoResponseSchema,
  ListThreadsResponseSchema,
  MessagePartBodySchema,
  MessageSchema,
  PopSettingsSchema,
  ProfileSchema,
  SendAsSchema,
  SignAndEncryptKeyPairsSchema,
  SmimeInfoSchema,
  SmtpMsaSchema,
  ThreadSchema,
  VacationSettingsSchema,
  WatchResponseSchema,
} from '../components'

export const getGmailV1UsersUserIdDrafts = os
  .route({
    method: 'GET',
    path: '/gmail/v1/users/{userId}/drafts',
    tags: ['users'],
    description: "Lists the drafts in the user's mailbox.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'includeSpamTrash?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
      'q?': type('string'),
    }),
  )
  .output(ListDraftsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGmailV1UsersUserIdDrafts = os
  .route({
    method: 'POST',
    path: '/gmail/v1/users/{userId}/drafts',
    tags: ['users'],
    description: 'Creates a new draft with the `DRAFT` label.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(DraftSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGmailV1UsersUserIdDraftsSend = os
  .route({
    method: 'POST',
    path: '/gmail/v1/users/{userId}/drafts/send',
    tags: ['users'],
    description:
      'Sends the specified, existing draft to the recipients in the `To`, `Cc`, and `Bcc` headers.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(MessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGmailV1UsersUserIdDraftsId = os
  .route({
    method: 'GET',
    path: '/gmail/v1/users/{userId}/drafts/{id}',
    tags: ['users'],
    description: 'Gets the specified draft.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      id: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'format?': type("'minimal' | 'full' | 'raw' | 'metadata'"),
    }),
  )
  .output(DraftSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putGmailV1UsersUserIdDraftsId = os
  .route({
    method: 'PUT',
    path: '/gmail/v1/users/{userId}/drafts/{id}',
    tags: ['users'],
    description: "Replaces a draft's content.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      id: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(DraftSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGmailV1UsersUserIdDraftsId = os
  .route({
    method: 'DELETE',
    path: '/gmail/v1/users/{userId}/drafts/{id}',
    tags: ['users'],
    description:
      'Immediately and permanently deletes the specified draft. Does not simply trash it.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      id: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGmailV1UsersUserIdHistory = os
  .route({
    method: 'GET',
    path: '/gmail/v1/users/{userId}/history',
    tags: ['users'],
    description:
      'Lists the history of all changes to the given mailbox. History results are returned in chronological order (increasing `historyId`).',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'historyTypes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'messageAdded' | 'messageDeleted' | 'labelAdded' | 'labelRemoved'").array(),
      ),
      'labelId?': type('string'),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
      'startHistoryId?': type('string'),
    }),
  )
  .output(ListHistoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGmailV1UsersUserIdLabels = os
  .route({
    method: 'GET',
    path: '/gmail/v1/users/{userId}/labels',
    tags: ['users'],
    description: "Lists all labels in the user's mailbox.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(ListLabelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGmailV1UsersUserIdLabels = os
  .route({
    method: 'POST',
    path: '/gmail/v1/users/{userId}/labels',
    tags: ['users'],
    description: 'Creates a new label.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'color?': LabelColorSchema,
      'id?': type('string').describe('The immutable ID of the label.'),
      'labelListVisibility?': type("'labelShow' | 'labelShowIfUnread' | 'labelHide'").describe(
        'The visibility of the label in the label list in the Gmail web interface.',
      ),
      'messageListVisibility?': type("'show' | 'hide'").describe(
        'The visibility of messages with this label in the message list in the Gmail web interface.',
      ),
      'messagesTotal?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('The total number of messages with the label.'),
      'messagesUnread?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('The number of unread messages with the label.'),
      'name?': type('string').describe('The display name of the label.'),
      'threadsTotal?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('The total number of threads with the label.'),
      'threadsUnread?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('The number of unread threads with the label.'),
      'type?': type("'system' | 'user'").describe(
        'The owner type for the label. User labels are created by the user and can be modified and deleted by the user and can be applied to any message or thread. System labels are internally created and cannot be added, modified, or deleted. System labels may be able to be applied to or removed from messages and threads under some circumstances but this is not guaranteed. For example, users can apply and remove the `INBOX` and `UNREAD` labels from messages and threads, but cannot apply or remove the `DRAFTS` or `SENT` labels from messages or threads.',
      ),
    }),
  )
  .output(LabelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGmailV1UsersUserIdLabelsId = os
  .route({
    method: 'GET',
    path: '/gmail/v1/users/{userId}/labels/{id}',
    tags: ['users'],
    description: 'Gets the specified label.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      id: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(LabelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putGmailV1UsersUserIdLabelsId = os
  .route({
    method: 'PUT',
    path: '/gmail/v1/users/{userId}/labels/{id}',
    tags: ['users'],
    description: 'Updates the specified label.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      id: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'color?': LabelColorSchema,
      'labelListVisibility?': type("'labelShow' | 'labelShowIfUnread' | 'labelHide'").describe(
        'The visibility of the label in the label list in the Gmail web interface.',
      ),
      'messageListVisibility?': type("'show' | 'hide'").describe(
        'The visibility of messages with this label in the message list in the Gmail web interface.',
      ),
      'messagesTotal?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('The total number of messages with the label.'),
      'messagesUnread?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('The number of unread messages with the label.'),
      'name?': type('string').describe('The display name of the label.'),
      'threadsTotal?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('The total number of threads with the label.'),
      'threadsUnread?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('The number of unread threads with the label.'),
      'type?': type("'system' | 'user'").describe(
        'The owner type for the label. User labels are created by the user and can be modified and deleted by the user and can be applied to any message or thread. System labels are internally created and cannot be added, modified, or deleted. System labels may be able to be applied to or removed from messages and threads under some circumstances but this is not guaranteed. For example, users can apply and remove the `INBOX` and `UNREAD` labels from messages and threads, but cannot apply or remove the `DRAFTS` or `SENT` labels from messages or threads.',
      ),
    }),
  )
  .output(LabelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGmailV1UsersUserIdLabelsId = os
  .route({
    method: 'DELETE',
    path: '/gmail/v1/users/{userId}/labels/{id}',
    tags: ['users'],
    description:
      'Immediately and permanently deletes the specified label and removes it from any messages and threads that it is applied to.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      id: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchGmailV1UsersUserIdLabelsId = os
  .route({
    method: 'PATCH',
    path: '/gmail/v1/users/{userId}/labels/{id}',
    tags: ['users'],
    description: 'Patch the specified label.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      id: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'color?': LabelColorSchema,
      'labelListVisibility?': type("'labelShow' | 'labelShowIfUnread' | 'labelHide'").describe(
        'The visibility of the label in the label list in the Gmail web interface.',
      ),
      'messageListVisibility?': type("'show' | 'hide'").describe(
        'The visibility of messages with this label in the message list in the Gmail web interface.',
      ),
      'messagesTotal?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('The total number of messages with the label.'),
      'messagesUnread?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('The number of unread messages with the label.'),
      'name?': type('string').describe('The display name of the label.'),
      'threadsTotal?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('The total number of threads with the label.'),
      'threadsUnread?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('The number of unread threads with the label.'),
      'type?': type("'system' | 'user'").describe(
        'The owner type for the label. User labels are created by the user and can be modified and deleted by the user and can be applied to any message or thread. System labels are internally created and cannot be added, modified, or deleted. System labels may be able to be applied to or removed from messages and threads under some circumstances but this is not guaranteed. For example, users can apply and remove the `INBOX` and `UNREAD` labels from messages and threads, but cannot apply or remove the `DRAFTS` or `SENT` labels from messages or threads.',
      ),
    }),
  )
  .output(LabelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGmailV1UsersUserIdMessages = os
  .route({
    method: 'GET',
    path: '/gmail/v1/users/{userId}/messages',
    tags: ['users'],
    description: "Lists the messages in the user's mailbox.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'includeSpamTrash?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'labelIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
      'q?': type('string'),
    }),
  )
  .output(ListMessagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGmailV1UsersUserIdMessages = os
  .route({
    method: 'POST',
    path: '/gmail/v1/users/{userId}/messages',
    tags: ['users'],
    description:
      "Directly inserts a message into only this user's mailbox similar to `IMAP APPEND`, bypassing most scanning and classification. Does not send a message.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'internalDateSource?': type("'receivedTime' | 'dateHeader'"),
    }),
  )
  .output(MessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGmailV1UsersUserIdMessagesBatchDelete = os
  .route({
    method: 'POST',
    path: '/gmail/v1/users/{userId}/messages/batchDelete',
    tags: ['users'],
    description:
      'Deletes many messages by message ID. Provides no guarantees that messages were not already deleted or even existed at all.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'ids?': type('string[]').describe('The IDs of the messages to delete.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGmailV1UsersUserIdMessagesBatchModify = os
  .route({
    method: 'POST',
    path: '/gmail/v1/users/{userId}/messages/batchModify',
    tags: ['users'],
    description: 'Modifies the labels on the specified messages.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'addLabelIds?': type('string[]').describe('A list of label IDs to add to messages.'),
      'ids?': type('string[]').describe(
        'The IDs of the messages to modify. There is a limit of 1000 ids per request.',
      ),
      'removeLabelIds?': type('string[]').describe('A list of label IDs to remove from messages.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGmailV1UsersUserIdMessagesImport = os
  .route({
    method: 'POST',
    path: '/gmail/v1/users/{userId}/messages/import',
    tags: ['users'],
    description:
      "Imports a message into only this user's mailbox, with standard email delivery scanning and classification similar to receiving via SMTP. This method doesn't perform SPF checks, so it might not work for some spam messages, such as those attempting to perform domain spoofing. This method does not send a message.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'internalDateSource?': type("'receivedTime' | 'dateHeader'"),
      'neverMarkSpam?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'processForCalendar?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(MessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGmailV1UsersUserIdMessagesSend = os
  .route({
    method: 'POST',
    path: '/gmail/v1/users/{userId}/messages/send',
    tags: ['users'],
    description:
      'Sends the specified message to the recipients in the `To`, `Cc`, and `Bcc` headers. For example usage, see [Sending email](https://developers.google.com/gmail/api/guides/sending).',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(MessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGmailV1UsersUserIdMessagesId = os
  .route({
    method: 'GET',
    path: '/gmail/v1/users/{userId}/messages/{id}',
    tags: ['users'],
    description: 'Gets the specified message.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      id: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'format?': type("'minimal' | 'full' | 'raw' | 'metadata'"),
      'metadataHeaders?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(MessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGmailV1UsersUserIdMessagesId = os
  .route({
    method: 'DELETE',
    path: '/gmail/v1/users/{userId}/messages/{id}',
    tags: ['users'],
    description:
      'Immediately and permanently deletes the specified message. This operation cannot be undone. Prefer `messages.trash` instead.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      id: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGmailV1UsersUserIdMessagesIdModify = os
  .route({
    method: 'POST',
    path: '/gmail/v1/users/{userId}/messages/{id}/modify',
    tags: ['users'],
    description: 'Modifies the labels on the specified message.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      id: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'addLabelIds?': type('string[]').describe(
        'A list of IDs of labels to add to this message. You can add up to 100 labels with each update.',
      ),
      'removeLabelIds?': type('string[]').describe(
        'A list IDs of labels to remove from this message. You can remove up to 100 labels with each update.',
      ),
    }),
  )
  .output(MessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGmailV1UsersUserIdMessagesIdTrash = os
  .route({
    method: 'POST',
    path: '/gmail/v1/users/{userId}/messages/{id}/trash',
    tags: ['users'],
    description: 'Moves the specified message to the trash.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      id: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(MessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGmailV1UsersUserIdMessagesIdUntrash = os
  .route({
    method: 'POST',
    path: '/gmail/v1/users/{userId}/messages/{id}/untrash',
    tags: ['users'],
    description: 'Removes the specified message from the trash.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      id: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(MessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGmailV1UsersUserIdMessagesMessageIdAttachmentsId = os
  .route({
    method: 'GET',
    path: '/gmail/v1/users/{userId}/messages/{messageId}/attachments/{id}',
    tags: ['users'],
    description: 'Gets the specified message attachment.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      messageId: type('string'),
      id: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(MessagePartBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGmailV1UsersUserIdProfile = os
  .route({
    method: 'GET',
    path: '/gmail/v1/users/{userId}/profile',
    tags: ['users'],
    description: "Gets the current user's Gmail profile.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(ProfileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGmailV1UsersUserIdSettingsAutoForwarding = os
  .route({
    method: 'GET',
    path: '/gmail/v1/users/{userId}/settings/autoForwarding',
    tags: ['users'],
    description: 'Gets the auto-forwarding setting for the specified account.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(AutoForwardingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putGmailV1UsersUserIdSettingsAutoForwarding = os
  .route({
    method: 'PUT',
    path: '/gmail/v1/users/{userId}/settings/autoForwarding',
    tags: ['users'],
    description:
      'Updates the auto-forwarding setting for the specified account. A verified forwarding address must be specified when auto-forwarding is enabled. This method is only available to service account clients that have been delegated domain-wide authority.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'disposition?': type(
        "'dispositionUnspecified' | 'leaveInInbox' | 'archive' | 'trash' | 'markRead'",
      ).describe('The state that a message should be left in after it has been forwarded.'),
      'emailAddress?': type('string').describe(
        'Email address to which all incoming messages are forwarded. This email address must be a verified member of the forwarding addresses.',
      ),
      'enabled?': type('boolean').describe(
        'Whether all incoming mail is automatically forwarded to another address.',
      ),
    }),
  )
  .output(AutoForwardingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGmailV1UsersUserIdSettingsCseIdentities = os
  .route({
    method: 'GET',
    path: '/gmail/v1/users/{userId}/settings/cse/identities',
    tags: ['users'],
    description: 'Lists the client-side encrypted identities for an authenticated user.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListCseIdentitiesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGmailV1UsersUserIdSettingsCseIdentities = os
  .route({
    method: 'POST',
    path: '/gmail/v1/users/{userId}/settings/cse/identities',
    tags: ['users'],
    description:
      "Creates and configures a client-side encryption identity that's authorized to send mail from the user account. Google publishes the S/MIME certificate to a shared domain-wide directory so that people within a Google Workspace organization can encrypt and send mail to the identity.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'emailAddress?': type('string').describe(
        'The email address for the sending identity. The email address must be the primary email address of the authenticated user.',
      ),
      'primaryKeyPairId?': type('string').describe(
        'If a key pair is associated, the ID of the key pair, CseKeyPair.',
      ),
      'signAndEncryptKeyPairs?': SignAndEncryptKeyPairsSchema,
    }),
  )
  .output(CseIdentitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGmailV1UsersUserIdSettingsCseIdentitiesCseEmailAddress = os
  .route({
    method: 'GET',
    path: '/gmail/v1/users/{userId}/settings/cse/identities/{cseEmailAddress}',
    tags: ['users'],
    description: 'Retrieves a client-side encryption identity configuration.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      cseEmailAddress: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(CseIdentitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGmailV1UsersUserIdSettingsCseIdentitiesCseEmailAddress = os
  .route({
    method: 'DELETE',
    path: '/gmail/v1/users/{userId}/settings/cse/identities/{cseEmailAddress}',
    tags: ['users'],
    description:
      'Deletes a client-side encryption identity. The authenticated user can no longer use the identity to send encrypted messages. You cannot restore the identity after you delete it. Instead, use the CreateCseIdentity method to create another identity with the same configuration.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      cseEmailAddress: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchGmailV1UsersUserIdSettingsCseIdentitiesEmailAddress = os
  .route({
    method: 'PATCH',
    path: '/gmail/v1/users/{userId}/settings/cse/identities/{emailAddress}',
    tags: ['users'],
    description:
      "Associates a different key pair with an existing client-side encryption identity. The updated key pair must validate against Google's [S/MIME certificate profiles](https://support.google.com/a/answer/7300887).",
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      emailAddress: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'primaryKeyPairId?': type('string').describe(
        'If a key pair is associated, the ID of the key pair, CseKeyPair.',
      ),
      'signAndEncryptKeyPairs?': SignAndEncryptKeyPairsSchema,
    }),
  )
  .output(CseIdentitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGmailV1UsersUserIdSettingsCseKeypairs = os
  .route({
    method: 'GET',
    path: '/gmail/v1/users/{userId}/settings/cse/keypairs',
    tags: ['users'],
    description: 'Lists client-side encryption key pairs for an authenticated user.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListCseKeyPairsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGmailV1UsersUserIdSettingsCseKeypairs = os
  .route({
    method: 'POST',
    path: '/gmail/v1/users/{userId}/settings/cse/keypairs',
    tags: ['users'],
    description:
      'Creates and uploads a client-side encryption S/MIME public key certificate chain and private key metadata for the authenticated user.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'disableTime?': type('string').describe(
        "Output only. If a key pair is set to `DISABLED`, the time that the key pair's state changed from `ENABLED` to `DISABLED`. This field is present only when the key pair is in state `DISABLED`.",
      ),
      'enablementState?': type("'stateUnspecified' | 'enabled' | 'disabled'").describe(
        'Output only. The current state of the key pair.',
      ),
      'keyPairId?': type('string').describe(
        'Output only. The immutable ID for the client-side encryption S/MIME key pair.',
      ),
      'pem?': type('string').describe(
        'Output only. The public key and its certificate chain, in [PEM](https://en.wikipedia.org/wiki/Privacy-Enhanced_Mail) format.',
      ),
      'pkcs7?': type('string').describe(
        'Input only. The public key and its certificate chain. The chain must be in [PKCS#7](https://en.wikipedia.org/wiki/PKCS_7) format and use PEM encoding and ASCII armor.',
      ),
      'privateKeyMetadata?': type(CsePrivateKeyMetadataSchema)
        .array()
        .describe("Metadata for instances of this key pair's private key."),
      'subjectEmailAddresses?': type('string[]').describe(
        'Output only. The email address identities that are specified on the leaf certificate.',
      ),
    }),
  )
  .output(CseKeyPairSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGmailV1UsersUserIdSettingsCseKeypairsKeyPairId = os
  .route({
    method: 'GET',
    path: '/gmail/v1/users/{userId}/settings/cse/keypairs/{keyPairId}',
    tags: ['users'],
    description: 'Retrieves an existing client-side encryption key pair.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      keyPairId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(CseKeyPairSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGmailV1UsersUserIdSettingsCseKeypairsKeyPairIdDisable = os
  .route({
    method: 'POST',
    path: '/gmail/v1/users/{userId}/settings/cse/keypairs/{keyPairId}:disable',
    tags: ['users'],
    description:
      'Turns off a client-side encryption key pair. The authenticated user can no longer use the key pair to decrypt incoming CSE message texts or sign outgoing CSE mail. To regain access, use the EnableCseKeyPair to turn on the key pair. After 30 days, you can permanently delete the key pair by using the ObliterateCseKeyPair method.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      keyPairId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(CseKeyPairSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGmailV1UsersUserIdSettingsCseKeypairsKeyPairIdEnable = os
  .route({
    method: 'POST',
    path: '/gmail/v1/users/{userId}/settings/cse/keypairs/{keyPairId}:enable',
    tags: ['users'],
    description:
      'Turns on a client-side encryption key pair that was turned off. The key pair becomes active again for any associated client-side encryption identities.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      keyPairId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(CseKeyPairSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGmailV1UsersUserIdSettingsCseKeypairsKeyPairIdObliterate = os
  .route({
    method: 'POST',
    path: '/gmail/v1/users/{userId}/settings/cse/keypairs/{keyPairId}:obliterate',
    tags: ['users'],
    description:
      "Deletes a client-side encryption key pair permanently and immediately. You can only permanently delete key pairs that have been turned off for more than 30 days. To turn off a key pair, use the DisableCseKeyPair method. Gmail can't restore or decrypt any messages that were encrypted by an obliterated key. Authenticated users and Google Workspace administrators lose access to reading the encrypted messages.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      keyPairId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGmailV1UsersUserIdSettingsDelegates = os
  .route({
    method: 'GET',
    path: '/gmail/v1/users/{userId}/settings/delegates',
    tags: ['users'],
    description:
      'Lists the delegates for the specified account. This method is only available to service account clients that have been delegated domain-wide authority.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(ListDelegatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGmailV1UsersUserIdSettingsDelegates = os
  .route({
    method: 'POST',
    path: '/gmail/v1/users/{userId}/settings/delegates',
    tags: ['users'],
    description:
      'Adds a delegate with its verification status set directly to `accepted`, without sending any verification email. The delegate user must be a member of the same Google Workspace organization as the delegator user. Gmail imposes limitations on the number of delegates and delegators each user in a Google Workspace organization can have. These limits depend on your organization, but in general each user can have up to 25 delegates and up to 10 delegators. Note that a delegate user must be referred to by their primary email address, and not an email alias. Also note that when a new delegate is created, there may be up to a one minute delay before the new delegate is available for use. This method is only available to service account clients that have been delegated domain-wide authority.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'delegateEmail?': type('string').describe('The email address of the delegate.'),
      'verificationStatus?': type(
        "'verificationStatusUnspecified' | 'accepted' | 'pending' | 'rejected' | 'expired'",
      ).describe(
        'Indicates whether this address has been verified and can act as a delegate for the account. Read-only.',
      ),
    }),
  )
  .output(DelegateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGmailV1UsersUserIdSettingsDelegatesDelegateEmail = os
  .route({
    method: 'GET',
    path: '/gmail/v1/users/{userId}/settings/delegates/{delegateEmail}',
    tags: ['users'],
    description:
      'Gets the specified delegate. Note that a delegate user must be referred to by their primary email address, and not an email alias. This method is only available to service account clients that have been delegated domain-wide authority.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      delegateEmail: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(DelegateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGmailV1UsersUserIdSettingsDelegatesDelegateEmail = os
  .route({
    method: 'DELETE',
    path: '/gmail/v1/users/{userId}/settings/delegates/{delegateEmail}',
    tags: ['users'],
    description:
      'Removes the specified delegate (which can be of any verification status), and revokes any verification that may have been required for using it. Note that a delegate user must be referred to by their primary email address, and not an email alias. This method is only available to service account clients that have been delegated domain-wide authority.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      delegateEmail: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGmailV1UsersUserIdSettingsFilters = os
  .route({
    method: 'GET',
    path: '/gmail/v1/users/{userId}/settings/filters',
    tags: ['users'],
    description: 'Lists the message filters of a Gmail user.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(ListFiltersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGmailV1UsersUserIdSettingsFilters = os
  .route({
    method: 'POST',
    path: '/gmail/v1/users/{userId}/settings/filters',
    tags: ['users'],
    description: 'Creates a filter. Note: you can only create a maximum of 1,000 filters.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'action?': FilterActionSchema,
      'criteria?': FilterCriteriaSchema,
      'id?': type('string').describe('The server assigned ID of the filter.'),
    }),
  )
  .output(FilterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGmailV1UsersUserIdSettingsFiltersId = os
  .route({
    method: 'GET',
    path: '/gmail/v1/users/{userId}/settings/filters/{id}',
    tags: ['users'],
    description: 'Gets a filter.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      id: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(FilterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGmailV1UsersUserIdSettingsFiltersId = os
  .route({
    method: 'DELETE',
    path: '/gmail/v1/users/{userId}/settings/filters/{id}',
    tags: ['users'],
    description: 'Immediately and permanently deletes the specified filter.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      id: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGmailV1UsersUserIdSettingsForwardingAddresses = os
  .route({
    method: 'GET',
    path: '/gmail/v1/users/{userId}/settings/forwardingAddresses',
    tags: ['users'],
    description: 'Lists the forwarding addresses for the specified account.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(ListForwardingAddressesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGmailV1UsersUserIdSettingsForwardingAddresses = os
  .route({
    method: 'POST',
    path: '/gmail/v1/users/{userId}/settings/forwardingAddresses',
    tags: ['users'],
    description:
      "Creates a forwarding address. If ownership verification is required, a message will be sent to the recipient and the resource's verification status will be set to `pending`; otherwise, the resource will be created with verification status set to `accepted`. This method is only available to service account clients that have been delegated domain-wide authority.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'forwardingEmail?': type('string').describe(
        'An email address to which messages can be forwarded.',
      ),
      'verificationStatus?': type(
        "'verificationStatusUnspecified' | 'accepted' | 'pending'",
      ).describe(
        'Indicates whether this address has been verified and is usable for forwarding. Read-only.',
      ),
    }),
  )
  .output(ForwardingAddressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGmailV1UsersUserIdSettingsForwardingAddressesForwardingEmail = os
  .route({
    method: 'GET',
    path: '/gmail/v1/users/{userId}/settings/forwardingAddresses/{forwardingEmail}',
    tags: ['users'],
    description: 'Gets the specified forwarding address.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      forwardingEmail: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(ForwardingAddressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGmailV1UsersUserIdSettingsForwardingAddressesForwardingEmail = os
  .route({
    method: 'DELETE',
    path: '/gmail/v1/users/{userId}/settings/forwardingAddresses/{forwardingEmail}',
    tags: ['users'],
    description:
      'Deletes the specified forwarding address and revokes any verification that may have been required. This method is only available to service account clients that have been delegated domain-wide authority.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      forwardingEmail: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGmailV1UsersUserIdSettingsImap = os
  .route({
    method: 'GET',
    path: '/gmail/v1/users/{userId}/settings/imap',
    tags: ['users'],
    description: 'Gets IMAP settings.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(ImapSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putGmailV1UsersUserIdSettingsImap = os
  .route({
    method: 'PUT',
    path: '/gmail/v1/users/{userId}/settings/imap',
    tags: ['users'],
    description: 'Updates IMAP settings.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'autoExpunge?': type('boolean').describe(
        'If this value is true, Gmail will immediately expunge a message when it is marked as deleted in IMAP. Otherwise, Gmail will wait for an update from the client before expunging messages marked as deleted.',
      ),
      'enabled?': type('boolean').describe('Whether IMAP is enabled for the account.'),
      'expungeBehavior?': type(
        "'expungeBehaviorUnspecified' | 'archive' | 'trash' | 'deleteForever'",
      ).describe(
        'The action that will be executed on a message when it is marked as deleted and expunged from the last visible IMAP folder.',
      ),
      'maxFolderSize?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe(
        'An optional limit on the number of messages that an IMAP folder may contain. Legal values are 0, 1000, 2000, 5000 or 10000. A value of zero is interpreted to mean that there is no limit.',
      ),
    }),
  )
  .output(ImapSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGmailV1UsersUserIdSettingsLanguage = os
  .route({
    method: 'GET',
    path: '/gmail/v1/users/{userId}/settings/language',
    tags: ['users'],
    description: 'Gets language settings.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(LanguageSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putGmailV1UsersUserIdSettingsLanguage = os
  .route({
    method: 'PUT',
    path: '/gmail/v1/users/{userId}/settings/language',
    tags: ['users'],
    description:
      'Updates language settings. If successful, the return object contains the `displayLanguage` that was saved for the user, which may differ from the value passed into the request. This is because the requested `displayLanguage` may not be directly supported by Gmail but have a close variant that is, and so the variant may be chosen and saved instead.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'displayLanguage?': type('string').describe(
        'The language to display Gmail in, formatted as an RFC 3066 Language Tag (for example `en-GB`, `fr` or `ja` for British English, French, or Japanese respectively). The set of languages supported by Gmail evolves over time, so please refer to the "Language" dropdown in the Gmail settings for all available options, as described in the language settings help article. A table of sample values is also provided in the Managing Language Settings guide Not all Gmail clients can display the same set of languages. In the case that a user\'s display language is not available for use on a particular client, said client automatically chooses to display in the closest supported variant (or a reasonable default).',
      ),
    }),
  )
  .output(LanguageSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGmailV1UsersUserIdSettingsPop = os
  .route({
    method: 'GET',
    path: '/gmail/v1/users/{userId}/settings/pop',
    tags: ['users'],
    description: 'Gets POP settings.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(PopSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putGmailV1UsersUserIdSettingsPop = os
  .route({
    method: 'PUT',
    path: '/gmail/v1/users/{userId}/settings/pop',
    tags: ['users'],
    description: 'Updates POP settings.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'accessWindow?': type(
        "'accessWindowUnspecified' | 'disabled' | 'fromNowOn' | 'allMail'",
      ).describe('The range of messages which are accessible via POP.'),
      'disposition?': type(
        "'dispositionUnspecified' | 'leaveInInbox' | 'archive' | 'trash' | 'markRead'",
      ).describe(
        'The action that will be executed on a message after it has been fetched via POP.',
      ),
    }),
  )
  .output(PopSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGmailV1UsersUserIdSettingsSendAs = os
  .route({
    method: 'GET',
    path: '/gmail/v1/users/{userId}/settings/sendAs',
    tags: ['users'],
    description:
      'Lists the send-as aliases for the specified account. The result includes the primary send-as address associated with the account as well as any custom "from" aliases.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(ListSendAsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGmailV1UsersUserIdSettingsSendAs = os
  .route({
    method: 'POST',
    path: '/gmail/v1/users/{userId}/settings/sendAs',
    tags: ['users'],
    description:
      'Creates a custom "from" send-as alias. If an SMTP MSA is specified, Gmail will attempt to connect to the SMTP service to validate the configuration before creating the alias. If ownership verification is required for the alias, a message will be sent to the email address and the resource\'s verification status will be set to `pending`; otherwise, the resource will be created with verification status set to `accepted`. If a signature is provided, Gmail will sanitize the HTML before saving it with the alias. This method is only available to service account clients that have been delegated domain-wide authority.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'displayName?': type('string').describe(
        'A name that appears in the "From:" header for mail sent using this alias. For custom "from" addresses, when this is empty, Gmail will populate the "From:" header with the name that is used for the primary address associated with the account. If the admin has disabled the ability for users to update their name format, requests to update this field for the primary login will silently fail.',
      ),
      'isDefault?': type('boolean').describe(
        'Whether this address is selected as the default "From:" address in situations such as composing a new message or sending a vacation auto-reply. Every Gmail account has exactly one default send-as address, so the only legal value that clients may write to this field is `true`. Changing this from `false` to `true` for an address will result in this field becoming `false` for the other previous default address.',
      ),
      'isPrimary?': type('boolean').describe(
        'Whether this address is the primary address used to login to the account. Every Gmail account has exactly one primary address, and it cannot be deleted from the collection of send-as aliases. This field is read-only.',
      ),
      'replyToAddress?': type('string').describe(
        'An optional email address that is included in a "Reply-To:" header for mail sent using this alias. If this is empty, Gmail will not generate a "Reply-To:" header.',
      ),
      'sendAsEmail?': type('string').describe(
        'The email address that appears in the "From:" header for mail sent using this alias. This is read-only for all operations except create.',
      ),
      'signature?': type('string').describe(
        'An optional HTML signature that is included in messages composed with this alias in the Gmail web UI. This signature is added to new emails only.',
      ),
      'smtpMsa?': SmtpMsaSchema,
      'treatAsAlias?': type('boolean').describe(
        'Whether Gmail should treat this address as an alias for the user\'s primary email address. This setting only applies to custom "from" aliases.',
      ),
      'verificationStatus?': type(
        "'verificationStatusUnspecified' | 'accepted' | 'pending'",
      ).describe(
        'Indicates whether this address has been verified for use as a send-as alias. Read-only. This setting only applies to custom "from" aliases.',
      ),
    }),
  )
  .output(SendAsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGmailV1UsersUserIdSettingsSendAsSendAsEmail = os
  .route({
    method: 'GET',
    path: '/gmail/v1/users/{userId}/settings/sendAs/{sendAsEmail}',
    tags: ['users'],
    description:
      'Gets the specified send-as alias. Fails with an HTTP 404 error if the specified address is not a member of the collection.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      sendAsEmail: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(SendAsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putGmailV1UsersUserIdSettingsSendAsSendAsEmail = os
  .route({
    method: 'PUT',
    path: '/gmail/v1/users/{userId}/settings/sendAs/{sendAsEmail}',
    tags: ['users'],
    description:
      'Updates a send-as alias. If a signature is provided, Gmail will sanitize the HTML before saving it with the alias. Addresses other than the primary address for the account can only be updated by service account clients that have been delegated domain-wide authority.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      sendAsEmail: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'displayName?': type('string').describe(
        'A name that appears in the "From:" header for mail sent using this alias. For custom "from" addresses, when this is empty, Gmail will populate the "From:" header with the name that is used for the primary address associated with the account. If the admin has disabled the ability for users to update their name format, requests to update this field for the primary login will silently fail.',
      ),
      'isDefault?': type('boolean').describe(
        'Whether this address is selected as the default "From:" address in situations such as composing a new message or sending a vacation auto-reply. Every Gmail account has exactly one default send-as address, so the only legal value that clients may write to this field is `true`. Changing this from `false` to `true` for an address will result in this field becoming `false` for the other previous default address.',
      ),
      'isPrimary?': type('boolean').describe(
        'Whether this address is the primary address used to login to the account. Every Gmail account has exactly one primary address, and it cannot be deleted from the collection of send-as aliases. This field is read-only.',
      ),
      'replyToAddress?': type('string').describe(
        'An optional email address that is included in a "Reply-To:" header for mail sent using this alias. If this is empty, Gmail will not generate a "Reply-To:" header.',
      ),
      'signature?': type('string').describe(
        'An optional HTML signature that is included in messages composed with this alias in the Gmail web UI. This signature is added to new emails only.',
      ),
      'smtpMsa?': SmtpMsaSchema,
      'treatAsAlias?': type('boolean').describe(
        'Whether Gmail should treat this address as an alias for the user\'s primary email address. This setting only applies to custom "from" aliases.',
      ),
      'verificationStatus?': type(
        "'verificationStatusUnspecified' | 'accepted' | 'pending'",
      ).describe(
        'Indicates whether this address has been verified for use as a send-as alias. Read-only. This setting only applies to custom "from" aliases.',
      ),
    }),
  )
  .output(SendAsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGmailV1UsersUserIdSettingsSendAsSendAsEmail = os
  .route({
    method: 'DELETE',
    path: '/gmail/v1/users/{userId}/settings/sendAs/{sendAsEmail}',
    tags: ['users'],
    description:
      'Deletes the specified send-as alias. Revokes any verification that may have been required for using it. This method is only available to service account clients that have been delegated domain-wide authority.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      sendAsEmail: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchGmailV1UsersUserIdSettingsSendAsSendAsEmail = os
  .route({
    method: 'PATCH',
    path: '/gmail/v1/users/{userId}/settings/sendAs/{sendAsEmail}',
    tags: ['users'],
    description: 'Patch the specified send-as alias.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      sendAsEmail: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'displayName?': type('string').describe(
        'A name that appears in the "From:" header for mail sent using this alias. For custom "from" addresses, when this is empty, Gmail will populate the "From:" header with the name that is used for the primary address associated with the account. If the admin has disabled the ability for users to update their name format, requests to update this field for the primary login will silently fail.',
      ),
      'isDefault?': type('boolean').describe(
        'Whether this address is selected as the default "From:" address in situations such as composing a new message or sending a vacation auto-reply. Every Gmail account has exactly one default send-as address, so the only legal value that clients may write to this field is `true`. Changing this from `false` to `true` for an address will result in this field becoming `false` for the other previous default address.',
      ),
      'isPrimary?': type('boolean').describe(
        'Whether this address is the primary address used to login to the account. Every Gmail account has exactly one primary address, and it cannot be deleted from the collection of send-as aliases. This field is read-only.',
      ),
      'replyToAddress?': type('string').describe(
        'An optional email address that is included in a "Reply-To:" header for mail sent using this alias. If this is empty, Gmail will not generate a "Reply-To:" header.',
      ),
      'signature?': type('string').describe(
        'An optional HTML signature that is included in messages composed with this alias in the Gmail web UI. This signature is added to new emails only.',
      ),
      'smtpMsa?': SmtpMsaSchema,
      'treatAsAlias?': type('boolean').describe(
        'Whether Gmail should treat this address as an alias for the user\'s primary email address. This setting only applies to custom "from" aliases.',
      ),
      'verificationStatus?': type(
        "'verificationStatusUnspecified' | 'accepted' | 'pending'",
      ).describe(
        'Indicates whether this address has been verified for use as a send-as alias. Read-only. This setting only applies to custom "from" aliases.',
      ),
    }),
  )
  .output(SendAsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfo = os
  .route({
    method: 'GET',
    path: '/gmail/v1/users/{userId}/settings/sendAs/{sendAsEmail}/smimeInfo',
    tags: ['users'],
    description: 'Lists S/MIME configs for the specified send-as alias.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      sendAsEmail: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(ListSmimeInfoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfo = os
  .route({
    method: 'POST',
    path: '/gmail/v1/users/{userId}/settings/sendAs/{sendAsEmail}/smimeInfo',
    tags: ['users'],
    description:
      'Insert (upload) the given S/MIME config for the specified send-as alias. Note that pkcs12 format is required for the key.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      sendAsEmail: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'encryptedKeyPassword?': type('string').describe(
        'Encrypted key password, when key is encrypted.',
      ),
      'expiration?': type('string').describe(
        'When the certificate expires (in milliseconds since epoch).',
      ),
      'id?': type('string').describe('The immutable ID for the SmimeInfo.'),
      'isDefault?': type('boolean').describe(
        "Whether this SmimeInfo is the default one for this user's send-as address.",
      ),
      'issuerCn?': type('string').describe("The S/MIME certificate issuer's common name."),
      'pem?': type('string').describe(
        'PEM formatted X509 concatenated certificate string (standard base64 encoding). Format used for returning key, which includes public key as well as certificate chain (not private key).',
      ),
      'pkcs12?': type('string').describe(
        'PKCS#12 format containing a single private/public key pair and certificate chain. This format is only accepted from client for creating a new SmimeInfo and is never returned, because the private key is not intended to be exported. PKCS#12 may be encrypted, in which case encryptedKeyPassword should be set appropriately.',
      ),
    }),
  )
  .output(SmimeInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoId = os
  .route({
    method: 'GET',
    path: '/gmail/v1/users/{userId}/settings/sendAs/{sendAsEmail}/smimeInfo/{id}',
    tags: ['users'],
    description: 'Gets the specified S/MIME config for the specified send-as alias.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      sendAsEmail: type('string'),
      id: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(SmimeInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoId = os
  .route({
    method: 'DELETE',
    path: '/gmail/v1/users/{userId}/settings/sendAs/{sendAsEmail}/smimeInfo/{id}',
    tags: ['users'],
    description: 'Deletes the specified S/MIME config for the specified send-as alias.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      sendAsEmail: type('string'),
      id: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoIdSetDefault = os
  .route({
    method: 'POST',
    path: '/gmail/v1/users/{userId}/settings/sendAs/{sendAsEmail}/smimeInfo/{id}/setDefault',
    tags: ['users'],
    description: 'Sets the default S/MIME config for the specified send-as alias.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      sendAsEmail: type('string'),
      id: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGmailV1UsersUserIdSettingsSendAsSendAsEmailVerify = os
  .route({
    method: 'POST',
    path: '/gmail/v1/users/{userId}/settings/sendAs/{sendAsEmail}/verify',
    tags: ['users'],
    description:
      'Sends a verification email to the specified send-as alias address. The verification status must be `pending`. This method is only available to service account clients that have been delegated domain-wide authority.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      sendAsEmail: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGmailV1UsersUserIdSettingsVacation = os
  .route({
    method: 'GET',
    path: '/gmail/v1/users/{userId}/settings/vacation',
    tags: ['users'],
    description: 'Gets vacation responder settings.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(VacationSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putGmailV1UsersUserIdSettingsVacation = os
  .route({
    method: 'PUT',
    path: '/gmail/v1/users/{userId}/settings/vacation',
    tags: ['users'],
    description: 'Updates vacation responder settings.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'enableAutoReply?': type('boolean').describe(
        'Flag that controls whether Gmail automatically replies to messages.',
      ),
      'endTime?': type('string').describe(
        'An optional end time for sending auto-replies (epoch ms). When this is specified, Gmail will automatically reply only to messages that it receives before the end time. If both `startTime` and `endTime` are specified, `startTime` must precede `endTime`.',
      ),
      'responseBodyHtml?': type('string').describe(
        'Response body in HTML format. Gmail will sanitize the HTML before storing it. If both `response_body_plain_text` and `response_body_html` are specified, `response_body_html` will be used.',
      ),
      'responseBodyPlainText?': type('string').describe(
        'Response body in plain text format. If both `response_body_plain_text` and `response_body_html` are specified, `response_body_html` will be used.',
      ),
      'responseSubject?': type('string').describe(
        'Optional text to prepend to the subject line in vacation responses. In order to enable auto-replies, either the response subject or the response body must be nonempty.',
      ),
      'restrictToContacts?': type('boolean').describe(
        "Flag that determines whether responses are sent to recipients who are not in the user's list of contacts.",
      ),
      'restrictToDomain?': type('boolean').describe(
        "Flag that determines whether responses are sent to recipients who are outside of the user's domain. This feature is only available for Google Workspace users.",
      ),
      'startTime?': type('string').describe(
        'An optional start time for sending auto-replies (epoch ms). When this is specified, Gmail will automatically reply only to messages that it receives after the start time. If both `startTime` and `endTime` are specified, `startTime` must precede `endTime`.',
      ),
    }),
  )
  .output(VacationSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGmailV1UsersUserIdStop = os
  .route({
    method: 'POST',
    path: '/gmail/v1/users/{userId}/stop',
    tags: ['users'],
    description: 'Stop receiving push notifications for the given user mailbox.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGmailV1UsersUserIdThreads = os
  .route({
    method: 'GET',
    path: '/gmail/v1/users/{userId}/threads',
    tags: ['users'],
    description: "Lists the threads in the user's mailbox.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'includeSpamTrash?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'labelIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
      'q?': type('string'),
    }),
  )
  .output(ListThreadsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGmailV1UsersUserIdThreadsId = os
  .route({
    method: 'GET',
    path: '/gmail/v1/users/{userId}/threads/{id}',
    tags: ['users'],
    description: 'Gets the specified thread.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      id: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'format?': type("'full' | 'metadata' | 'minimal'"),
      'metadataHeaders?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(ThreadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGmailV1UsersUserIdThreadsId = os
  .route({
    method: 'DELETE',
    path: '/gmail/v1/users/{userId}/threads/{id}',
    tags: ['users'],
    description:
      'Immediately and permanently deletes the specified thread. Any messages that belong to the thread are also deleted. This operation cannot be undone. Prefer `threads.trash` instead.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      id: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGmailV1UsersUserIdThreadsIdModify = os
  .route({
    method: 'POST',
    path: '/gmail/v1/users/{userId}/threads/{id}/modify',
    tags: ['users'],
    description:
      'Modifies the labels applied to the thread. This applies to all messages in the thread.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      id: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'addLabelIds?': type('string[]').describe(
        'A list of IDs of labels to add to this thread. You can add up to 100 labels with each update.',
      ),
      'removeLabelIds?': type('string[]').describe(
        'A list of IDs of labels to remove from this thread. You can remove up to 100 labels with each update.',
      ),
    }),
  )
  .output(ThreadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGmailV1UsersUserIdThreadsIdTrash = os
  .route({
    method: 'POST',
    path: '/gmail/v1/users/{userId}/threads/{id}/trash',
    tags: ['users'],
    description:
      'Moves the specified thread to the trash. Any messages that belong to the thread are also moved to the trash.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      id: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(ThreadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGmailV1UsersUserIdThreadsIdUntrash = os
  .route({
    method: 'POST',
    path: '/gmail/v1/users/{userId}/threads/{id}/untrash',
    tags: ['users'],
    description:
      'Removes the specified thread from the trash. Any messages that belong to the thread are also removed from the trash.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      id: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(ThreadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGmailV1UsersUserIdWatch = os
  .route({
    method: 'POST',
    path: '/gmail/v1/users/{userId}/watch',
    tags: ['users'],
    description: 'Set up or update a push notification watch on the given user mailbox.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'labelFilterAction?': type("'include' | 'exclude'").describe(
        'Filtering behavior of `labelIds list` specified. This field is deprecated because it caused incorrect behavior in some cases; use `label_filter_behavior` instead.',
      ),
      'labelFilterBehavior?': type("'include' | 'exclude'").describe(
        'Filtering behavior of `labelIds list` specified. This field replaces `label_filter_action`; if set, `label_filter_action` is ignored.',
      ),
      'labelIds?': type('string[]').describe(
        'List of label_ids to restrict notifications about. By default, if unspecified, all changes are pushed out. If specified then dictates which labels are required for a push notification to be generated.',
      ),
      'topicName?': type('string').describe(
        'A fully qualified Google Cloud Pub/Sub API topic name to publish the events to. This topic name **must** already exist in Cloud Pub/Sub and you **must** have already granted gmail "publish" permission on it. For example, "projects/my-project-identifier/topics/my-topic-name" (using the Cloud Pub/Sub "v1" topic naming format). Note that the "my-project-identifier" portion must exactly match your Google developer project id (the one executing this watch request).',
      ),
    }),
  )
  .output(WatchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
