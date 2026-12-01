import { type } from 'arktype'

export const SourceSchema = type({ type: type('string').describe('source type') }).describe(
  'the source of the event.',
)

export type SourceSchema = typeof SourceSchema.infer

export const EventModeSchema = type("'active' | 'standby'").describe('Channel state.')

export type EventModeSchema = typeof EventModeSchema.infer

export const DeliveryContextSchema = type({
  isRedelivery: type('boolean').describe('Whether the webhook event is a redelivered one or not.'),
}).describe("webhook's delivery context information")

export type DeliveryContextSchema = typeof DeliveryContextSchema.infer

export const EventSchema = type({
  type: type('string').describe('Type of the event'),
  'source?': SourceSchema,
  timestamp: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Time of the event in milliseconds.'),
  mode: EventModeSchema,
  webhookEventId: type('string').describe(
    'Webhook Event ID. An ID that uniquely identifies a webhook event. This is a string in ULID format.',
  ),
  deliveryContext: DeliveryContextSchema,
}).describe('Webhook event')

export type EventSchema = typeof EventSchema.infer

export const CallbackRequestSchema = type({
  destination: type('string')
    .and(/^U[0-9a-f]{32}$/)
    .narrow((data, ctx) => [...data].length === 33 || ctx.mustBe('exactly 33 characters'))
    .describe(
      'User ID of a bot that should receive webhook events.\nThe user ID value is a string that matches the regular expression, `U[0-9a-f]{32}`.\n',
    ),
  events: type(EventSchema)
    .array()
    .describe(
      "Array of webhook event objects.\nThe LINE Platform may send an empty array that doesn't include a webhook event object to confirm communication.\n",
    ),
}).describe(
  'The request body contains a JSON object with the user ID of a bot that should receive webhook events and an array of webhook event objects.\n',
)

export type CallbackRequestSchema = typeof CallbackRequestSchema.infer

export const UserSourceSchema = type(SourceSchema).and(
  type({ 'userId?': type('string').describe('ID of the source user'), type: 'unknown' }),
)

export type UserSourceSchema = typeof UserSourceSchema.infer

export const GroupSourceSchema = type(SourceSchema).and(
  type({
    groupId: type('string').describe('Group ID of the source group chat'),
    'userId?': type('string').describe(
      'ID of the source user. Only included in message events. Only users of LINE for iOS and LINE for Android are included in userId.',
    ),
    type: 'unknown',
  }),
)

export type GroupSourceSchema = typeof GroupSourceSchema.infer

export const RoomSourceSchema = type(SourceSchema).and(
  type({
    'userId?': type('string').describe(
      'ID of the source user. Only included in message events. Only users of LINE for iOS and LINE for Android are included in userId.',
    ),
    roomId: type('string').describe('Room ID of the source multi-person chat'),
    type: 'unknown',
  }).describe('Source multi-person chat'),
)

export type RoomSourceSchema = typeof RoomSourceSchema.infer

export const MessageContentSchema = type({
  type: type('string').describe('Type'),
  id: type('string').describe('Message ID'),
})

export type MessageContentSchema = typeof MessageContentSchema.infer

export const MessageEventSchema = type(EventSchema)
  .and(type({ 'replyToken?': 'string', message: MessageContentSchema, type: 'unknown' }))
  .describe('Webhook event object which contains the sent message.')

export type MessageEventSchema = typeof MessageEventSchema.infer

export const ContentProviderSchema = type({
  type: type("'line' | 'external'").describe('Provider of the image file.'),
  'originalContentUrl?': type('string.url').describe(
    'URL of the image file. Only included when contentProvider.type is external.',
  ),
  'previewImageUrl?': type('string.url').describe(
    'URL of the preview image. Only included when contentProvider.type is external.',
  ),
}).describe('Provider of the media file.')

export type ContentProviderSchema = typeof ContentProviderSchema.infer

export const EmojiSchema = type({
  index: type('number.integer').describe(
    'Index position for a character in text, with the first character being at position 0.',
  ),
  length: type('number.integer').describe(
    'The length of the LINE emoji string. For LINE emoji (hello), 7 is the length.',
  ),
  productId: type('string').describe('Product ID for a LINE emoji set.'),
  emojiId: type('string').describe('ID for a LINE emoji inside a set.'),
})

export type EmojiSchema = typeof EmojiSchema.infer

