import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ActionResponseSchema,
  AnnotationSchema,
  AttachedGifSchema,
  AttachmentSchema,
  CardSchema,
  CardWithIdSchema,
  CompleteImportSpaceResponseSchema,
  DeletionMetadataSchema,
  EmojiReactionSummarySchema,
  EmojiSchema,
  EmptySchema,
  GroupSchema,
  ListMembershipsResponseSchema,
  ListMessagesResponseSchema,
  ListReactionsResponseSchema,
  ListSpacesResponseSchema,
  MatchedUrlSchema,
  MediaSchema,
  MembershipSchema,
  MessageSchema,
  QuotedMessageMetadataSchema,
  ReactionSchema,
  SlashCommandSchema,
  SpaceDetailsSchema,
  SpaceSchema,
  ThreadSchema,
  UploadAttachmentResponseSchema,
  UserSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1MediaResourceName: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceName: z.string(),
      }),
    )
    .output(MediaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Spaces: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListSpacesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Spaces: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        requestId: z.string().exactOptional(),
        adminInstalled: z
          .boolean()
          .meta({
            description:
              'Output only. Whether the Chat app was installed by a Google Workspace administrator. Administrators can install a Chat app for their domain, organizational unit, or a group of users. Administrators can only install Chat apps for direct messaging between users and the app. To support admin install, your app must feature direct messaging.',
            readOnly: true,
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({
            description:
              'Optional. Immutable. For spaces created in Chat, the time the space was created. This field is output only, except when used in import mode spaces. For import mode spaces, set this field to the historical timestamp at which the space was created in the source in order to preserve the original creation time. Only populated in the output when `spaceType` is `GROUP_CHAT` or `SPACE`.',
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              "The space's display name. Required when [creating a space](https://developers.google.com/chat/api/reference/rest/v1/spaces/create). If you receive the error message `ALREADY_EXISTS` when creating a space or updating the `displayName`, try a different `displayName`. An existing space within the Google Workspace organization might already use this display name. For direct messages, this field might be empty. Supports up to 128 characters.",
          })
          .exactOptional(),
        externalUserAllowed: z
          .boolean()
          .meta({
            description:
              'Immutable. Whether this space permits any Google Chat user as a member. Input when creating a space in a Google Workspace organization. Omit this field when creating spaces in the following conditions: * The authenticated user uses a Google Account. By default, the space permits any Google Chat user. * The space is used to [import data to Google Chat] (https://developers.google.com/chat/api/guides/import-data-overview). Import mode spaces must only permit members from the same Google Workspace organization. For existing spaces, this field is output only.',
          })
          .exactOptional(),
        importMode: z
          .boolean()
          .meta({
            description:
              "Optional. Whether this space is created in `Import Mode` as part of a data migration into Google Workspace. While spaces are being imported, they aren't visible to users until the import is complete.",
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Resource name of the space. Format: `spaces/{space}`' })
          .exactOptional(),
        singleUserBotDm: z
          .boolean()
          .meta({
            description:
              'Optional. Whether the space is a DM between a Chat app and a single human.',
          })
          .exactOptional(),
        spaceDetails: SpaceDetailsSchema.meta({
          description: 'Details about the space including description and rules.',
        }).exactOptional(),
        spaceHistoryState: z
          .enum(['HISTORY_STATE_UNSPECIFIED', 'HISTORY_OFF', 'HISTORY_ON'])
          .meta({
            description: 'The message history state for messages and threads in this space.',
          })
          .exactOptional(),
        spaceThreadingState: z
          .enum([
            'SPACE_THREADING_STATE_UNSPECIFIED',
            'THREADED_MESSAGES',
            'GROUPED_MESSAGES',
            'UNTHREADED_MESSAGES',
          ])
          .meta({
            description: 'Output only. The threading state in the Chat space.',
            readOnly: true,
          })
          .exactOptional(),
        spaceType: z
          .enum(['SPACE_TYPE_UNSPECIFIED', 'SPACE', 'GROUP_CHAT', 'DIRECT_MESSAGE'])
          .meta({
            description:
              'The type of space. Required when creating a space or updating the space type of a space. Output only for other usage.',
          })
          .exactOptional(),
        threaded: z
          .boolean()
          .meta({
            description:
              'Output only. Deprecated: Use `spaceThreadingState` instead. Whether messages are threaded in this space.',
            deprecated: true,
            readOnly: true,
          })
          .exactOptional(),
        type: z
          .enum(['TYPE_UNSPECIFIED', 'ROOM', 'DM'])
          .meta({
            description: 'Output only. Deprecated: Use `space_type` instead. The type of a space.',
            deprecated: true,
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(SpaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SpacesFindDirectMessage: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .output(SpaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SpacesSetup: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        memberships: z
          .array(MembershipSchema)
          .meta({
            description:
              "Optional. The Google Chat users to invite to join the space. Omit the calling user, as they are added automatically. The set currently allows up to 20 memberships (in addition to the caller). The `Membership.member` field must contain a `user` with `name` populated (format: `users/{user}`) and `type` set to `User.Type.HUMAN`. You can only add human users when setting up a space (adding Chat apps is only supported for direct message setup with the calling app). You can also add members using the user's email as an alias for {user}. For example, the `user.name` can be `users/example@gmail.com`.\" To invite Gmail users or users from external Google Workspace domains, user's email must be used for `{user}`. Optional when setting `Space.spaceType` to `SPACE`. Required when setting `Space.spaceType` to `GROUP_CHAT`, along with at least two memberships. Required when setting `Space.spaceType` to `DIRECT_MESSAGE` with a human user, along with exactly one membership. Must be empty when creating a 1:1 conversation between a human and the calling Chat app (when setting `Space.spaceType` to `DIRECT_MESSAGE` and `Space.singleUserBotDm` to `true`).",
          })
          .exactOptional(),
        requestId: z
          .string()
          .meta({
            description:
              'Optional. A unique identifier for this request. A random UUID is recommended. Specifying an existing request ID returns the space created with that ID instead of creating a new space. Specifying an existing request ID from the same Chat app with a different authenticated user returns an error.',
          })
          .exactOptional(),
        space: SpaceSchema.meta({
          description:
            "Required. The `Space.spaceType` field is required. To create a space, set `Space.spaceType` to `SPACE` and set `Space.displayName`. If you receive the error message `ALREADY_EXISTS` when setting up a space, try a different `displayName`. An existing space within the Google Workspace organization might already use this display name. To create a group chat, set `Space.spaceType` to `GROUP_CHAT`. Don't set `Space.displayName`. To create a 1:1 conversation between humans, set `Space.spaceType` to `DIRECT_MESSAGE` and set `Space.singleUserBotDm` to `false`. Don't set `Space.displayName` or `Space.spaceDetails`. To create an 1:1 conversation between a human and the calling Chat app, set `Space.spaceType` to `DIRECT_MESSAGE` and `Space.singleUserBotDm` to `true`. Don't set `Space.displayName` or `Space.spaceDetails`. If a `DIRECT_MESSAGE` space already exists, that space is returned instead of creating a new space.",
        }).exactOptional(),
      }),
    )
    .output(SpaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(AttachmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        allowMissing: z.boolean().exactOptional(),
        updateMask: z.string().exactOptional(),
        actionResponse: ActionResponseSchema.meta({
          description:
            'Input only. Parameters that a Chat app can use to configure how its response is posted.',
        }).exactOptional(),
        annotations: z
          .array(AnnotationSchema)
          .meta({
            description: 'Output only. Annotations associated with the `text` in this message.',
            readOnly: true,
          })
          .exactOptional(),
        argumentText: z
          .string()
          .meta({
            description:
              'Output only. Plain-text body of the message with all Chat app mentions stripped out.',
            readOnly: true,
          })
          .exactOptional(),
        attachedGifs: z
          .array(AttachedGifSchema)
          .meta({
            description: 'Output only. GIF images that are attached to the message.',
            readOnly: true,
          })
          .exactOptional(),
        attachment: z
          .array(AttachmentSchema)
          .meta({ description: 'User-uploaded attachment.' })
          .exactOptional(),
        cards: z
          .array(CardSchema)
          .meta({
            description:
              'Deprecated: Use `cards_v2` instead. Rich, formatted, and interactive cards that you can use to display UI elements such as: formatted texts, buttons, and clickable images. Cards are normally displayed below the plain-text body of the message. `cards` and `cards_v2` can have a maximum size of 32 KB.',
            deprecated: true,
          })
          .exactOptional(),
        cardsV2: z
          .array(CardWithIdSchema)
          .meta({
            description:
              "An array of [cards](https://developers.google.com/chat/api/reference/rest/v1/cards). Only Chat apps can create cards. If your Chat app [authenticates as a user](https://developers.google.com/chat/api/guides/auth/users), the messages can't contain cards. To learn about cards and how to create them, see [Design dynamic, interactive, and consistent UIs with cards](https://developers.google.com/chat/ui). [Card builder](https://addons.gsuite.google.com/uikit/builder)",
          })
          .exactOptional(),
        clientAssignedMessageId: z
          .string()
          .meta({
            description:
              'Optional. A custom ID for the message. You can use field to identify a message, or to get, delete, or update a message. To set a custom ID, specify the [`messageId`](https://developers.google.com/chat/api/reference/rest/v1/spaces.messages/create#body.QUERY_PARAMETERS.message_id) field when you create the message. For details, see [Name a message](https://developers.google.com/chat/api/guides/v1/messages/create#name_a_created_message).',
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({
            description:
              'Optional. Immutable. For spaces created in Chat, the time at which the message was created. This field is output only, except when used in import mode spaces. For import mode spaces, set this field to the historical timestamp at which the message was created in the source in order to preserve the original creation time.',
          })
          .exactOptional(),
        deleteTime: z
          .string()
          .meta({
            description:
              'Output only. The time at which the message was deleted in Google Chat. If the message is never deleted, this field is empty.',
            readOnly: true,
          })
          .exactOptional(),
        deletionMetadata: DeletionMetadataSchema.meta({
          description:
            'Output only. Information about a deleted message. A message is deleted when `delete_time` is set.',
          readOnly: true,
        }).exactOptional(),
        emojiReactionSummaries: z
          .array(EmojiReactionSummarySchema)
          .meta({
            description: 'Output only. The list of emoji reaction summaries on the message.',
            readOnly: true,
          })
          .exactOptional(),
        fallbackText: z
          .string()
          .meta({
            description:
              "A plain-text description of the message's cards, used when the actual cards can't be displayed—for example, mobile notifications.",
          })
          .exactOptional(),
        formattedText: z
          .string()
          .meta({
            description:
              "Output only. Contains the message `text` with markups added to communicate formatting. This field might not capture all formatting visible in the UI, but includes the following: * [Markup syntax](https://developers.google.com/chat/format-messages) for bold, italic, strikethrough, monospace, and monospace block. * [User mentions](https://developers.google.com/chat/format-messages#messages-@mention) using the format ``. * Custom hyperlinks using the format `<{url}|{rendered_text}>` where the first string is the URL and the second is the rendered text—for example, ``. * Custom emoji using the format `:{emoji_name}:`—for example, `:smile:`. This doesn't apply to Unicode emoji, such as `U+1F600` for a grinning face emoji. For more information, see [View text formatting sent in a message](https://developers.google.com/chat/format-messages#view_text_formatting_sent_in_a_message)",
            readOnly: true,
          })
          .exactOptional(),
        lastUpdateTime: z
          .string()
          .meta({
            description:
              'Output only. The time at which the message was last edited by a user. If the message has never been edited, this field is empty.',
            readOnly: true,
          })
          .exactOptional(),
        matchedUrl: MatchedUrlSchema.meta({
          description:
            'Output only. A URL in `spaces.messages.text` that matches a link preview pattern. For more information, see [Preview links](https://developers.google.com/chat/how-tos/preview-links).',
          readOnly: true,
        }).exactOptional(),
        privateMessageViewer: UserSchema.meta({
          description:
            "Immutable. Input for creating a message, otherwise output only. The user that can view the message. When set, the message is private and only visible to the specified user and the Chat app. Link previews and attachments aren't supported for private messages. Only Chat apps can send private messages. If your Chat app [authenticates as a user](https://developers.google.com/chat/api/guides/auth/users) to send a message, the message can't be private and must omit this field. For details, see [Send private messages to Google Chat users](https://developers.google.com/chat/api/guides/v1/messages/private).",
        }).exactOptional(),
        quotedMessageMetadata: QuotedMessageMetadataSchema.meta({
          description:
            "Output only. Information about a message that's quoted by a Google Chat user in a space. Google Chat users can quote a message to reply to it.",
          readOnly: true,
        }).exactOptional(),
        sender: UserSchema.meta({
          description:
            'Output only. The user who created the message. If your Chat app [authenticates as a user](https://developers.google.com/chat/api/guides/auth/users), the output populates the [user](https://developers.google.com/chat/api/reference/rest/v1/User) `name` and `type`.',
          readOnly: true,
        }).exactOptional(),
        slashCommand: SlashCommandSchema.meta({
          description: 'Output only. Slash command information, if applicable.',
          readOnly: true,
        }).exactOptional(),
        space: SpaceSchema.meta({
          description:
            'If your Chat app [authenticates as a user](https://developers.google.com/chat/api/guides/auth/users), the output populates the [space](https://developers.google.com/chat/api/reference/rest/v1/spaces) `name`.',
        }).exactOptional(),
        text: z
          .string()
          .meta({
            description:
              'Plain-text body of the message. The first link to an image, video, or web page generates a [preview chip](https://developers.google.com/chat/how-tos/preview-links). You can also [@mention a Google Chat user](https://developers.google.com/chat/format-messages#messages-@mention), or everyone in the space. To learn about creating text messages, see [Send a text message](https://developers.google.com/chat/api/guides/v1/messages/create#create-text-messages).',
          })
          .exactOptional(),
        thread: ThreadSchema.meta({
          description:
            'The thread the message belongs to. For example usage, see [Start or reply to a message thread](https://developers.google.com/chat/api/guides/v1/messages/create#create-message-thread).',
        }).exactOptional(),
        threadReply: z
          .boolean()
          .meta({
            description:
              "Output only. When `true`, the message is a response in a reply thread. When `false`, the message is visible in the space's top-level conversation as either the first message of a thread or a message with no threaded replies. If the space doesn't support reply in threads, this field is always `false`.",
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(MessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        force: z.boolean().exactOptional(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        allowMissing: z.boolean().exactOptional(),
        updateMask: z.string().exactOptional(),
        actionResponse: ActionResponseSchema.meta({
          description:
            'Input only. Parameters that a Chat app can use to configure how its response is posted.',
        }).exactOptional(),
        annotations: z
          .array(AnnotationSchema)
          .meta({
            description: 'Output only. Annotations associated with the `text` in this message.',
            readOnly: true,
          })
          .exactOptional(),
        argumentText: z
          .string()
          .meta({
            description:
              'Output only. Plain-text body of the message with all Chat app mentions stripped out.',
            readOnly: true,
          })
          .exactOptional(),
        attachedGifs: z
          .array(AttachedGifSchema)
          .meta({
            description: 'Output only. GIF images that are attached to the message.',
            readOnly: true,
          })
          .exactOptional(),
        attachment: z
          .array(AttachmentSchema)
          .meta({ description: 'User-uploaded attachment.' })
          .exactOptional(),
        cards: z
          .array(CardSchema)
          .meta({
            description:
              'Deprecated: Use `cards_v2` instead. Rich, formatted, and interactive cards that you can use to display UI elements such as: formatted texts, buttons, and clickable images. Cards are normally displayed below the plain-text body of the message. `cards` and `cards_v2` can have a maximum size of 32 KB.',
            deprecated: true,
          })
          .exactOptional(),
        cardsV2: z
          .array(CardWithIdSchema)
          .meta({
            description:
              "An array of [cards](https://developers.google.com/chat/api/reference/rest/v1/cards). Only Chat apps can create cards. If your Chat app [authenticates as a user](https://developers.google.com/chat/api/guides/auth/users), the messages can't contain cards. To learn about cards and how to create them, see [Design dynamic, interactive, and consistent UIs with cards](https://developers.google.com/chat/ui). [Card builder](https://addons.gsuite.google.com/uikit/builder)",
          })
          .exactOptional(),
        clientAssignedMessageId: z
          .string()
          .meta({
            description:
              'Optional. A custom ID for the message. You can use field to identify a message, or to get, delete, or update a message. To set a custom ID, specify the [`messageId`](https://developers.google.com/chat/api/reference/rest/v1/spaces.messages/create#body.QUERY_PARAMETERS.message_id) field when you create the message. For details, see [Name a message](https://developers.google.com/chat/api/guides/v1/messages/create#name_a_created_message).',
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({
            description:
              'Optional. Immutable. For spaces created in Chat, the time at which the message was created. This field is output only, except when used in import mode spaces. For import mode spaces, set this field to the historical timestamp at which the message was created in the source in order to preserve the original creation time.',
          })
          .exactOptional(),
        deleteTime: z
          .string()
          .meta({
            description:
              'Output only. The time at which the message was deleted in Google Chat. If the message is never deleted, this field is empty.',
            readOnly: true,
          })
          .exactOptional(),
        deletionMetadata: DeletionMetadataSchema.meta({
          description:
            'Output only. Information about a deleted message. A message is deleted when `delete_time` is set.',
          readOnly: true,
        }).exactOptional(),
        emojiReactionSummaries: z
          .array(EmojiReactionSummarySchema)
          .meta({
            description: 'Output only. The list of emoji reaction summaries on the message.',
            readOnly: true,
          })
          .exactOptional(),
        fallbackText: z
          .string()
          .meta({
            description:
              "A plain-text description of the message's cards, used when the actual cards can't be displayed—for example, mobile notifications.",
          })
          .exactOptional(),
        formattedText: z
          .string()
          .meta({
            description:
              "Output only. Contains the message `text` with markups added to communicate formatting. This field might not capture all formatting visible in the UI, but includes the following: * [Markup syntax](https://developers.google.com/chat/format-messages) for bold, italic, strikethrough, monospace, and monospace block. * [User mentions](https://developers.google.com/chat/format-messages#messages-@mention) using the format ``. * Custom hyperlinks using the format `<{url}|{rendered_text}>` where the first string is the URL and the second is the rendered text—for example, ``. * Custom emoji using the format `:{emoji_name}:`—for example, `:smile:`. This doesn't apply to Unicode emoji, such as `U+1F600` for a grinning face emoji. For more information, see [View text formatting sent in a message](https://developers.google.com/chat/format-messages#view_text_formatting_sent_in_a_message)",
            readOnly: true,
          })
          .exactOptional(),
        lastUpdateTime: z
          .string()
          .meta({
            description:
              'Output only. The time at which the message was last edited by a user. If the message has never been edited, this field is empty.',
            readOnly: true,
          })
          .exactOptional(),
        matchedUrl: MatchedUrlSchema.meta({
          description:
            'Output only. A URL in `spaces.messages.text` that matches a link preview pattern. For more information, see [Preview links](https://developers.google.com/chat/how-tos/preview-links).',
          readOnly: true,
        }).exactOptional(),
        privateMessageViewer: UserSchema.meta({
          description:
            "Immutable. Input for creating a message, otherwise output only. The user that can view the message. When set, the message is private and only visible to the specified user and the Chat app. Link previews and attachments aren't supported for private messages. Only Chat apps can send private messages. If your Chat app [authenticates as a user](https://developers.google.com/chat/api/guides/auth/users) to send a message, the message can't be private and must omit this field. For details, see [Send private messages to Google Chat users](https://developers.google.com/chat/api/guides/v1/messages/private).",
        }).exactOptional(),
        quotedMessageMetadata: QuotedMessageMetadataSchema.meta({
          description:
            "Output only. Information about a message that's quoted by a Google Chat user in a space. Google Chat users can quote a message to reply to it.",
          readOnly: true,
        }).exactOptional(),
        sender: UserSchema.meta({
          description:
            'Output only. The user who created the message. If your Chat app [authenticates as a user](https://developers.google.com/chat/api/guides/auth/users), the output populates the [user](https://developers.google.com/chat/api/reference/rest/v1/User) `name` and `type`.',
          readOnly: true,
        }).exactOptional(),
        slashCommand: SlashCommandSchema.meta({
          description: 'Output only. Slash command information, if applicable.',
          readOnly: true,
        }).exactOptional(),
        space: SpaceSchema.meta({
          description:
            'If your Chat app [authenticates as a user](https://developers.google.com/chat/api/guides/auth/users), the output populates the [space](https://developers.google.com/chat/api/reference/rest/v1/spaces) `name`.',
        }).exactOptional(),
        text: z
          .string()
          .meta({
            description:
              'Plain-text body of the message. The first link to an image, video, or web page generates a [preview chip](https://developers.google.com/chat/how-tos/preview-links). You can also [@mention a Google Chat user](https://developers.google.com/chat/format-messages#messages-@mention), or everyone in the space. To learn about creating text messages, see [Send a text message](https://developers.google.com/chat/api/guides/v1/messages/create#create-text-messages).',
          })
          .exactOptional(),
        thread: ThreadSchema.meta({
          description:
            'The thread the message belongs to. For example usage, see [Start or reply to a message thread](https://developers.google.com/chat/api/guides/v1/messages/create#create-message-thread).',
        }).exactOptional(),
        threadReply: z
          .boolean()
          .meta({
            description:
              "Output only. When `true`, the message is a response in a reply thread. When `false`, the message is visible in the space's top-level conversation as either the first message of a thread or a message with no threaded replies. If the space doesn't support reply in threads, this field is always `false`.",
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(MessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameCompleteImport: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(CompleteImportSpaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentAttachmentsUpload: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
      }),
    )
    .output(UploadAttachmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentMembers: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        showGroups: z.boolean().exactOptional(),
        showInvited: z.boolean().exactOptional(),
      }),
    )
    .output(ListMembershipsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentMembers: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        createTime: z
          .string()
          .meta({
            description:
              'Optional. Immutable. The creation time of the membership, such as when a member joined or was invited to join a space. This field is output only, except when used to import historical memberships in import mode spaces.',
          })
          .exactOptional(),
        deleteTime: z
          .string()
          .meta({
            description:
              'Optional. Immutable. The deletion time of the membership, such as when a member left or was removed from a space. This field is output only, except when used to import historical memberships in import mode spaces.',
          })
          .exactOptional(),
        groupMember: GroupSchema.meta({
          description:
            "The Google Group the membership corresponds to. Only supports read operations. Other operations, like creating or updating a membership, aren't currently supported.",
        }).exactOptional(),
        member: UserSchema.meta({
          description:
            'The Google Chat user or app the membership corresponds to. If your Chat app [authenticates as a user](https://developers.google.com/chat/api/guides/auth/users), the output populates the [user](https://developers.google.com/chat/api/reference/rest/v1/User) `name` and `type`.',
        }).exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Resource name of the membership, assigned by the server. Format: `spaces/{space}/members/{member}`',
          })
          .exactOptional(),
        role: z
          .enum(['MEMBERSHIP_ROLE_UNSPECIFIED', 'ROLE_MEMBER', 'ROLE_MANAGER'])
          .meta({
            description:
              "Optional. User's role within a Chat space, which determines their permitted actions in the space. [Developer Preview](https://developers.google.com/workspace/preview): This field can only be used as input in `UpdateMembership`.",
          })
          .exactOptional(),
        state: z
          .enum(['MEMBERSHIP_STATE_UNSPECIFIED', 'JOINED', 'INVITED', 'NOT_A_MEMBER'])
          .meta({ description: 'Output only. State of the membership.', readOnly: true })
          .exactOptional(),
      }),
    )
    .output(MembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentMessages: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        showDeleted: z.boolean().exactOptional(),
      }),
    )
    .output(ListMessagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentMessages: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        messageId: z.string().exactOptional(),
        messageReplyOption: z
          .enum([
            'MESSAGE_REPLY_OPTION_UNSPECIFIED',
            'REPLY_MESSAGE_FALLBACK_TO_NEW_THREAD',
            'REPLY_MESSAGE_OR_FAIL',
          ])
          .exactOptional(),
        requestId: z.string().exactOptional(),
        threadKey: z.string().exactOptional(),
        actionResponse: ActionResponseSchema.meta({
          description:
            'Input only. Parameters that a Chat app can use to configure how its response is posted.',
        }).exactOptional(),
        annotations: z
          .array(AnnotationSchema)
          .meta({
            description: 'Output only. Annotations associated with the `text` in this message.',
            readOnly: true,
          })
          .exactOptional(),
        argumentText: z
          .string()
          .meta({
            description:
              'Output only. Plain-text body of the message with all Chat app mentions stripped out.',
            readOnly: true,
          })
          .exactOptional(),
        attachedGifs: z
          .array(AttachedGifSchema)
          .meta({
            description: 'Output only. GIF images that are attached to the message.',
            readOnly: true,
          })
          .exactOptional(),
        attachment: z
          .array(AttachmentSchema)
          .meta({ description: 'User-uploaded attachment.' })
          .exactOptional(),
        cards: z
          .array(CardSchema)
          .meta({
            description:
              'Deprecated: Use `cards_v2` instead. Rich, formatted, and interactive cards that you can use to display UI elements such as: formatted texts, buttons, and clickable images. Cards are normally displayed below the plain-text body of the message. `cards` and `cards_v2` can have a maximum size of 32 KB.',
            deprecated: true,
          })
          .exactOptional(),
        cardsV2: z
          .array(CardWithIdSchema)
          .meta({
            description:
              "An array of [cards](https://developers.google.com/chat/api/reference/rest/v1/cards). Only Chat apps can create cards. If your Chat app [authenticates as a user](https://developers.google.com/chat/api/guides/auth/users), the messages can't contain cards. To learn about cards and how to create them, see [Design dynamic, interactive, and consistent UIs with cards](https://developers.google.com/chat/ui). [Card builder](https://addons.gsuite.google.com/uikit/builder)",
          })
          .exactOptional(),
        clientAssignedMessageId: z
          .string()
          .meta({
            description:
              'Optional. A custom ID for the message. You can use field to identify a message, or to get, delete, or update a message. To set a custom ID, specify the [`messageId`](https://developers.google.com/chat/api/reference/rest/v1/spaces.messages/create#body.QUERY_PARAMETERS.message_id) field when you create the message. For details, see [Name a message](https://developers.google.com/chat/api/guides/v1/messages/create#name_a_created_message).',
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({
            description:
              'Optional. Immutable. For spaces created in Chat, the time at which the message was created. This field is output only, except when used in import mode spaces. For import mode spaces, set this field to the historical timestamp at which the message was created in the source in order to preserve the original creation time.',
          })
          .exactOptional(),
        deleteTime: z
          .string()
          .meta({
            description:
              'Output only. The time at which the message was deleted in Google Chat. If the message is never deleted, this field is empty.',
            readOnly: true,
          })
          .exactOptional(),
        deletionMetadata: DeletionMetadataSchema.meta({
          description:
            'Output only. Information about a deleted message. A message is deleted when `delete_time` is set.',
          readOnly: true,
        }).exactOptional(),
        emojiReactionSummaries: z
          .array(EmojiReactionSummarySchema)
          .meta({
            description: 'Output only. The list of emoji reaction summaries on the message.',
            readOnly: true,
          })
          .exactOptional(),
        fallbackText: z
          .string()
          .meta({
            description:
              "A plain-text description of the message's cards, used when the actual cards can't be displayed—for example, mobile notifications.",
          })
          .exactOptional(),
        formattedText: z
          .string()
          .meta({
            description:
              "Output only. Contains the message `text` with markups added to communicate formatting. This field might not capture all formatting visible in the UI, but includes the following: * [Markup syntax](https://developers.google.com/chat/format-messages) for bold, italic, strikethrough, monospace, and monospace block. * [User mentions](https://developers.google.com/chat/format-messages#messages-@mention) using the format ``. * Custom hyperlinks using the format `<{url}|{rendered_text}>` where the first string is the URL and the second is the rendered text—for example, ``. * Custom emoji using the format `:{emoji_name}:`—for example, `:smile:`. This doesn't apply to Unicode emoji, such as `U+1F600` for a grinning face emoji. For more information, see [View text formatting sent in a message](https://developers.google.com/chat/format-messages#view_text_formatting_sent_in_a_message)",
            readOnly: true,
          })
          .exactOptional(),
        lastUpdateTime: z
          .string()
          .meta({
            description:
              'Output only. The time at which the message was last edited by a user. If the message has never been edited, this field is empty.',
            readOnly: true,
          })
          .exactOptional(),
        matchedUrl: MatchedUrlSchema.meta({
          description:
            'Output only. A URL in `spaces.messages.text` that matches a link preview pattern. For more information, see [Preview links](https://developers.google.com/chat/how-tos/preview-links).',
          readOnly: true,
        }).exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Resource name of the message. Format: `spaces/{space}/messages/{message}` Where `{space}` is the ID of the space where the message is posted and `{message}` is a system-assigned ID for the message. For example, `spaces/AAAAAAAAAAA/messages/BBBBBBBBBBB.BBBBBBBBBBB`. If you set a custom ID when you create a message, you can use this ID to specify the message in a request by replacing `{message}` with the value from the `clientAssignedMessageId` field. For example, `spaces/AAAAAAAAAAA/messages/client-custom-name`. For details, see [Name a message](https://developers.google.com/chat/api/guides/v1/messages/create#name_a_created_message).',
          })
          .exactOptional(),
        privateMessageViewer: UserSchema.meta({
          description:
            "Immutable. Input for creating a message, otherwise output only. The user that can view the message. When set, the message is private and only visible to the specified user and the Chat app. Link previews and attachments aren't supported for private messages. Only Chat apps can send private messages. If your Chat app [authenticates as a user](https://developers.google.com/chat/api/guides/auth/users) to send a message, the message can't be private and must omit this field. For details, see [Send private messages to Google Chat users](https://developers.google.com/chat/api/guides/v1/messages/private).",
        }).exactOptional(),
        quotedMessageMetadata: QuotedMessageMetadataSchema.meta({
          description:
            "Output only. Information about a message that's quoted by a Google Chat user in a space. Google Chat users can quote a message to reply to it.",
          readOnly: true,
        }).exactOptional(),
        sender: UserSchema.meta({
          description:
            'Output only. The user who created the message. If your Chat app [authenticates as a user](https://developers.google.com/chat/api/guides/auth/users), the output populates the [user](https://developers.google.com/chat/api/reference/rest/v1/User) `name` and `type`.',
          readOnly: true,
        }).exactOptional(),
        slashCommand: SlashCommandSchema.meta({
          description: 'Output only. Slash command information, if applicable.',
          readOnly: true,
        }).exactOptional(),
        space: SpaceSchema.meta({
          description:
            'If your Chat app [authenticates as a user](https://developers.google.com/chat/api/guides/auth/users), the output populates the [space](https://developers.google.com/chat/api/reference/rest/v1/spaces) `name`.',
        }).exactOptional(),
        text: z
          .string()
          .meta({
            description:
              'Plain-text body of the message. The first link to an image, video, or web page generates a [preview chip](https://developers.google.com/chat/how-tos/preview-links). You can also [@mention a Google Chat user](https://developers.google.com/chat/format-messages#messages-@mention), or everyone in the space. To learn about creating text messages, see [Send a text message](https://developers.google.com/chat/api/guides/v1/messages/create#create-text-messages).',
          })
          .exactOptional(),
        thread: ThreadSchema.meta({
          description:
            'The thread the message belongs to. For example usage, see [Start or reply to a message thread](https://developers.google.com/chat/api/guides/v1/messages/create#create-message-thread).',
        }).exactOptional(),
        threadReply: z
          .boolean()
          .meta({
            description:
              "Output only. When `true`, the message is a response in a reply thread. When `false`, the message is visible in the space's top-level conversation as either the first message of a thread or a message with no threaded replies. If the space doesn't support reply in threads, this field is always `false`.",
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(MessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentReactions: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListReactionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentReactions: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        emoji: EmojiSchema.meta({ description: 'The emoji used in the reaction.' }).exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The resource name of the reaction. Format: `spaces/{space}/messages/{message}/reactions/{reaction}`',
          })
          .exactOptional(),
        user: UserSchema.meta({
          description: 'Output only. The user who created the reaction.',
          readOnly: true,
        }).exactOptional(),
      }),
    )
    .output(ReactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
