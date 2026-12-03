import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  getV1MediaResourceName: oc
    .route({
      method: 'GET',
      path: '/v1/media/{resourceName}',
      tags: ['media'],
      description:
        'Downloads media. Download is supported on the URI `/v1/media/{+name}?alt=media`.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceName: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(MediaSchema),
  getV1Spaces: oc
    .route({
      method: 'GET',
      path: '/v1/spaces',
      tags: ['spaces'],
      description:
        "Lists spaces the caller is a member of. Group chats and DMs aren't listed until the first message is sent. For an example, see [List spaces](https://developers.google.com/chat/api/guides/v1/spaces/list). Requires [authentication](https://developers.google.com/chat/api/guides/auth). Supports [app authentication](https://developers.google.com/chat/api/guides/auth/service-accounts) and [user authentication](https://developers.google.com/chat/api/guides/auth/users). Lists spaces visible to the caller or authenticated user. Group chats and DMs aren't listed until the first message is sent.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListSpacesResponseSchema),
  postV1Spaces: oc
    .route({
      method: 'POST',
      path: '/v1/spaces',
      tags: ['spaces'],
      description:
        "Creates a named space. Spaces grouped by topics aren't supported. For an example, see [Create a space](https://developers.google.com/chat/api/guides/v1/spaces/create). If you receive the error message `ALREADY_EXISTS` when creating a space, try a different `displayName`. An existing space within the Google Workspace organization might already use this display name. Requires [user authentication](https://developers.google.com/chat/api/guides/auth/users).",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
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
        spaceDetails: SpaceDetailsSchema.exactOptional(),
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
    .output(SpaceSchema),
  getV1SpacesFindDirectMessage: oc
    .route({
      method: 'GET',
      path: '/v1/spaces:findDirectMessage',
      tags: ['spaces'],
      description:
        'Returns the existing direct message with the specified user. If no direct message space is found, returns a `404 NOT_FOUND` error. For an example, see [Find a direct message](/chat/api/guides/v1/spaces/find-direct-message). With [user authentication](https://developers.google.com/chat/api/guides/auth/users), returns the direct message space between the specified user and the authenticated user. With [app authentication](https://developers.google.com/chat/api/guides/auth/service-accounts), returns the direct message space between the specified user and the calling Chat app. Requires [user authentication](https://developers.google.com/chat/api/guides/auth/users) or [app authentication](https://developers.google.com/chat/api/guides/auth/service-accounts).',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .output(SpaceSchema),
  postV1SpacesSetup: oc
    .route({
      method: 'POST',
      path: '/v1/spaces:setup',
      tags: ['spaces'],
      description:
        "Creates a space and adds specified users to it. The calling user is automatically added to the space, and shouldn't be specified as a membership in the request. For an example, see [Set up a space](https://developers.google.com/chat/api/guides/v1/spaces/set-up). To specify the human members to add, add memberships with the appropriate `member.name` in the `SetUpSpaceRequest`. To add a human user, use `users/{user}`, where `{user}` can be the email address for the user. For users in the same Workspace organization `{user}` can also be the `id` for the person from the People API, or the `id` for the user in the Directory API. For example, if the People API Person profile ID for `user@example.com` is `123456789`, you can add the user to the space by setting the `membership.member.name` to `users/user@example.com` or `users/123456789`. For a space or group chat, if the caller blocks or is blocked by some members, then those members aren't added to the created space. To create a direct message (DM) between the calling user and another human user, specify exactly one membership to represent the human user. If one user blocks the other, the request fails and the DM isn't created. To create a DM between the calling user and the calling app, set `Space.singleUserBotDm` to `true` and don't specify any memberships. You can only use this method to set up a DM with the calling app. To add the calling app as a member of a space or an existing DM between two human users, see [create a membership](https://developers.google.com/chat/api/guides/v1/members/create). If a DM already exists between two users, even when one user blocks the other at the time a request is made, then the existing DM is returned. Spaces with threaded replies aren't supported. If you receive the error message `ALREADY_EXISTS` when setting up a space, try a different `displayName`. An existing space within the Google Workspace organization might already use this display name. Requires [user authentication](https://developers.google.com/chat/api/guides/auth/users).",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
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
        space: SpaceSchema.exactOptional(),
      }),
    )
    .output(SpaceSchema),
  getV1Name: oc
    .route({
      method: 'GET',
      path: '/v1/{name}',
      tags: ['spaces'],
      description:
        'Gets the metadata of a message attachment. The attachment data is fetched using the [media API](https://developers.google.com/chat/api/reference/rest/v1/media/download). For an example, see [Get a message attachment](https://developers.google.com/chat/api/guides/v1/media-and-attachments/get). Requires [app authentication](https://developers.google.com/chat/api/guides/auth/service-accounts).',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(AttachmentSchema),
  putV1Name: oc
    .route({
      method: 'PUT',
      path: '/v1/{name}',
      tags: ['spaces'],
      description:
        "Updates a message. There's a difference between the `patch` and `update` methods. The `patch` method uses a `patch` request while the `update` method uses a `put` request. We recommend using the `patch` method. For an example, see [Update a message](https://developers.google.com/chat/api/guides/v1/messages/update). Requires [authentication](https://developers.google.com/chat/api/guides/auth). Supports [app authentication](https://developers.google.com/chat/api/guides/auth/service-accounts) and [user authentication](https://developers.google.com/chat/api/guides/auth/users). When using app authentication, requests can only update messages created by the calling Chat app.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        allowMissing: z.stringbool().exactOptional(),
        updateMask: z.string().exactOptional(),
        actionResponse: ActionResponseSchema.exactOptional(),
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
        deletionMetadata: DeletionMetadataSchema.exactOptional(),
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
        matchedUrl: MatchedUrlSchema.exactOptional(),
        privateMessageViewer: UserSchema.exactOptional(),
        quotedMessageMetadata: QuotedMessageMetadataSchema.exactOptional(),
        sender: UserSchema.exactOptional(),
        slashCommand: SlashCommandSchema.exactOptional(),
        space: SpaceSchema.exactOptional(),
        text: z
          .string()
          .meta({
            description:
              'Plain-text body of the message. The first link to an image, video, or web page generates a [preview chip](https://developers.google.com/chat/how-tos/preview-links). You can also [@mention a Google Chat user](https://developers.google.com/chat/format-messages#messages-@mention), or everyone in the space. To learn about creating text messages, see [Send a text message](https://developers.google.com/chat/api/guides/v1/messages/create#create-text-messages).',
          })
          .exactOptional(),
        thread: ThreadSchema.exactOptional(),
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
    .output(MessageSchema),
  deleteV1Name: oc
    .route({
      method: 'DELETE',
      path: '/v1/{name}',
      tags: ['spaces'],
      description:
        'Deletes a reaction to a message. For an example, see [Delete a reaction](https://developers.google.com/chat/api/guides/v1/reactions/delete). Requires [user authentication](https://developers.google.com/chat/api/guides/auth/users).',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        force: z.stringbool().exactOptional(),
      }),
    )
    .output(EmptySchema),
  patchV1Name: oc
    .route({
      method: 'PATCH',
      path: '/v1/{name}',
      tags: ['spaces'],
      description:
        "Updates a message. There's a difference between the `patch` and `update` methods. The `patch` method uses a `patch` request while the `update` method uses a `put` request. We recommend using the `patch` method. For an example, see [Update a message](https://developers.google.com/chat/api/guides/v1/messages/update). Requires [authentication](https://developers.google.com/chat/api/guides/auth). Supports [app authentication](https://developers.google.com/chat/api/guides/auth/service-accounts) and [user authentication](https://developers.google.com/chat/api/guides/auth/users). When using app authentication, requests can only update messages created by the calling Chat app.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        allowMissing: z.stringbool().exactOptional(),
        updateMask: z.string().exactOptional(),
        actionResponse: ActionResponseSchema.exactOptional(),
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
        deletionMetadata: DeletionMetadataSchema.exactOptional(),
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
        matchedUrl: MatchedUrlSchema.exactOptional(),
        privateMessageViewer: UserSchema.exactOptional(),
        quotedMessageMetadata: QuotedMessageMetadataSchema.exactOptional(),
        sender: UserSchema.exactOptional(),
        slashCommand: SlashCommandSchema.exactOptional(),
        space: SpaceSchema.exactOptional(),
        text: z
          .string()
          .meta({
            description:
              'Plain-text body of the message. The first link to an image, video, or web page generates a [preview chip](https://developers.google.com/chat/how-tos/preview-links). You can also [@mention a Google Chat user](https://developers.google.com/chat/format-messages#messages-@mention), or everyone in the space. To learn about creating text messages, see [Send a text message](https://developers.google.com/chat/api/guides/v1/messages/create#create-text-messages).',
          })
          .exactOptional(),
        thread: ThreadSchema.exactOptional(),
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
    .output(MessageSchema),
  postV1NameCompleteImport: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:completeImport',
      tags: ['spaces'],
      description:
        'Completes the [import process](https://developers.google.com/chat/api/guides/import-data) for the specified space and makes it visible to users. Requires app authentication and domain-wide delegation. For more information, see [Authorize Google Chat apps to import data](https://developers.google.com/chat/api/guides/authorize-import).',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(CompleteImportSpaceResponseSchema),
  postV1ParentAttachmentsUpload: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/attachments:upload',
      tags: ['media'],
      description:
        "Uploads an attachment. For an example, see [Upload media as a file attachment](https://developers.google.com/chat/api/guides/v1/media-and-attachments/upload). Requires user [authentication](https://developers.google.com/chat/api/guides/auth/users). You can upload attachments up to 200 MB. Certain file types aren't supported. For details, see [File types blocked by Google Chat](https://support.google.com/chat/answer/7651457?&co=GENIE.Platform%3DDesktop#File%20types%20blocked%20in%20Google%20Chat).",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(UploadAttachmentResponseSchema),
  getV1ParentMembers: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/members',
      tags: ['spaces'],
      description:
        'Lists memberships in a space. For an example, see [List memberships](https://developers.google.com/chat/api/guides/v1/members/list). Listing memberships with [app authentication](https://developers.google.com/chat/api/guides/auth/service-accounts) lists memberships in spaces that the Chat app has access to, but excludes Chat app memberships, including its own. Listing memberships with [User authentication](https://developers.google.com/chat/api/guides/auth/users) lists memberships in spaces that the authenticated user has access to. Requires [authentication](https://developers.google.com/chat/api/guides/auth). Supports [app authentication](https://developers.google.com/chat/api/guides/auth/service-accounts) and [user authentication](https://developers.google.com/chat/api/guides/auth/users).',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        showGroups: z.stringbool().exactOptional(),
        showInvited: z.stringbool().exactOptional(),
      }),
    )
    .output(ListMembershipsResponseSchema),
  postV1ParentMembers: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/members',
      tags: ['spaces'],
      description:
        "Creates a human membership or app membership for the calling app. Creating memberships for other apps isn't supported. For an example, see [ Create a membership](https://developers.google.com/chat/api/guides/v1/members/create). When creating a membership, if the specified member has their auto-accept policy turned off, then they're invited, and must accept the space invitation before joining. Otherwise, creating a membership adds the member directly to the specified space. Requires [user authentication](https://developers.google.com/chat/api/guides/auth/users). To specify the member to add, set the `membership.member.name` in the `CreateMembershipRequest`: - To add the calling app to a space or a direct message between two human users, use `users/app`. Unable to add other apps to the space. - To add a human user, use `users/{user}`, where `{user}` can be the email address for the user. For users in the same Workspace organization `{user}` can also be the `id` for the person from the People API, or the `id` for the user in the Directory API. For example, if the People API Person profile ID for `user@example.com` is `123456789`, you can add the user to the space by setting the `membership.member.name` to `users/user@example.com` or `users/123456789`.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
        groupMember: GroupSchema.exactOptional(),
        member: UserSchema.exactOptional(),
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
    .output(MembershipSchema),
  getV1ParentMessages: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/messages',
      tags: ['spaces'],
      description:
        'Lists messages in a space that the caller is a member of, including messages from blocked members and spaces. For an example, see [List messages](/chat/api/guides/v1/messages/list). Requires [user authentication](https://developers.google.com/chat/api/guides/auth/users).',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        showDeleted: z.stringbool().exactOptional(),
      }),
    )
    .output(ListMessagesResponseSchema),
  postV1ParentMessages: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/messages',
      tags: ['spaces'],
      description:
        'Creates a message in a Google Chat space. For an example, see [Create a message](https://developers.google.com/chat/api/guides/v1/messages/create). Calling this method requires [authentication](https://developers.google.com/chat/api/guides/auth) and supports the following authentication types: - For text messages, user authentication or app authentication are supported. - For card messages, only app authentication is supported. (Only Chat apps can create card messages.)',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
        actionResponse: ActionResponseSchema.exactOptional(),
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
        deletionMetadata: DeletionMetadataSchema.exactOptional(),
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
        matchedUrl: MatchedUrlSchema.exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Resource name of the message. Format: `spaces/{space}/messages/{message}` Where `{space}` is the ID of the space where the message is posted and `{message}` is a system-assigned ID for the message. For example, `spaces/AAAAAAAAAAA/messages/BBBBBBBBBBB.BBBBBBBBBBB`. If you set a custom ID when you create a message, you can use this ID to specify the message in a request by replacing `{message}` with the value from the `clientAssignedMessageId` field. For example, `spaces/AAAAAAAAAAA/messages/client-custom-name`. For details, see [Name a message](https://developers.google.com/chat/api/guides/v1/messages/create#name_a_created_message).',
          })
          .exactOptional(),
        privateMessageViewer: UserSchema.exactOptional(),
        quotedMessageMetadata: QuotedMessageMetadataSchema.exactOptional(),
        sender: UserSchema.exactOptional(),
        slashCommand: SlashCommandSchema.exactOptional(),
        space: SpaceSchema.exactOptional(),
        text: z
          .string()
          .meta({
            description:
              'Plain-text body of the message. The first link to an image, video, or web page generates a [preview chip](https://developers.google.com/chat/how-tos/preview-links). You can also [@mention a Google Chat user](https://developers.google.com/chat/format-messages#messages-@mention), or everyone in the space. To learn about creating text messages, see [Send a text message](https://developers.google.com/chat/api/guides/v1/messages/create#create-text-messages).',
          })
          .exactOptional(),
        thread: ThreadSchema.exactOptional(),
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
    .output(MessageSchema),
  getV1ParentReactions: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/reactions',
      tags: ['spaces'],
      description:
        'Lists reactions to a message. For an example, see [List reactions](https://developers.google.com/chat/api/guides/v1/reactions/list). Requires [user authentication](https://developers.google.com/chat/api/guides/auth/users).',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListReactionsResponseSchema),
  postV1ParentReactions: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/reactions',
      tags: ['spaces'],
      description:
        'Creates a reaction and adds it to a message. For an example, see [Create a reaction](https://developers.google.com/chat/api/guides/v1/reactions/create). Requires [user authentication](https://developers.google.com/chat/api/guides/auth/users). Only unicode emoji are supported.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        emoji: EmojiSchema.exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The resource name of the reaction. Format: `spaces/{space}/messages/{message}/reactions/{reaction}`',
          })
          .exactOptional(),
        user: UserSchema.exactOptional(),
      }),
    )
    .output(ReactionSchema),
}