export const MentioneeSchema = type({
  type: type('string').describe('Mentioned target.'),
  index: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Index position of the user mention for a character in text, with the first character being at position 0.',
  ),
  length: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The length of the text of the mentioned user. For a mention @example, 8 is the length.',
  ),
})

export type MentioneeSchema = typeof MentioneeSchema.infer

export const MentionSchema = type({
  mentionees: type(MentioneeSchema)
    .array()
    .describe('Array of one or more mention objects. Max: 20 mentions'),
})

export type MentionSchema = typeof MentionSchema.infer

export const TextMessageContentSchema = type(MessageContentSchema).and(
  type({
    text: type('string').describe('Message text.'),
    'emojis?': type(EmojiSchema)
      .array()
      .describe(
        'Array of one or more LINE emoji objects. Only included in the message event when the text property contains a LINE emoji.',
      ),
    'mention?': MentionSchema,
    quoteToken: type('string').describe('Quote token to quote this message.\n'),
    'quotedMessageId?': type('string').describe(
      'Message ID of a quoted message. Only included when the received message quotes a past message.',
    ),
    'markAsReadToken?': type('string').describe('Token used to mark the message as read.\n'),
  }),
)

export type TextMessageContentSchema = typeof TextMessageContentSchema.infer

export const UserMentioneeSchema = type(MentioneeSchema)
  .and(
    type({
      'userId?': type('string').describe(
        'User ID of the mentioned user. Only included if mention.mentions[].type is user and the user consents to the LINE Official Account obtaining their user profile information.',
      ),
      'isSelf?': type('boolean').describe(
        'Whether the mentioned user is the bot that receives the webhook.',
      ),
    }),
  )
  .describe('Mentioned target is user')

export type UserMentioneeSchema = typeof UserMentioneeSchema.infer

export const AllMentioneeSchema = type(MentioneeSchema)
  .and(type({}))
  .describe('Mentioned target is entire group')

export type AllMentioneeSchema = typeof AllMentioneeSchema.infer

export const ImageSetSchema = type({
  id: type('string').describe(
    'Image set ID. Only included when multiple images are sent simultaneously.',
  ),
  'index?': type('number.integer').describe(
    "An index starting from 1, indicating the image number in a set of images sent simultaneously. Only included when multiple images are sent simultaneously. However, it won't be included if the sender is using LINE 11.15 or earlier for Android.",
  ),
  'total?': type('number.integer').describe('The total number of images sent simultaneously.'),
})

export type ImageSetSchema = typeof ImageSetSchema.infer

export const ImageMessageContentSchema = type(MessageContentSchema).and(
  type({
    contentProvider: ContentProviderSchema,
    'imageSet?': ImageSetSchema,
    quoteToken: type('string').describe('Quote token to quote this message.\n'),
    'markAsReadToken?': type('string').describe('Token used to mark the message as read.\n'),
  }),
)

export type ImageMessageContentSchema = typeof ImageMessageContentSchema.infer

export const VideoMessageContentSchema = type(MessageContentSchema).and(
  type({
    'duration?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Length of video file (milliseconds)'),
    contentProvider: ContentProviderSchema,
    quoteToken: type('string').describe('Quote token to quote this message.\n'),
    'markAsReadToken?': type('string').describe('Token used to mark the message as read.\n'),
  }).describe(
    'Message object which contains the video content sent from the source. The preview image is displayed in the chat and the video is played when the image is tapped.',
  ),
)

export type VideoMessageContentSchema = typeof VideoMessageContentSchema.infer

export const AudioMessageContentSchema = type(MessageContentSchema).and(
  type({
    contentProvider: ContentProviderSchema,
    'duration?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Length of audio file (milliseconds)'),
    'markAsReadToken?': type('string').describe('Token used to mark the message as read.\n'),
  }).describe('Message object which contains the audio content sent from the source.'),
)

export type AudioMessageContentSchema = typeof AudioMessageContentSchema.infer

export const FileMessageContentSchema = type(MessageContentSchema).and(
  type({
    fileName: type('string').describe('File name'),
    fileSize: type('number.integer').describe('File size in bytes'),
    'markAsReadToken?': type('string').describe('Token used to mark the message as read.\n'),
  }).describe('Message object which contains the file sent from the source.'),
)

export type FileMessageContentSchema = typeof FileMessageContentSchema.infer

