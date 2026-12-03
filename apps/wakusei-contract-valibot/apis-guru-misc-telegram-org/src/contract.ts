import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  BotCommandSchema,
  ChatMemberSchema,
  ChatPermissionsSchema,
  ChatSchema,
  FileSchema,
  ForceReplySchema,
  GameHighScoreSchema,
  InlineKeyboardMarkupSchema,
  InlineQueryResultSchema,
  LabeledPriceSchema,
  MessageEntitySchema,
  MessageIdSchema,
  MessageSchema,
  PassportElementErrorSchema,
  PollSchema,
  ReplyKeyboardMarkupSchema,
  ReplyKeyboardRemoveSchema,
  ShippingOptionSchema,
  StickerSetSchema,
  UpdateSchema,
  UserProfilePhotosSchema,
  UserSchema,
  WebhookInfoSchema,
} from './components'

export const contract = {
  postAddStickerToSet: oc
    .route({
      method: 'POST',
      path: '/addStickerToSet',
      description:
        'Use this method to add a new sticker to a set created by the bot. You **must** use exactly one of the fields *png\\_sticker* or *tgs\\_sticker*. Animated stickers can be added to animated sticker sets and only to them. Animated sticker sets can have up to 50 stickers. Static sticker sets can have up to 120 stickers. Returns *True* on success.',
    })
    .output(v.object({ ok: v.optional(v.boolean(), true), result: v.optional(v.boolean(), true) })),
  postAnswerCallbackQuery: oc
    .route({
      method: 'POST',
      path: '/answerCallbackQuery',
      description:
        'Use this method to send answers to callback queries sent from [inline keyboards](/bots#inline-keyboards-and-on-the-fly-updating). The answer will be displayed to the user as a notification at the top of the chat screen or as an alert. On success, *True* is returned.\n\nAlternatively, the user can be redirected to the specified Game URL. For this option to work, you must first create a game for your bot via [@Botfather](https://t.me/botfather) and accept the terms. Otherwise, you may use links like `t.me/your_bot?start=XXXX` that open your bot with a parameter.',
    })
    .input(
      v.object({
        cache_time: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.description(
            'The maximum amount of time in seconds that the result of the callback query may be cached client-side. Telegram apps will support caching starting in version 3.14. Defaults to 0.',
          ),
        ),
        callback_query_id: v.pipe(
          v.string(),
          v.description('Unique identifier for the query to be answered'),
        ),
        show_alert: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If *true*, an alert will be shown by the client instead of a notification at the top of the chat screen. Defaults to *false*.',
          ),
        ),
        text: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Text of the notification. If not specified, nothing will be shown to the user, 0-200 characters',
            ),
          ),
        ),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "URL that will be opened by the user's client. If you have created a [Game](https://core.telegram.org/bots/api/#game) and accepted the conditions via [@Botfather](https://t.me/botfather), specify the URL that opens your game — note that this will only work if the query comes from a [*callback\\_game*](https://core.telegram.org/bots/api/#inlinekeyboardbutton) button.  \n\nOtherwise, you may use links like `t.me/your_bot?start=XXXX` that open your bot with a parameter.",
            ),
          ),
        ),
      }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: v.optional(v.boolean(), true) })),
  postAnswerInlineQuery: oc
    .route({
      method: 'POST',
      path: '/answerInlineQuery',
      description:
        'Use this method to send answers to an inline query. On success, *True* is returned.  \nNo more than **50** results per query are allowed.',
    })
    .input(
      v.object({
        cache_time: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 300),
          v.description(
            'The maximum amount of time in seconds that the result of the inline query may be cached on the server. Defaults to 300.',
          ),
        ),
        inline_query_id: v.pipe(
          v.string(),
          v.description('Unique identifier for the answered query'),
        ),
        is_personal: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Pass *True*, if results may be cached on the server side only for the user that sent the query. By default, results may be returned to any user who sends the same query',
            ),
          ),
        ),
        next_offset: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Pass the offset that a client should send in the next query with the same text to receive more results. Pass an empty string if there are no more results or if you don't support pagination. Offset length can't exceed 64 bytes.",
            ),
          ),
        ),
        results: v.pipe(
          v.array(InlineQueryResultSchema),
          v.description('A JSON-serialized array of results for the inline query'),
        ),
        switch_pm_parameter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "[Deep-linking](/bots#deep-linking) parameter for the /start message sent to the bot when user presses the switch button. 1-64 characters, only `A-Z`, `a-z`, `0-9`, `_` and `-` are allowed.  \n\n*Example:* An inline bot that sends YouTube videos can ask the user to connect the bot to their YouTube account to adapt search results accordingly. To do this, it displays a 'Connect your YouTube account' button above the results, or even before showing any. The user presses the button, switches to a private chat with the bot and, in doing so, passes a start parameter that instructs the bot to return an oauth link. Once done, the bot can offer a [*switch\\_inline*](https://core.telegram.org/bots/api/#inlinekeyboardmarkup) button so that the user can easily return to the chat where they wanted to use the bot's inline capabilities.",
            ),
          ),
        ),
        switch_pm_text: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If passed, clients will display a button with specified text that switches the user to a private chat with the bot and sends the bot a start message with the parameter *switch\\_pm\\_parameter*',
            ),
          ),
        ),
      }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: v.optional(v.boolean(), true) })),
  postAnswerPreCheckoutQuery: oc
    .route({
      method: 'POST',
      path: '/answerPreCheckoutQuery',
      description:
        'Once the user has confirmed their payment and shipping details, the Bot API sends the final confirmation in the form of an [Update](https://core.telegram.org/bots/api/#update) with the field *pre\\_checkout\\_query*. Use this method to respond to such pre-checkout queries. On success, True is returned. **Note:** The Bot API must receive an answer within 10 seconds after the pre-checkout query was sent.',
    })
    .input(
      v.object({
        error_message: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required if *ok* is *False*. Error message in human readable form that explains the reason for failure to proceed with the checkout (e.g. "Sorry, somebody just bought the last of our amazing black T-shirts while you were busy filling out your payment details. Please choose a different color or garment!"). Telegram will display this message to the user.',
            ),
          ),
        ),
        ok: v.pipe(
          v.boolean(),
          v.description(
            'Specify *True* if everything is alright (goods are available, etc.) and the bot is ready to proceed with the order. Use *False* if there are any problems.',
          ),
        ),
        pre_checkout_query_id: v.pipe(
          v.string(),
          v.description('Unique identifier for the query to be answered'),
        ),
      }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: v.optional(v.boolean(), true) })),
  postAnswerShippingQuery: oc
    .route({
      method: 'POST',
      path: '/answerShippingQuery',
      description:
        'If you sent an invoice requesting a shipping address and the parameter *is\\_flexible* was specified, the Bot API will send an [Update](https://core.telegram.org/bots/api/#update) with a *shipping\\_query* field to the bot. Use this method to reply to shipping queries. On success, True is returned.',
    })
    .input(
      v.object({
        error_message: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required if *ok* is False. Error message in human readable form that explains why it is impossible to complete the order (e.g. "Sorry, delivery to your desired address is unavailable\'). Telegram will display this message to the user.',
            ),
          ),
        ),
        ok: v.pipe(
          v.boolean(),
          v.description(
            'Specify True if delivery to the specified address is possible and False if there are any problems (for example, if delivery to the specified address is not possible)',
          ),
        ),
        shipping_options: v.optional(
          v.pipe(
            v.array(ShippingOptionSchema),
            v.description(
              'Required if *ok* is True. A JSON-serialized array of available shipping options.',
            ),
          ),
        ),
        shipping_query_id: v.pipe(
          v.string(),
          v.description('Unique identifier for the query to be answered'),
        ),
      }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: v.optional(v.boolean(), true) })),
  postClose: oc
    .route({
      method: 'POST',
      path: '/close',
      description:
        "Use this method to close the bot instance before moving it from one local server to another. You need to delete the webhook before calling this method to ensure that the bot isn't launched again after server restart. The method will return error 429 in the first 10 minutes after the bot is launched. Returns *True* on success. Requires no parameters.",
    })
    .output(v.object({ ok: v.optional(v.boolean(), true), result: v.optional(v.boolean(), true) })),
  postCopyMessage: oc
    .route({
      method: 'POST',
      path: '/copyMessage',
      description:
        "Use this method to copy messages of any kind. The method is analogous to the method [forwardMessages](https://core.telegram.org/bots/api/#forwardmessages), but the copied message doesn't have a link to the original message. Returns the [MessageId](https://core.telegram.org/bots/api/#messageid) of the sent message on success.",
    })
    .input(
      v.object({
        allow_sending_without_reply: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Pass *True*, if the message should be sent even if the specified replied-to message is not found',
            ),
          ),
        ),
        caption: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'New caption for media, 0-1024 characters after entities parsing. If not specified, the original caption is kept',
            ),
          ),
        ),
        caption_entities: v.optional(
          v.pipe(
            v.array(MessageEntitySchema),
            v.description(
              'List of special entities that appear in the new caption, which can be specified instead of *parse\\_mode*',
            ),
          ),
        ),
        chat_id: v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.string()]),
          v.description(
            'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
          ),
        ),
        disable_notification: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
            ),
          ),
        ),
        from_chat_id: v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.string()]),
          v.description(
            'Unique identifier for the chat where the original message was sent (or channel username in the format `@channelusername`)',
          ),
        ),
        message_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Message identifier in the chat specified in *from\\_chat\\_id*'),
        ),
        parse_mode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Mode for parsing entities in the new caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
            ),
          ),
        ),
        reply_markup: v.optional(
          v.pipe(
            v.union([
              InlineKeyboardMarkupSchema,
              ReplyKeyboardMarkupSchema,
              ReplyKeyboardRemoveSchema,
              ForceReplySchema,
            ]),
            v.description(
              'Additional interface options. A JSON-serialized object for an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating), [custom reply keyboard](https://core.telegram.org/bots#keyboards), instructions to remove reply keyboard or to force a reply from the user.',
            ),
          ),
        ),
        reply_to_message_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('If the message is a reply, ID of the original message'),
          ),
        ),
      }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: MessageIdSchema })),
  postCreateNewStickerSet: oc
    .route({
      method: 'POST',
      path: '/createNewStickerSet',
      description:
        'Use this method to create a new sticker set owned by a user. The bot will be able to edit the sticker set thus created. You **must** use exactly one of the fields *png\\_sticker* or *tgs\\_sticker*. Returns *True* on success.',
    })
    .output(v.object({ ok: v.optional(v.boolean(), true), result: v.optional(v.boolean(), true) })),
  postDeleteChatPhoto: oc
    .route({
      method: 'POST',
      path: '/deleteChatPhoto',
      description:
        "Use this method to delete a chat photo. Photos can't be changed for private chats. The bot must be an administrator in the chat for this to work and must have the appropriate admin rights. Returns *True* on success.",
    })
    .input(
      v.object({
        chat_id: v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.string()]),
          v.description(
            'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
          ),
        ),
      }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: v.optional(v.boolean(), true) })),
  postDeleteChatStickerSet: oc
    .route({
      method: 'POST',
      path: '/deleteChatStickerSet',
      description:
        'Use this method to delete a group sticker set from a supergroup. The bot must be an administrator in the chat for this to work and must have the appropriate admin rights. Use the field *can\\_set\\_sticker\\_set* optionally returned in [getChat](https://core.telegram.org/bots/api/#getchat) requests to check if the bot can use this method. Returns *True* on success.',
    })
    .input(
      v.object({
        chat_id: v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.string()]),
          v.description(
            'Unique identifier for the target chat or username of the target supergroup (in the format `@supergroupusername`)',
          ),
        ),
      }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: v.optional(v.boolean(), true) })),
  postDeleteMessage: oc
    .route({
      method: 'POST',
      path: '/deleteMessage',
      description:
        'Use this method to delete a message, including service messages, with the following limitations:  \n\\- A message can only be deleted if it was sent less than 48 hours ago.  \n\\- A dice message in a private chat can only be deleted if it was sent more than 24 hours ago.  \n\\- Bots can delete outgoing messages in private chats, groups, and supergroups.  \n\\- Bots can delete incoming messages in private chats.  \n\\- Bots granted *can\\_post\\_messages* permissions can delete outgoing messages in channels.  \n\\- If the bot is an administrator of a group, it can delete any message there.  \n\\- If the bot has *can\\_delete\\_messages* permission in a supergroup or a channel, it can delete any message there.  \nReturns *True* on success.',
    })
    .input(
      v.object({
        chat_id: v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.string()]),
          v.description(
            'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
          ),
        ),
        message_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Identifier of the message to delete'),
        ),
      }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: v.optional(v.boolean(), true) })),
  postDeleteStickerFromSet: oc
    .route({
      method: 'POST',
      path: '/deleteStickerFromSet',
      description:
        'Use this method to delete a sticker from a set created by the bot. Returns *True* on success.',
    })
    .input(
      v.object({ sticker: v.pipe(v.string(), v.description('File identifier of the sticker')) }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: v.optional(v.boolean(), true) })),
  postDeleteWebhook: oc
    .route({
      method: 'POST',
      path: '/deleteWebhook',
      description:
        'Use this method to remove webhook integration if you decide to switch back to [getUpdates](https://core.telegram.org/bots/api/#getupdates). Returns *True* on success.',
    })
    .input(
      v.partial(
        v.object({
          drop_pending_updates: v.pipe(
            v.boolean(),
            v.description('Pass *True* to drop all pending updates'),
          ),
        }),
      ),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: v.optional(v.boolean(), true) })),
  postEditMessageCaption: oc
    .route({
      method: 'POST',
      path: '/editMessageCaption',
      description:
        'Use this method to edit captions of messages. On success, if the edited message is not an inline message, the edited [Message](https://core.telegram.org/bots/api/#message) is returned, otherwise *True* is returned.',
    })
    .input(
      v.partial(
        v.object({
          caption: v.pipe(
            v.string(),
            v.description('New caption of the message, 0-1024 characters after entities parsing'),
          ),
          caption_entities: v.pipe(
            v.array(MessageEntitySchema),
            v.description(
              'List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
            ),
          ),
          chat_id: v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.string()]),
            v.description(
              'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
            ),
          ),
          inline_message_id: v.pipe(
            v.string(),
            v.description(
              'Required if *chat\\_id* and *message\\_id* are not specified. Identifier of the inline message',
            ),
          ),
          message_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Required if *inline\\_message\\_id* is not specified. Identifier of the message to edit',
            ),
          ),
          parse_mode: v.pipe(
            v.string(),
            v.description(
              'Mode for parsing entities in the message caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
            ),
          ),
          reply_markup: InlineKeyboardMarkupSchema,
        }),
      ),
    )
    .output(
      v.object({
        ok: v.optional(v.boolean(), true),
        result: v.union([MessageSchema, v.optional(v.boolean(), true)]),
      }),
    ),
  postEditMessageLiveLocation: oc
    .route({
      method: 'POST',
      path: '/editMessageLiveLocation',
      description:
        'Use this method to edit live location messages. A location can be edited until its *live\\_period* expires or editing is explicitly disabled by a call to [stopMessageLiveLocation](https://core.telegram.org/bots/api/#stopmessagelivelocation). On success, if the edited message is not an inline message, the edited [Message](https://core.telegram.org/bots/api/#message) is returned, otherwise *True* is returned.',
    })
    .input(
      v.object({
        chat_id: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.string()]),
            v.description(
              'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
            ),
          ),
        ),
        heading: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
            ),
          ),
        ),
        horizontal_accuracy: v.optional(
          v.pipe(
            v.number(),
            v.description('The radius of uncertainty for the location, measured in meters; 0-1500'),
          ),
        ),
        inline_message_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required if *chat\\_id* and *message\\_id* are not specified. Identifier of the inline message',
            ),
          ),
        ),
        latitude: v.pipe(v.number(), v.description('Latitude of new location')),
        longitude: v.pipe(v.number(), v.description('Longitude of new location')),
        message_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Required if *inline\\_message\\_id* is not specified. Identifier of the message to edit',
            ),
          ),
        ),
        proximity_alert_radius: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
            ),
          ),
        ),
        reply_markup: v.optional(InlineKeyboardMarkupSchema),
      }),
    )
    .output(
      v.object({
        ok: v.optional(v.boolean(), true),
        result: v.union([MessageSchema, v.optional(v.boolean(), true)]),
      }),
    ),
  postEditMessageMedia: oc
    .route({
      method: 'POST',
      path: '/editMessageMedia',
      description:
        "Use this method to edit animation, audio, document, photo, or video messages. If a message is part of a message album, then it can be edited only to an audio for audio albums, only to a document for document albums and to a photo or a video otherwise. When an inline message is edited, a new file can't be uploaded. Use a previously uploaded file via its file\\_id or specify a URL. On success, if the edited message was sent by the bot, the edited [Message](https://core.telegram.org/bots/api/#message) is returned, otherwise *True* is returned.",
    })
    .output(
      v.object({
        ok: v.optional(v.boolean(), true),
        result: v.union([MessageSchema, v.optional(v.boolean(), true)]),
      }),
    ),
  postEditMessageReplyMarkup: oc
    .route({
      method: 'POST',
      path: '/editMessageReplyMarkup',
      description:
        'Use this method to edit only the reply markup of messages. On success, if the edited message is not an inline message, the edited [Message](https://core.telegram.org/bots/api/#message) is returned, otherwise *True* is returned.',
    })
    .input(
      v.partial(
        v.object({
          chat_id: v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.string()]),
            v.description(
              'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
            ),
          ),
          inline_message_id: v.pipe(
            v.string(),
            v.description(
              'Required if *chat\\_id* and *message\\_id* are not specified. Identifier of the inline message',
            ),
          ),
          message_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Required if *inline\\_message\\_id* is not specified. Identifier of the message to edit',
            ),
          ),
          reply_markup: InlineKeyboardMarkupSchema,
        }),
      ),
    )
    .output(
      v.object({
        ok: v.optional(v.boolean(), true),
        result: v.union([MessageSchema, v.optional(v.boolean(), true)]),
      }),
    ),
  postEditMessageText: oc
    .route({
      method: 'POST',
      path: '/editMessageText',
      description:
        'Use this method to edit text and [game](https://core.telegram.org/bots/api/#games) messages. On success, if the edited message is not an inline message, the edited [Message](https://core.telegram.org/bots/api/#message) is returned, otherwise *True* is returned.',
    })
    .input(
      v.object({
        chat_id: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.string()]),
            v.description(
              'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
            ),
          ),
        ),
        disable_web_page_preview: v.optional(
          v.pipe(v.boolean(), v.description('Disables link previews for links in this message')),
        ),
        entities: v.optional(
          v.pipe(
            v.array(MessageEntitySchema),
            v.description(
              'List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
            ),
          ),
        ),
        inline_message_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required if *chat\\_id* and *message\\_id* are not specified. Identifier of the inline message',
            ),
          ),
        ),
        message_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Required if *inline\\_message\\_id* is not specified. Identifier of the message to edit',
            ),
          ),
        ),
        parse_mode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
            ),
          ),
        ),
        reply_markup: v.optional(InlineKeyboardMarkupSchema),
        text: v.pipe(
          v.string(),
          v.description('New text of the message, 1-4096 characters after entities parsing'),
        ),
      }),
    )
    .output(
      v.object({
        ok: v.optional(v.boolean(), true),
        result: v.union([MessageSchema, v.optional(v.boolean(), true)]),
      }),
    ),
  postExportChatInviteLink: oc
    .route({
      method: 'POST',
      path: '/exportChatInviteLink',
      description:
        'Use this method to generate a new invite link for a chat; any previously generated link is revoked. The bot must be an administrator in the chat for this to work and must have the appropriate admin rights. Returns the new invite link as *String* on success.',
    })
    .input(
      v.object({
        chat_id: v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.string()]),
          v.description(
            'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
          ),
        ),
      }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: v.string() })),
  postForwardMessage: oc
    .route({
      method: 'POST',
      path: '/forwardMessage',
      description:
        'Use this method to forward messages of any kind. On success, the sent [Message](https://core.telegram.org/bots/api/#message) is returned.',
    })
    .input(
      v.object({
        chat_id: v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.string()]),
          v.description(
            'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
          ),
        ),
        disable_notification: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
            ),
          ),
        ),
        from_chat_id: v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.string()]),
          v.description(
            'Unique identifier for the chat where the original message was sent (or channel username in the format `@channelusername`)',
          ),
        ),
        message_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Message identifier in the chat specified in *from\\_chat\\_id*'),
        ),
      }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: MessageSchema })),
  postGetChat: oc
    .route({
      method: 'POST',
      path: '/getChat',
      description:
        'Use this method to get up to date information about the chat (current name of the user for one-on-one conversations, current username of a user, group or channel, etc.). Returns a [Chat](https://core.telegram.org/bots/api/#chat) object on success.',
    })
    .input(
      v.object({
        chat_id: v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.string()]),
          v.description(
            'Unique identifier for the target chat or username of the target supergroup or channel (in the format `@channelusername`)',
          ),
        ),
      }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: ChatSchema })),
  postGetChatAdministrators: oc
    .route({
      method: 'POST',
      path: '/getChatAdministrators',
      description:
        'Use this method to get a list of administrators in a chat. On success, returns an Array of [ChatMember](https://core.telegram.org/bots/api/#chatmember) objects that contains information about all chat administrators except other bots. If the chat is a group or a supergroup and no administrators were appointed, only the creator will be returned.',
    })
    .input(
      v.object({
        chat_id: v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.string()]),
          v.description(
            'Unique identifier for the target chat or username of the target supergroup or channel (in the format `@channelusername`)',
          ),
        ),
      }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: v.array(ChatMemberSchema) })),
  postGetChatMember: oc
    .route({
      method: 'POST',
      path: '/getChatMember',
      description:
        'Use this method to get information about a member of a chat. Returns a [ChatMember](https://core.telegram.org/bots/api/#chatmember) object on success.',
    })
    .input(
      v.object({
        chat_id: v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.string()]),
          v.description(
            'Unique identifier for the target chat or username of the target supergroup or channel (in the format `@channelusername`)',
          ),
        ),
        user_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Unique identifier of the target user'),
        ),
      }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: ChatMemberSchema })),
  postGetChatMembersCount: oc
    .route({
      method: 'POST',
      path: '/getChatMembersCount',
      description:
        'Use this method to get the number of members in a chat. Returns *Int* on success.',
    })
    .input(
      v.object({
        chat_id: v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.string()]),
          v.description(
            'Unique identifier for the target chat or username of the target supergroup or channel (in the format `@channelusername`)',
          ),
        ),
      }),
    )
    .output(
      v.object({ ok: v.optional(v.boolean(), true), result: v.pipe(v.number(), v.integer()) }),
    ),
  postGetFile: oc
    .route({
      method: 'POST',
      path: '/getFile',
      description:
        'Use this method to get basic info about a file and prepare it for downloading. For the moment, bots can download files of up to 20MB in size. On success, a [File](https://core.telegram.org/bots/api/#file) object is returned. The file can then be downloaded via the link `https://api.telegram.org/file/bot<token>/<file_path>`, where `<file_path>` is taken from the response. It is guaranteed that the link will be valid for at least 1 hour. When the link expires, a new one can be requested by calling [getFile](https://core.telegram.org/bots/api/#getfile) again.',
    })
    .input(
      v.object({ file_id: v.pipe(v.string(), v.description('File identifier to get info about')) }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: FileSchema })),
  postGetGameHighScores: oc
    .route({
      method: 'POST',
      path: '/getGameHighScores',
      description:
        'Use this method to get data for high score tables. Will return the score of the specified user and several of their neighbors in a game. On success, returns an *Array* of [GameHighScore](https://core.telegram.org/bots/api/#gamehighscore) objects.\n\nThis method will currently return scores for the target user, plus two of their closest neighbors on each side. Will also return the top three users if the user and his neighbors are not among them. Please note that this behavior is subject to change.',
    })
    .input(
      v.object({
        chat_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat',
            ),
          ),
        ),
        inline_message_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required if *chat\\_id* and *message\\_id* are not specified. Identifier of the inline message',
            ),
          ),
        ),
        message_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Required if *inline\\_message\\_id* is not specified. Identifier of the sent message',
            ),
          ),
        ),
        user_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Target user id')),
      }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: v.array(GameHighScoreSchema) })),
  postGetMe: oc
    .route({
      method: 'POST',
      path: '/getMe',
      description:
        "A simple method for testing your bot's auth token. Requires no parameters. Returns basic information about the bot in form of a [User](https://core.telegram.org/bots/api/#user) object.",
    })
    .output(v.object({ ok: v.optional(v.boolean(), true), result: UserSchema })),
  postGetMyCommands: oc
    .route({
      method: 'POST',
      path: '/getMyCommands',
      description:
        "Use this method to get the current list of the bot's commands. Requires no parameters. Returns Array of [BotCommand](https://core.telegram.org/bots/api/#botcommand) on success.",
    })
    .output(v.object({ ok: v.optional(v.boolean(), true), result: v.array(BotCommandSchema) })),
  postGetStickerSet: oc
    .route({
      method: 'POST',
      path: '/getStickerSet',
      description:
        'Use this method to get a sticker set. On success, a [StickerSet](https://core.telegram.org/bots/api/#stickerset) object is returned.',
    })
    .input(v.object({ name: v.pipe(v.string(), v.description('Name of the sticker set')) }))
    .output(v.object({ ok: v.optional(v.boolean(), true), result: StickerSetSchema })),
  postGetUpdates: oc
    .route({
      method: 'POST',
      path: '/getUpdates',
      description:
        'Use this method to receive incoming updates using long polling ([wiki](https://en.wikipedia.org/wiki/Push_technology#Long_polling)). An Array of [Update](https://core.telegram.org/bots/api/#update) objects is returned.',
    })
    .input(
      v.object({
        allowed_updates: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "A JSON-serialized list of the update types you want your bot to receive. For example, specify [“message”, “edited\\_channel\\_post”, “callback\\_query”] to only receive updates of these types. See [Update](https://core.telegram.org/bots/api/#update) for a complete list of available update types. Specify an empty list to receive all updates regardless of type (default). If not specified, the previous setting will be used.  \n\nPlease note that this parameter doesn't affect updates created before the call to the getUpdates, so unwanted updates may be received for a short period of time.",
            ),
          ),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
          v.description(
            'Limits the number of updates to be retrieved. Values between 1-100 are accepted. Defaults to 100.',
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Identifier of the first update to be returned. Must be greater by one than the highest among the identifiers of previously received updates. By default, updates starting with the earliest unconfirmed update are returned. An update is considered confirmed as soon as [getUpdates](https://core.telegram.org/bots/api/#getupdates) is called with an *offset* higher than its *update\\_id*. The negative offset can be specified to retrieve updates starting from *-offset* update from the end of the updates queue. All previous updates will forgotten.',
            ),
          ),
        ),
        timeout: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.description(
            'Timeout in seconds for long polling. Defaults to 0, i.e. usual short polling. Should be positive, short polling should be used for testing purposes only.',
          ),
        ),
      }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: v.array(UpdateSchema) })),
  postGetUserProfilePhotos: oc
    .route({
      method: 'POST',
      path: '/getUserProfilePhotos',
      description:
        'Use this method to get a list of profile pictures for a user. Returns a [UserProfilePhotos](https://core.telegram.org/bots/api/#userprofilephotos) object.',
    })
    .input(
      v.object({
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
          v.description(
            'Limits the number of photos to be retrieved. Values between 1-100 are accepted. Defaults to 100.',
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Sequential number of the first photo to be returned. By default, all photos are returned.',
            ),
          ),
        ),
        user_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Unique identifier of the target user'),
        ),
      }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: UserProfilePhotosSchema })),
  postGetWebhookInfo: oc
    .route({
      method: 'POST',
      path: '/getWebhookInfo',
      description:
        'Use this method to get current webhook status. Requires no parameters. On success, returns a [WebhookInfo](https://core.telegram.org/bots/api/#webhookinfo) object. If the bot is using [getUpdates](https://core.telegram.org/bots/api/#getupdates), will return an object with the *url* field empty.',
    })
    .output(v.object({ ok: v.optional(v.boolean(), true), result: WebhookInfoSchema })),
  postKickChatMember: oc
    .route({
      method: 'POST',
      path: '/kickChatMember',
      description:
        'Use this method to kick a user from a group, a supergroup or a channel. In the case of supergroups and channels, the user will not be able to return to the group on their own using invite links, etc., unless [unbanned](https://core.telegram.org/bots/api/#unbanchatmember) first. The bot must be an administrator in the chat for this to work and must have the appropriate admin rights. Returns *True* on success.',
    })
    .input(
      v.object({
        chat_id: v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.string()]),
          v.description(
            'Unique identifier for the target group or username of the target supergroup or channel (in the format `@channelusername`)',
          ),
        ),
        until_date: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Date when the user will be unbanned, unix time. If user is banned for more than 366 days or less than 30 seconds from the current time they are considered to be banned forever',
            ),
          ),
        ),
        user_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Unique identifier of the target user'),
        ),
      }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: v.optional(v.boolean(), true) })),
  postLeaveChat: oc
    .route({
      method: 'POST',
      path: '/leaveChat',
      description:
        'Use this method for your bot to leave a group, supergroup or channel. Returns *True* on success.',
    })
    .input(
      v.object({
        chat_id: v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.string()]),
          v.description(
            'Unique identifier for the target chat or username of the target supergroup or channel (in the format `@channelusername`)',
          ),
        ),
      }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: v.optional(v.boolean(), true) })),
  postLogOut: oc
    .route({
      method: 'POST',
      path: '/logOut',
      description:
        'Use this method to log out from the cloud Bot API server before launching the bot locally. You **must** log out the bot before running it locally, otherwise there is no guarantee that the bot will receive updates. After a successful call, you can immediately log in on a local server, but will not be able to log in back to the cloud Bot API server for 10 minutes. Returns *True* on success. Requires no parameters.',
    })
    .output(v.object({ ok: v.optional(v.boolean(), true), result: v.optional(v.boolean(), true) })),
  postPinChatMessage: oc
    .route({
      method: 'POST',
      path: '/pinChatMessage',
      description:
        "Use this method to add a message to the list of pinned messages in a chat. If the chat is not a private chat, the bot must be an administrator in the chat for this to work and must have the 'can\\_pin\\_messages' admin right in a supergroup or 'can\\_edit\\_messages' admin right in a channel. Returns *True* on success.",
    })
    .input(
      v.object({
        chat_id: v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.string()]),
          v.description(
            'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
          ),
        ),
        disable_notification: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Pass *True*, if it is not necessary to send a notification to all chat members about the new pinned message. Notifications are always disabled in channels and private chats.',
            ),
          ),
        ),
        message_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Identifier of a message to pin'),
        ),
      }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: v.optional(v.boolean(), true) })),
  postPromoteChatMember: oc
    .route({
      method: 'POST',
      path: '/promoteChatMember',
      description:
        'Use this method to promote or demote a user in a supergroup or a channel. The bot must be an administrator in the chat for this to work and must have the appropriate admin rights. Pass *False* for all boolean parameters to demote a user. Returns *True* on success.',
    })
    .input(
      v.object({
        can_change_info: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Pass True, if the administrator can change chat title, photo and other settings',
            ),
          ),
        ),
        can_delete_messages: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Pass True, if the administrator can delete messages of other users'),
          ),
        ),
        can_edit_messages: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Pass True, if the administrator can edit messages of other users and can pin messages, channels only',
            ),
          ),
        ),
        can_invite_users: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Pass True, if the administrator can invite new users to the chat'),
          ),
        ),
        can_pin_messages: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Pass True, if the administrator can pin messages, supergroups only'),
          ),
        ),
        can_post_messages: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Pass True, if the administrator can create channel posts, channels only',
            ),
          ),
        ),
        can_promote_members: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Pass True, if the administrator can add new administrators with a subset of their own privileges or demote administrators that he has promoted, directly or indirectly (promoted by administrators that were appointed by him)',
            ),
          ),
        ),
        can_restrict_members: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Pass True, if the administrator can restrict, ban or unban chat members',
            ),
          ),
        ),
        chat_id: v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.string()]),
          v.description(
            'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
          ),
        ),
        is_anonymous: v.optional(
          v.pipe(
            v.boolean(),
            v.description("Pass *True*, if the administrator's presence in the chat is hidden"),
          ),
        ),
        user_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Unique identifier of the target user'),
        ),
      }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: v.optional(v.boolean(), true) })),
  postRestrictChatMember: oc
    .route({
      method: 'POST',
      path: '/restrictChatMember',
      description:
        'Use this method to restrict a user in a supergroup. The bot must be an administrator in the supergroup for this to work and must have the appropriate admin rights. Pass *True* for all permissions to lift restrictions from a user. Returns *True* on success.',
    })
    .input(
      v.object({
        chat_id: v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.string()]),
          v.description(
            'Unique identifier for the target chat or username of the target supergroup (in the format `@supergroupusername`)',
          ),
        ),
        permissions: ChatPermissionsSchema,
        until_date: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Date when restrictions will be lifted for the user, unix time. If user is restricted for more than 366 days or less than 30 seconds from the current time, they are considered to be restricted forever',
            ),
          ),
        ),
        user_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Unique identifier of the target user'),
        ),
      }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: v.optional(v.boolean(), true) })),
  postSendAnimation: oc
    .route({
      method: 'POST',
      path: '/sendAnimation',
      description:
        'Use this method to send animation files (GIF or H.264/MPEG-4 AVC video without sound). On success, the sent [Message](https://core.telegram.org/bots/api/#message) is returned. Bots can currently send animation files of up to 50 MB in size, this limit may be changed in the future.',
    })
    .output(v.object({ ok: v.optional(v.boolean(), true), result: MessageSchema })),
  postSendAudio: oc
    .route({
      method: 'POST',
      path: '/sendAudio',
      description:
        'Use this method to send audio files, if you want Telegram clients to display them in the music player. Your audio must be in the .MP3 or .M4A format. On success, the sent [Message](https://core.telegram.org/bots/api/#message) is returned. Bots can currently send audio files of up to 50 MB in size, this limit may be changed in the future.\n\nFor sending voice messages, use the [sendVoice](https://core.telegram.org/bots/api/#sendvoice) method instead.',
    })
    .output(v.object({ ok: v.optional(v.boolean(), true), result: MessageSchema })),
  postSendChatAction: oc
    .route({
      method: 'POST',
      path: '/sendChatAction',
      description:
        "Use this method when you need to tell the user that something is happening on the bot's side. The status is set for 5 seconds or less (when a message arrives from your bot, Telegram clients clear its typing status). Returns *True* on success.\n\nExample: The [ImageBot](https://t.me/imagebot) needs some time to process a request and upload the image. Instead of sending a text message along the lines of “Retrieving image, please wait…”, the bot may use [sendChatAction](https://core.telegram.org/bots/api/#sendchataction) with *action* = *upload\\_photo*. The user will see a “sending photo” status for the bot.\n\nWe only recommend using this method when a response from the bot will take a **noticeable** amount of time to arrive.",
    })
    .input(
      v.object({
        action: v.pipe(
          v.string(),
          v.description(
            'Type of action to broadcast. Choose one, depending on what the user is about to receive: *typing* for [text messages](https://core.telegram.org/bots/api/#sendmessage), *upload\\_photo* for [photos](https://core.telegram.org/bots/api/#sendphoto), *record\\_video* or *upload\\_video* for [videos](https://core.telegram.org/bots/api/#sendvideo), *record\\_voice* or *upload\\_voice* for [voice notes](https://core.telegram.org/bots/api/#sendvoice), *upload\\_document* for [general files](https://core.telegram.org/bots/api/#senddocument), *find\\_location* for [location data](https://core.telegram.org/bots/api/#sendlocation), *record\\_video\\_note* or *upload\\_video\\_note* for [video notes](https://core.telegram.org/bots/api/#sendvideonote).',
          ),
        ),
        chat_id: v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.string()]),
          v.description(
            'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
          ),
        ),
      }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: v.optional(v.boolean(), true) })),
  postSendContact: oc
    .route({
      method: 'POST',
      path: '/sendContact',
      description:
        'Use this method to send phone contacts. On success, the sent [Message](https://core.telegram.org/bots/api/#message) is returned.',
    })
    .input(
      v.object({
        allow_sending_without_reply: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Pass *True*, if the message should be sent even if the specified replied-to message is not found',
            ),
          ),
        ),
        chat_id: v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.string()]),
          v.description(
            'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
          ),
        ),
        disable_notification: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
            ),
          ),
        ),
        first_name: v.pipe(v.string(), v.description("Contact's first name")),
        last_name: v.optional(v.pipe(v.string(), v.description("Contact's last name"))),
        phone_number: v.pipe(v.string(), v.description("Contact's phone number")),
        reply_markup: v.optional(
          v.pipe(
            v.union([
              InlineKeyboardMarkupSchema,
              ReplyKeyboardMarkupSchema,
              ReplyKeyboardRemoveSchema,
              ForceReplySchema,
            ]),
            v.description(
              'Additional interface options. A JSON-serialized object for an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating), [custom reply keyboard](https://core.telegram.org/bots#keyboards), instructions to remove keyboard or to force a reply from the user.',
            ),
          ),
        ),
        reply_to_message_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('If the message is a reply, ID of the original message'),
          ),
        ),
        vcard: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Additional data about the contact in the form of a [vCard](https://en.wikipedia.org/wiki/VCard), 0-2048 bytes',
            ),
          ),
        ),
      }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: MessageSchema })),
  postSendDice: oc
    .route({
      method: 'POST',
      path: '/sendDice',
      description:
        'Use this method to send an animated emoji that will display a random value. On success, the sent [Message](https://core.telegram.org/bots/api/#message) is returned.',
    })
    .input(
      v.object({
        allow_sending_without_reply: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Pass *True*, if the message should be sent even if the specified replied-to message is not found',
            ),
          ),
        ),
        chat_id: v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.string()]),
          v.description(
            'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
          ),
        ),
        disable_notification: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
            ),
          ),
        ),
        emoji: v.pipe(
          v.optional(v.picklist(['🎲', '🎯', '🏀', '⚽', '🎰']), '🎲'),
          v.description(
            'Emoji on which the dice throw animation is based. Currently, must be one of “<img alt="🎲" src="//telegram.org/img/emoji/40/F09F8EB2.png" height="20" width="20" />”, “<img alt="🎯" src="//telegram.org/img/emoji/40/F09F8EAF.png" height="20" width="20" />”, “<img alt="🏀" src="//telegram.org/img/emoji/40/F09F8F80.png" height="20" width="20" />”, “<img alt="⚽" src="//telegram.org/img/emoji/40/E29ABD.png" height="20" width="20" />”, or “<img alt="🎰" src="//telegram.org/img/emoji/40/F09F8EB0.png" height="20" width="20" />”. Dice can have values 1-6 for “<img alt="🎲" src="//telegram.org/img/emoji/40/F09F8EB2.png" height="20" width="20" />” and “<img alt="🎯" src="//telegram.org/img/emoji/40/F09F8EAF.png" height="20" width="20" />”, values 1-5 for “<img alt="🏀" src="//telegram.org/img/emoji/40/F09F8F80.png" height="20" width="20" />” and “<img alt="⚽" src="//telegram.org/img/emoji/40/E29ABD.png" height="20" width="20" />”, and values 1-64 for “<img alt="🎰" src="//telegram.org/img/emoji/40/F09F8EB0.png" height="20" width="20" />”. Defaults to “<img alt="🎲" src="//telegram.org/img/emoji/40/F09F8EB2.png" height="20" width="20" />”',
          ),
        ),
        reply_markup: v.optional(
          v.pipe(
            v.union([
              InlineKeyboardMarkupSchema,
              ReplyKeyboardMarkupSchema,
              ReplyKeyboardRemoveSchema,
              ForceReplySchema,
            ]),
            v.description(
              'Additional interface options. A JSON-serialized object for an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating), [custom reply keyboard](https://core.telegram.org/bots#keyboards), instructions to remove reply keyboard or to force a reply from the user.',
            ),
          ),
        ),
        reply_to_message_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('If the message is a reply, ID of the original message'),
          ),
        ),
      }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: MessageSchema })),
  postSendDocument: oc
    .route({
      method: 'POST',
      path: '/sendDocument',
      description:
        'Use this method to send general files. On success, the sent [Message](https://core.telegram.org/bots/api/#message) is returned. Bots can currently send files of any type of up to 50 MB in size, this limit may be changed in the future.',
    })
    .output(v.object({ ok: v.optional(v.boolean(), true), result: MessageSchema })),
  postSendGame: oc
    .route({
      method: 'POST',
      path: '/sendGame',
      description:
        'Use this method to send a game. On success, the sent [Message](https://core.telegram.org/bots/api/#message) is returned.',
    })
    .input(
      v.object({
        allow_sending_without_reply: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Pass *True*, if the message should be sent even if the specified replied-to message is not found',
            ),
          ),
        ),
        chat_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Unique identifier for the target chat'),
        ),
        disable_notification: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
            ),
          ),
        ),
        game_short_name: v.pipe(
          v.string(),
          v.description(
            'Short name of the game, serves as the unique identifier for the game. Set up your games via [Botfather](https://t.me/botfather).',
          ),
        ),
        reply_markup: v.optional(InlineKeyboardMarkupSchema),
        reply_to_message_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('If the message is a reply, ID of the original message'),
          ),
        ),
      }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: MessageSchema })),
  postSendInvoice: oc
    .route({
      method: 'POST',
      path: '/sendInvoice',
      description:
        'Use this method to send invoices. On success, the sent [Message](https://core.telegram.org/bots/api/#message) is returned.',
    })
    .input(
      v.object({
        allow_sending_without_reply: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Pass *True*, if the message should be sent even if the specified replied-to message is not found',
            ),
          ),
        ),
        chat_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Unique identifier for the target private chat'),
        ),
        currency: v.pipe(
          v.string(),
          v.description(
            'Three-letter ISO 4217 currency code, see [more on currencies](/bots/payments#supported-currencies)',
          ),
        ),
        description: v.pipe(v.string(), v.description('Product description, 1-255 characters')),
        disable_notification: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
            ),
          ),
        ),
        is_flexible: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Pass *True*, if the final price depends on the shipping method'),
          ),
        ),
        need_email: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Pass *True*, if you require the user's email address to complete the order",
            ),
          ),
        ),
        need_name: v.optional(
          v.pipe(
            v.boolean(),
            v.description("Pass *True*, if you require the user's full name to complete the order"),
          ),
        ),
        need_phone_number: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Pass *True*, if you require the user's phone number to complete the order",
            ),
          ),
        ),
        need_shipping_address: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Pass *True*, if you require the user's shipping address to complete the order",
            ),
          ),
        ),
        payload: v.pipe(
          v.string(),
          v.description(
            'Bot-defined invoice payload, 1-128 bytes. This will not be displayed to the user, use for your internal processes.',
          ),
        ),
        photo_height: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description('Photo height')),
        ),
        photo_size: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description('Photo size')),
        ),
        photo_url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'URL of the product photo for the invoice. Can be a photo of the goods or a marketing image for a service. People like it better when they see what they are paying for.',
            ),
          ),
        ),
        photo_width: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description('Photo width')),
        ),
        prices: v.pipe(
          v.array(LabeledPriceSchema),
          v.description(
            'Price breakdown, a JSON-serialized list of components (e.g. product price, tax, discount, delivery cost, delivery tax, bonus, etc.)',
          ),
        ),
        provider_data: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A JSON-serialized data about the invoice, which will be shared with the payment provider. A detailed description of required fields should be provided by the payment provider.',
            ),
          ),
        ),
        provider_token: v.pipe(
          v.string(),
          v.description(
            'Payments provider token, obtained via [Botfather](https://t.me/botfather)',
          ),
        ),
        reply_markup: v.optional(InlineKeyboardMarkupSchema),
        reply_to_message_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('If the message is a reply, ID of the original message'),
          ),
        ),
        send_email_to_provider: v.optional(
          v.pipe(
            v.boolean(),
            v.description("Pass *True*, if user's email address should be sent to provider"),
          ),
        ),
        send_phone_number_to_provider: v.optional(
          v.pipe(
            v.boolean(),
            v.description("Pass *True*, if user's phone number should be sent to provider"),
          ),
        ),
        start_parameter: v.pipe(
          v.string(),
          v.description(
            'Unique deep-linking parameter that can be used to generate this invoice when used as a start parameter',
          ),
        ),
        title: v.pipe(v.string(), v.description('Product name, 1-32 characters')),
      }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: MessageSchema })),
  postSendLocation: oc
    .route({
      method: 'POST',
      path: '/sendLocation',
      description:
        'Use this method to send point on the map. On success, the sent [Message](https://core.telegram.org/bots/api/#message) is returned.',
    })
    .input(
      v.object({
        allow_sending_without_reply: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Pass *True*, if the message should be sent even if the specified replied-to message is not found',
            ),
          ),
        ),
        chat_id: v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.string()]),
          v.description(
            'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
          ),
        ),
        disable_notification: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
            ),
          ),
        ),
        heading: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
            ),
          ),
        ),
        horizontal_accuracy: v.optional(
          v.pipe(
            v.number(),
            v.description('The radius of uncertainty for the location, measured in meters; 0-1500'),
          ),
        ),
        latitude: v.pipe(v.number(), v.description('Latitude of the location')),
        live_period: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Period in seconds for which the location will be updated (see [Live Locations](https://telegram.org/blog/live-locations), should be between 60 and 86400.',
            ),
          ),
        ),
        longitude: v.pipe(v.number(), v.description('Longitude of the location')),
        proximity_alert_radius: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
            ),
          ),
        ),
        reply_markup: v.optional(
          v.pipe(
            v.union([
              InlineKeyboardMarkupSchema,
              ReplyKeyboardMarkupSchema,
              ReplyKeyboardRemoveSchema,
              ForceReplySchema,
            ]),
            v.description(
              'Additional interface options. A JSON-serialized object for an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating), [custom reply keyboard](https://core.telegram.org/bots#keyboards), instructions to remove reply keyboard or to force a reply from the user.',
            ),
          ),
        ),
        reply_to_message_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('If the message is a reply, ID of the original message'),
          ),
        ),
      }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: MessageSchema })),
  postSendMediaGroup: oc
    .route({
      method: 'POST',
      path: '/sendMediaGroup',
      description:
        'Use this method to send a group of photos, videos, documents or audios as an album. Documents and audio files can be only grouped in an album with messages of the same type. On success, an array of [Messages](https://core.telegram.org/bots/api/#message) that were sent is returned.',
    })
    .output(v.object({ ok: v.optional(v.boolean(), true), result: v.array(MessageSchema) })),
  postSendMessage: oc
    .route({
      method: 'POST',
      path: '/sendMessage',
      description:
        'Use this method to send text messages. On success, the sent [Message](https://core.telegram.org/bots/api/#message) is returned.',
    })
    .input(
      v.object({
        allow_sending_without_reply: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Pass *True*, if the message should be sent even if the specified replied-to message is not found',
            ),
          ),
        ),
        chat_id: v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.string()]),
          v.description(
            'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
          ),
        ),
        disable_notification: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
            ),
          ),
        ),
        disable_web_page_preview: v.optional(
          v.pipe(v.boolean(), v.description('Disables link previews for links in this message')),
        ),
        entities: v.optional(
          v.pipe(
            v.array(MessageEntitySchema),
            v.description(
              'List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
            ),
          ),
        ),
        parse_mode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
            ),
          ),
        ),
        reply_markup: v.optional(
          v.pipe(
            v.union([
              InlineKeyboardMarkupSchema,
              ReplyKeyboardMarkupSchema,
              ReplyKeyboardRemoveSchema,
              ForceReplySchema,
            ]),
            v.description(
              'Additional interface options. A JSON-serialized object for an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating), [custom reply keyboard](https://core.telegram.org/bots#keyboards), instructions to remove reply keyboard or to force a reply from the user.',
            ),
          ),
        ),
        reply_to_message_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('If the message is a reply, ID of the original message'),
          ),
        ),
        text: v.pipe(
          v.string(),
          v.description('Text of the message to be sent, 1-4096 characters after entities parsing'),
        ),
      }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: MessageSchema })),
  postSendPhoto: oc
    .route({
      method: 'POST',
      path: '/sendPhoto',
      description:
        'Use this method to send photos. On success, the sent [Message](https://core.telegram.org/bots/api/#message) is returned.',
    })
    .output(v.object({ ok: v.optional(v.boolean(), true), result: MessageSchema })),
  postSendPoll: oc
    .route({
      method: 'POST',
      path: '/sendPoll',
      description:
        'Use this method to send a native poll. On success, the sent [Message](https://core.telegram.org/bots/api/#message) is returned.',
    })
    .input(
      v.object({
        allow_sending_without_reply: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Pass *True*, if the message should be sent even if the specified replied-to message is not found',
            ),
          ),
        ),
        allows_multiple_answers: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'True, if the poll allows multiple answers, ignored for polls in quiz mode, defaults to *False*',
            ),
          ),
        ),
        chat_id: v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.string()]),
          v.description(
            'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
          ),
        ),
        close_date: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "Point in time (Unix timestamp) when the poll will be automatically closed. Must be at least 5 and no more than 600 seconds in the future. Can't be used together with *open\\_period*.",
            ),
          ),
        ),
        correct_option_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              '0-based identifier of the correct answer option, required for polls in quiz mode',
            ),
          ),
        ),
        disable_notification: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
            ),
          ),
        ),
        explanation: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Text that is shown when a user chooses an incorrect answer or taps on the lamp icon in a quiz-style poll, 0-200 characters with at most 2 line feeds after entities parsing',
            ),
          ),
        ),
        explanation_entities: v.optional(
          v.pipe(
            v.array(MessageEntitySchema),
            v.description(
              'List of special entities that appear in the poll explanation, which can be specified instead of *parse\\_mode*',
            ),
          ),
        ),
        explanation_parse_mode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Mode for parsing entities in the explanation. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
            ),
          ),
        ),
        is_anonymous: v.optional(
          v.pipe(
            v.boolean(),
            v.description('True, if the poll needs to be anonymous, defaults to *True*'),
          ),
        ),
        is_closed: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Pass *True*, if the poll needs to be immediately closed. This can be useful for poll preview.',
            ),
          ),
        ),
        open_period: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "Amount of time in seconds the poll will be active after creation, 5-600. Can't be used together with *close\\_date*.",
            ),
          ),
        ),
        options: v.pipe(
          v.array(v.string()),
          v.description(
            'A JSON-serialized list of answer options, 2-10 strings 1-100 characters each',
          ),
        ),
        question: v.pipe(v.string(), v.description('Poll question, 1-300 characters')),
        reply_markup: v.optional(
          v.pipe(
            v.union([
              InlineKeyboardMarkupSchema,
              ReplyKeyboardMarkupSchema,
              ReplyKeyboardRemoveSchema,
              ForceReplySchema,
            ]),
            v.description(
              'Additional interface options. A JSON-serialized object for an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating), [custom reply keyboard](https://core.telegram.org/bots#keyboards), instructions to remove reply keyboard or to force a reply from the user.',
            ),
          ),
        ),
        reply_to_message_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('If the message is a reply, ID of the original message'),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description('Poll type, “quiz” or “regular”, defaults to “regular”'),
          ),
        ),
      }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: MessageSchema })),
  postSendSticker: oc
    .route({
      method: 'POST',
      path: '/sendSticker',
      description:
        'Use this method to send static .WEBP or [animated](https://telegram.org/blog/animated-stickers) .TGS stickers. On success, the sent [Message](https://core.telegram.org/bots/api/#message) is returned.',
    })
    .output(v.object({ ok: v.optional(v.boolean(), true), result: MessageSchema })),
  postSendVenue: oc
    .route({
      method: 'POST',
      path: '/sendVenue',
      description:
        'Use this method to send information about a venue. On success, the sent [Message](https://core.telegram.org/bots/api/#message) is returned.',
    })
    .input(
      v.object({
        address: v.pipe(v.string(), v.description('Address of the venue')),
        allow_sending_without_reply: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Pass *True*, if the message should be sent even if the specified replied-to message is not found',
            ),
          ),
        ),
        chat_id: v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.string()]),
          v.description(
            'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
          ),
        ),
        disable_notification: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
            ),
          ),
        ),
        foursquare_id: v.optional(
          v.pipe(v.string(), v.description('Foursquare identifier of the venue')),
        ),
        foursquare_type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
            ),
          ),
        ),
        google_place_id: v.optional(
          v.pipe(v.string(), v.description('Google Places identifier of the venue')),
        ),
        google_place_type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
            ),
          ),
        ),
        latitude: v.pipe(v.number(), v.description('Latitude of the venue')),
        longitude: v.pipe(v.number(), v.description('Longitude of the venue')),
        reply_markup: v.optional(
          v.pipe(
            v.union([
              InlineKeyboardMarkupSchema,
              ReplyKeyboardMarkupSchema,
              ReplyKeyboardRemoveSchema,
              ForceReplySchema,
            ]),
            v.description(
              'Additional interface options. A JSON-serialized object for an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating), [custom reply keyboard](https://core.telegram.org/bots#keyboards), instructions to remove reply keyboard or to force a reply from the user.',
            ),
          ),
        ),
        reply_to_message_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('If the message is a reply, ID of the original message'),
          ),
        ),
        title: v.pipe(v.string(), v.description('Name of the venue')),
      }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: MessageSchema })),
  postSendVideo: oc
    .route({
      method: 'POST',
      path: '/sendVideo',
      description:
        'Use this method to send video files, Telegram clients support mp4 videos (other formats may be sent as [Document](https://core.telegram.org/bots/api/#document)). On success, the sent [Message](https://core.telegram.org/bots/api/#message) is returned. Bots can currently send video files of up to 50 MB in size, this limit may be changed in the future.',
    })
    .output(v.object({ ok: v.optional(v.boolean(), true), result: MessageSchema })),
  postSendVideoNote: oc
    .route({
      method: 'POST',
      path: '/sendVideoNote',
      description:
        'As of [v.4.0](https://telegram.org/blog/video-messages-and-telescope), Telegram clients support rounded square mp4 videos of up to 1 minute long. Use this method to send video messages. On success, the sent [Message](https://core.telegram.org/bots/api/#message) is returned.',
    })
    .output(v.object({ ok: v.optional(v.boolean(), true), result: MessageSchema })),
  postSendVoice: oc
    .route({
      method: 'POST',
      path: '/sendVoice',
      description:
        'Use this method to send audio files, if you want Telegram clients to display the file as a playable voice message. For this to work, your audio must be in an .OGG file encoded with OPUS (other formats may be sent as [Audio](https://core.telegram.org/bots/api/#audio) or [Document](https://core.telegram.org/bots/api/#document)). On success, the sent [Message](https://core.telegram.org/bots/api/#message) is returned. Bots can currently send voice messages of up to 50 MB in size, this limit may be changed in the future.',
    })
    .output(v.object({ ok: v.optional(v.boolean(), true), result: MessageSchema })),
  postSetChatAdministratorCustomTitle: oc
    .route({
      method: 'POST',
      path: '/setChatAdministratorCustomTitle',
      description:
        'Use this method to set a custom title for an administrator in a supergroup promoted by the bot. Returns *True* on success.',
    })
    .input(
      v.object({
        chat_id: v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.string()]),
          v.description(
            'Unique identifier for the target chat or username of the target supergroup (in the format `@supergroupusername`)',
          ),
        ),
        custom_title: v.pipe(
          v.string(),
          v.description(
            'New custom title for the administrator; 0-16 characters, emoji are not allowed',
          ),
        ),
        user_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Unique identifier of the target user'),
        ),
      }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: v.optional(v.boolean(), true) })),
  postSetChatDescription: oc
    .route({
      method: 'POST',
      path: '/setChatDescription',
      description:
        'Use this method to change the description of a group, a supergroup or a channel. The bot must be an administrator in the chat for this to work and must have the appropriate admin rights. Returns *True* on success.',
    })
    .input(
      v.object({
        chat_id: v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.string()]),
          v.description(
            'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('New chat description, 0-255 characters')),
        ),
      }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: v.optional(v.boolean(), true) })),
  postSetChatPermissions: oc
    .route({
      method: 'POST',
      path: '/setChatPermissions',
      description:
        'Use this method to set default chat permissions for all members. The bot must be an administrator in the group or a supergroup for this to work and must have the *can\\_restrict\\_members* admin rights. Returns *True* on success.',
    })
    .input(
      v.object({
        chat_id: v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.string()]),
          v.description(
            'Unique identifier for the target chat or username of the target supergroup (in the format `@supergroupusername`)',
          ),
        ),
        permissions: ChatPermissionsSchema,
      }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: v.optional(v.boolean(), true) })),
  postSetChatPhoto: oc
    .route({
      method: 'POST',
      path: '/setChatPhoto',
      description:
        "Use this method to set a new profile photo for the chat. Photos can't be changed for private chats. The bot must be an administrator in the chat for this to work and must have the appropriate admin rights. Returns *True* on success.",
    })
    .output(v.object({ ok: v.optional(v.boolean(), true), result: v.optional(v.boolean(), true) })),
  postSetChatStickerSet: oc
    .route({
      method: 'POST',
      path: '/setChatStickerSet',
      description:
        'Use this method to set a new group sticker set for a supergroup. The bot must be an administrator in the chat for this to work and must have the appropriate admin rights. Use the field *can\\_set\\_sticker\\_set* optionally returned in [getChat](https://core.telegram.org/bots/api/#getchat) requests to check if the bot can use this method. Returns *True* on success.',
    })
    .input(
      v.object({
        chat_id: v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.string()]),
          v.description(
            'Unique identifier for the target chat or username of the target supergroup (in the format `@supergroupusername`)',
          ),
        ),
        sticker_set_name: v.pipe(
          v.string(),
          v.description('Name of the sticker set to be set as the group sticker set'),
        ),
      }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: v.optional(v.boolean(), true) })),
  postSetChatTitle: oc
    .route({
      method: 'POST',
      path: '/setChatTitle',
      description:
        "Use this method to change the title of a chat. Titles can't be changed for private chats. The bot must be an administrator in the chat for this to work and must have the appropriate admin rights. Returns *True* on success.",
    })
    .input(
      v.object({
        chat_id: v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.string()]),
          v.description(
            'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
          ),
        ),
        title: v.pipe(v.string(), v.description('New chat title, 1-255 characters')),
      }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: v.optional(v.boolean(), true) })),
  postSetGameScore: oc
    .route({
      method: 'POST',
      path: '/setGameScore',
      description:
        "Use this method to set the score of the specified user in a game. On success, if the message was sent by the bot, returns the edited [Message](https://core.telegram.org/bots/api/#message), otherwise returns *True*. Returns an error, if the new score is not greater than the user's current score in the chat and *force* is *False*.",
    })
    .input(
      v.object({
        chat_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat',
            ),
          ),
        ),
        disable_edit_message: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Pass True, if the game message should not be automatically edited to include the current scoreboard',
            ),
          ),
        ),
        force: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Pass True, if the high score is allowed to decrease. This can be useful when fixing mistakes or banning cheaters',
            ),
          ),
        ),
        inline_message_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required if *chat\\_id* and *message\\_id* are not specified. Identifier of the inline message',
            ),
          ),
        ),
        message_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Required if *inline\\_message\\_id* is not specified. Identifier of the sent message',
            ),
          ),
        ),
        score: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('New score, must be non-negative'),
        ),
        user_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('User identifier')),
      }),
    )
    .output(
      v.object({
        ok: v.optional(v.boolean(), true),
        result: v.union([MessageSchema, v.optional(v.boolean(), true)]),
      }),
    ),
  postSetMyCommands: oc
    .route({
      method: 'POST',
      path: '/setMyCommands',
      description:
        "Use this method to change the list of the bot's commands. Returns *True* on success.",
    })
    .input(
      v.object({
        commands: v.pipe(
          v.array(BotCommandSchema),
          v.description(
            "A JSON-serialized list of bot commands to be set as the list of the bot's commands. At most 100 commands can be specified.",
          ),
        ),
      }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: v.optional(v.boolean(), true) })),
  postSetPassportDataErrors: oc
    .route({
      method: 'POST',
      path: '/setPassportDataErrors',
      description:
        "Informs a user that some of the Telegram Passport elements they provided contains errors. The user will not be able to re-submit their Passport to you until the errors are fixed (the contents of the field for which you returned the error must change). Returns *True* on success.\n\nUse this if the data submitted by the user doesn't satisfy the standards your service requires for any reason. For example, if a birthday date seems invalid, a submitted document is blurry, a scan shows evidence of tampering, etc. Supply some details in the error message to make sure the user knows how to correct the issues.",
    })
    .input(
      v.object({
        errors: v.pipe(
          v.array(PassportElementErrorSchema),
          v.description('A JSON-serialized array describing the errors'),
        ),
        user_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('User identifier')),
      }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: v.optional(v.boolean(), true) })),
  postSetStickerPositionInSet: oc
    .route({
      method: 'POST',
      path: '/setStickerPositionInSet',
      description:
        'Use this method to move a sticker in a set created by the bot to a specific position. Returns *True* on success.',
    })
    .input(
      v.object({
        position: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('New sticker position in the set, zero-based'),
        ),
        sticker: v.pipe(v.string(), v.description('File identifier of the sticker')),
      }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: v.optional(v.boolean(), true) })),
  postSetStickerSetThumb: oc
    .route({
      method: 'POST',
      path: '/setStickerSetThumb',
      description:
        'Use this method to set the thumbnail of a sticker set. Animated thumbnails can be set for animated sticker sets only. Returns *True* on success.',
    })
    .output(v.object({ ok: v.optional(v.boolean(), true), result: v.optional(v.boolean(), true) })),
  postSetWebhook: oc
    .route({
      method: 'POST',
      path: '/setWebhook',
      description:
        "Use this method to specify a url and receive incoming updates via an outgoing webhook. Whenever there is an update for the bot, we will send an HTTPS POST request to the specified url, containing a JSON-serialized [Update](https://core.telegram.org/bots/api/#update). In case of an unsuccessful request, we will give up after a reasonable amount of attempts. Returns *True* on success.\n\nIf you'd like to make sure that the Webhook request comes from Telegram, we recommend using a secret path in the URL, e.g. `https://www.example.com/<token>`. Since nobody else knows your bot's token, you can be pretty sure it's us.",
    })
    .output(v.object({ ok: v.optional(v.boolean(), true), result: v.optional(v.boolean(), true) })),
  postStopMessageLiveLocation: oc
    .route({
      method: 'POST',
      path: '/stopMessageLiveLocation',
      description:
        'Use this method to stop updating a live location message before *live\\_period* expires. On success, if the message was sent by the bot, the sent [Message](https://core.telegram.org/bots/api/#message) is returned, otherwise *True* is returned.',
    })
    .input(
      v.partial(
        v.object({
          chat_id: v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.string()]),
            v.description(
              'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
            ),
          ),
          inline_message_id: v.pipe(
            v.string(),
            v.description(
              'Required if *chat\\_id* and *message\\_id* are not specified. Identifier of the inline message',
            ),
          ),
          message_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Required if *inline\\_message\\_id* is not specified. Identifier of the message with live location to stop',
            ),
          ),
          reply_markup: InlineKeyboardMarkupSchema,
        }),
      ),
    )
    .output(
      v.object({
        ok: v.optional(v.boolean(), true),
        result: v.union([MessageSchema, v.optional(v.boolean(), true)]),
      }),
    ),
  postStopPoll: oc
    .route({
      method: 'POST',
      path: '/stopPoll',
      description:
        'Use this method to stop a poll which was sent by the bot. On success, the stopped [Poll](https://core.telegram.org/bots/api/#poll) with the final results is returned.',
    })
    .input(
      v.object({
        chat_id: v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.string()]),
          v.description(
            'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
          ),
        ),
        message_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Identifier of the original message with the poll'),
        ),
        reply_markup: v.optional(InlineKeyboardMarkupSchema),
      }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: PollSchema })),
  postUnbanChatMember: oc
    .route({
      method: 'POST',
      path: '/unbanChatMember',
      description:
        "Use this method to unban a previously kicked user in a supergroup or channel. The user will **not** return to the group or channel automatically, but will be able to join via link, etc. The bot must be an administrator for this to work. By default, this method guarantees that after the call the user is not a member of the chat, but will be able to join it. So if the user is a member of the chat they will also be **removed** from the chat. If you don't want this, use the parameter *only\\_if\\_banned*. Returns *True* on success.",
    })
    .input(
      v.object({
        chat_id: v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.string()]),
          v.description(
            'Unique identifier for the target group or username of the target supergroup or channel (in the format `@username`)',
          ),
        ),
        only_if_banned: v.optional(
          v.pipe(v.boolean(), v.description('Do nothing if the user is not banned')),
        ),
        user_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Unique identifier of the target user'),
        ),
      }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: v.optional(v.boolean(), true) })),
  postUnpinAllChatMessages: oc
    .route({
      method: 'POST',
      path: '/unpinAllChatMessages',
      description:
        "Use this method to clear the list of pinned messages in a chat. If the chat is not a private chat, the bot must be an administrator in the chat for this to work and must have the 'can\\_pin\\_messages' admin right in a supergroup or 'can\\_edit\\_messages' admin right in a channel. Returns *True* on success.",
    })
    .input(
      v.object({
        chat_id: v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.string()]),
          v.description(
            'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
          ),
        ),
      }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: v.optional(v.boolean(), true) })),
  postUnpinChatMessage: oc
    .route({
      method: 'POST',
      path: '/unpinChatMessage',
      description:
        "Use this method to remove a message from the list of pinned messages in a chat. If the chat is not a private chat, the bot must be an administrator in the chat for this to work and must have the 'can\\_pin\\_messages' admin right in a supergroup or 'can\\_edit\\_messages' admin right in a channel. Returns *True* on success.",
    })
    .input(
      v.object({
        chat_id: v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.string()]),
          v.description(
            'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
          ),
        ),
        message_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Identifier of a message to unpin. If not specified, the most recent pinned message (by sending date) will be unpinned.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: v.optional(v.boolean(), true) })),
  postUploadStickerFile: oc
    .route({
      method: 'POST',
      path: '/uploadStickerFile',
      description:
        'Use this method to upload a .PNG file with a sticker for later use in *createNewStickerSet* and *addStickerToSet* methods (can be used multiple times). Returns the uploaded [File](https://core.telegram.org/bots/api/#file) on success.',
    })
    .output(v.object({ ok: v.optional(v.boolean(), true), result: FileSchema })),
}