export const LocationMessageContentSchema = type(MessageContentSchema).and(
  type({
    'title?': type('string').describe('Title'),
    'address?': type('string').describe('Address'),
    latitude: type('number').describe('Latitude'),
    longitude: type('number').describe('Longitude'),
    'markAsReadToken?': type('string').describe('Token used to mark the message as read.\n'),
  }).describe('Message object which contains the location data sent from the source.'),
)

export type LocationMessageContentSchema = typeof LocationMessageContentSchema.infer

export const StickerMessageContentSchema = type(MessageContentSchema).and(
  type({
    packageId: type('string').describe('Package ID'),
    stickerId: type('string').describe('Sticker ID'),
    stickerResourceType:
      "'STATIC' | 'ANIMATION' | 'SOUND' | 'ANIMATION_SOUND' | 'POPUP' | 'POPUP_SOUND' | 'CUSTOM' | 'MESSAGE' | 'NAME_TEXT' | 'PER_STICKER_TEXT'",
    'keywords?': type('string[]')
      .and(type('unknown[] <= 15'))
      .describe(
        'Array of up to 15 keywords describing the sticker.\nIf a sticker has 16 or more keywords, a random selection of 15 keywords will be returned.\nThe keyword selection is random for each event, so different keywords may be returned for the same sticker.\n',
      ),
    'text?': type('string')
      .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
      .describe(
        'Any text entered by the user. This property is only included for message stickers.\nMax character limit: 100\n',
      ),
    quoteToken: type('string').describe('Quote token to quote this message.\n'),
    'quotedMessageId?': type('string').describe(
      'Message ID of a quoted message. Only included when the received message quotes a past message.\n',
    ),
    'markAsReadToken?': type('string').describe('Token used to mark the message as read.\n\n'),
  }).describe('Message object which contains the sticker data sent from the source.'),
)

export type StickerMessageContentSchema = typeof StickerMessageContentSchema.infer

export const UnsendDetailSchema = type({
  messageId: type('string').describe('The message ID of the unsent message'),
})

export type UnsendDetailSchema = typeof UnsendDetailSchema.infer

export const UnsendEventSchema = type(EventSchema)
  .and(type({ unsend: UnsendDetailSchema }))
  .describe('Event object for when the user unsends a message.')

export type UnsendEventSchema = typeof UnsendEventSchema.infer

export const FollowDetailSchema = type({
  isUnblocked: type('boolean').describe(
    'Whether a user has added your LINE Official Account as a friend or unblocked.',
  ),
})

export type FollowDetailSchema = typeof FollowDetailSchema.infer

export const FollowEventSchema = type(EventSchema)
  .and(
    type({
      replyToken: type('string').describe('Reply token used to send reply message to this event'),
      follow: FollowDetailSchema,
    }),
  )
  .describe(
    'Event object for when your LINE Official Account is added as a friend (or unblocked). You can reply to follow events.',
  )

export type FollowEventSchema = typeof FollowEventSchema.infer

export const UnfollowEventSchema = type(EventSchema)
  .and(type({}))
  .describe('Event object for when your LINE Official Account is blocked.')

export type UnfollowEventSchema = typeof UnfollowEventSchema.infer

export const JoinEventSchema = type(EventSchema)
  .and(
    type({
      replyToken: type('string').describe('Reply token used to send reply message to this event'),
    }),
  )
  .describe(
    'Event object for when your LINE Official Account joins a group chat or multi-person chat. You can reply to join events.',
  )

export type JoinEventSchema = typeof JoinEventSchema.infer

export const LeaveEventSchema = type(EventSchema)
  .and(type({}))
  .describe(
    'Event object for when a user removes your LINE Official Account from a group chat or when your LINE Official Account leaves a group chat or multi-person chat.',
  )

export type LeaveEventSchema = typeof LeaveEventSchema.infer

export const JoinedMembersSchema = type({
  members: type(UserSourceSchema)
    .array()
    .describe('Users who joined. Array of source user objects.'),
})

export type JoinedMembersSchema = typeof JoinedMembersSchema.infer

export const MemberJoinedEventSchema = type(EventSchema)
  .and(
    type({
      replyToken: type('string').describe('Reply token used to send reply message to this event'),
      joined: JoinedMembersSchema,
    }),
  )
  .describe(
    'Event object for when a user joins a group chat or multi-person chat that the LINE Official Account is in.',
  )

export type MemberJoinedEventSchema = typeof MemberJoinedEventSchema.infer

export const LeftMembersSchema = type({
  members: type(UserSourceSchema).array().describe('Users who left. Array of source user objects.'),
})

export type LeftMembersSchema = typeof LeftMembersSchema.infer

export const MemberLeftEventSchema = type(EventSchema)
  .and(type({ left: LeftMembersSchema }))
  .describe(
    'Event object for when a user leaves a group chat or multi-person chat that the LINE Official Account is in.',
  )

export type MemberLeftEventSchema = typeof MemberLeftEventSchema.infer

export const PostbackContentSchema = type({
  data: type('string').describe('Postback data'),
  'params?': type({ '[string]': 'string' }),
})

export type PostbackContentSchema = typeof PostbackContentSchema.infer

export const PostbackEventSchema = type(EventSchema)
  .and(
    type({
      'replyToken?': type('string').describe(
        'Reply token used to send reply message to this event',
      ),
      postback: PostbackContentSchema,
    }),
  )
  .describe(
    'Event object for when a user performs a postback action which initiates a postback. You can reply to postback events.',
  )

export type PostbackEventSchema = typeof PostbackEventSchema.infer

export const VideoPlayCompleteSchema = type({
  trackingId: type('string').describe(
    'ID used to identify a video. Returns the same value as the trackingId assigned to the video message.',
  ),
})

export type VideoPlayCompleteSchema = typeof VideoPlayCompleteSchema.infer

export const VideoPlayCompleteEventSchema = type(EventSchema)
  .and(
    type({
      replyToken: type('string').describe('Reply token used to send reply message to this event'),
      videoPlayComplete: VideoPlayCompleteSchema,
    }),
  )
  .describe(
    'Event for when a user finishes viewing a video at least once with the specified trackingId sent by the LINE Official Account.',
  )

export type VideoPlayCompleteEventSchema = typeof VideoPlayCompleteEventSchema.infer

export const BeaconContentSchema = type({
  hwid: type('string').describe('Hardware ID of the beacon that was detected'),
  type: type("'enter' | 'banner' | 'stay'").describe('Type of beacon event.'),
  'dm?': type('string').describe('Device message of beacon that was detected.'),
})

export type BeaconContentSchema = typeof BeaconContentSchema.infer

export const BeaconEventSchema = type(EventSchema)
  .and(
    type({
      replyToken: type('string').describe('Reply token used to send reply message to this event'),
      beacon: BeaconContentSchema,
    }),
  )
  .describe(
    'Event object for when a user enters the range of a LINE Beacon. You can reply to beacon events.',
  )

export type BeaconEventSchema = typeof BeaconEventSchema.infer

export const LinkContentSchema = type({
  result: type("'ok' | 'failed'").describe(
    'One of the following values to indicate whether linking the account was successful or not',
  ),
  nonce: type('string').describe('Specified nonce (number used once) when verifying the user ID.'),
}).describe('Content of the account link event.')

export type LinkContentSchema = typeof LinkContentSchema.infer

export const AccountLinkEventSchema = type(EventSchema)
  .and(
    type({
      'replyToken?': type('string').describe(
        "Reply token used to send reply message to this event. This property won't be included if linking the account has failed.",
      ),
      link: LinkContentSchema,
    }),
  )
  .describe(
    "Event object for when a user has linked their LINE account with a provider's service account. You can reply to account link events.",
  )

export type AccountLinkEventSchema = typeof AccountLinkEventSchema.infer

export const MembershipContentSchema = type({
  type: type('string').describe('Type of membership event.'),
  membershipId: 'unknown',
}).describe('Content of the membership event.')

export type MembershipContentSchema = typeof MembershipContentSchema.infer

export const MembershipEventSchema = type(EventSchema)
  .and(
    type({
      replyToken: type('string').describe('Reply token used to send reply message to this event'),
      membership: MembershipContentSchema,
    }),
  )
  .describe(
    "This event indicates that a user has subscribed (joined), unsubscribed (left), or renewed the bot's membership.",
  )

export type MembershipEventSchema = typeof MembershipEventSchema.infer

export const JoinedMembershipContentSchema = type(MembershipContentSchema).and(
  type({
    membershipId: type('number.integer').describe(
      'The ID of the membership that the user joined. This is defined for each membership.',
    ),
  }),
)

export type JoinedMembershipContentSchema = typeof JoinedMembershipContentSchema.infer

export const LeftMembershipContentSchema = type(MembershipContentSchema).and(
  type({
    membershipId: type('number.integer').describe(
      'The ID of the membership that the user left. This is defined for each membership.',
    ),
  }),
)

export type LeftMembershipContentSchema = typeof LeftMembershipContentSchema.infer

export const RenewedMembershipContentSchema = type(MembershipContentSchema).and(
  type({
    membershipId: type('number.integer').describe(
      'The ID of the membership that the user renewed. This is defined for each membership.',
    ),
  }),
)

export type RenewedMembershipContentSchema = typeof RenewedMembershipContentSchema.infer

export const ModuleContentSchema = type({ type: type('string').describe('Type') })

export type ModuleContentSchema = typeof ModuleContentSchema.infer

export const ModuleEventSchema = type(EventSchema)
  .and(type({ module: ModuleContentSchema }))
  .describe(
    'This event indicates that the module channel has been attached to the LINE Official Account. Sent to the webhook URL server of the module channel.',
  )

export type ModuleEventSchema = typeof ModuleEventSchema.infer

export const AttachedModuleContentSchema = type(ModuleContentSchema).and(
  type({
    botId: type('string').describe('User ID of the bot on the attached LINE Official Account'),
    scopes: type('string[]').describe(
      'An array of strings indicating the scope permitted by the admin of the LINE Official Account.',
    ),
  }),
)

export type AttachedModuleContentSchema = typeof AttachedModuleContentSchema.infer

export const DetachedModuleContentSchema = type(ModuleContentSchema).and(
  type({
    botId: type('string').describe('Detached LINE Official Account bot user ID'),
    reason: type("'bot_deleted'").describe('Reason for detaching'),
  }),
)

export type DetachedModuleContentSchema = typeof DetachedModuleContentSchema.infer

export const ChatControlSchema = type({
  expireAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type ChatControlSchema = typeof ChatControlSchema.infer

export const ActivatedEventSchema = type(EventSchema)
  .and(type({ chatControl: ChatControlSchema }))
  .describe(
    'This event indicates that the module channel has been switched to Active Channel by calling the Acquire Control API. Sent to the webhook URL server of the module channel.',
  )

export type ActivatedEventSchema = typeof ActivatedEventSchema.infer

export const DeactivatedEventSchema = type(EventSchema)
  .and(type({}))
  .describe(
    'This event indicates that the module channel has been switched to Standby Channel by calling Acquire Control API or Release Control API. Sent to the webhook URL server of the module channel.',
  )

export type DeactivatedEventSchema = typeof DeactivatedEventSchema.infer

export const BotSuspendedEventSchema = type(EventSchema)
  .and(type({}))
  .describe(
    'This event indicates that the LINE Official Account has been suspended (Suspend). Sent to the webhook URL server of the module channel.',
  )

export type BotSuspendedEventSchema = typeof BotSuspendedEventSchema.infer

export const BotResumedEventSchema = type(EventSchema)
  .and(type({}))
  .describe(
    'This event indicates that the LINE Official Account has returned from the suspended state. Sent to the webhook URL server of the module channel.',
  )

export type BotResumedEventSchema = typeof BotResumedEventSchema.infer

export const PnpDeliverySchema = type({
  data: type('string').describe(
    'A hashed phone number string or a string specified by `X-Line-Delivery-Tag` header',
  ),
}).describe(
  'A delivery object containing a hashed phone number string or a string specified by `X-Line-Delivery-Tag` header',
)

export type PnpDeliverySchema = typeof PnpDeliverySchema.infer

export const PnpDeliveryCompletionEventSchema = type(EventSchema)
  .and(type({ delivery: PnpDeliverySchema }))
  .describe(
    'When a request is made to the LINE notification messages API and delivery of the LINE notification message to the user is completed, a dedicated webhook event (delivery completion event) is sent from the LINE Platform to the webhook URL of the bot server.',
  )

export type PnpDeliveryCompletionEventSchema = typeof PnpDeliveryCompletionEventSchema.infer

export const MessageEditedEventSchema = type(EventSchema)
  .and(type({ 'replyToken?': 'string', message: MessageContentSchema, type: 'unknown' }))
  .describe(
    'Webhook event object which contains the edited message. This event is triggered when a user edits a text message.\nCurrently, message editing is not available in one-on-one chats with LINE Official Accounts, so this event is only triggered in group chats.\nMultiple messageEdited webhook events may arrive out of order. The event with the largest timestamp represents the latest edit state.\n',
  )

export type MessageEditedEventSchema = typeof MessageEditedEventSchema.infer
