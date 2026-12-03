import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AnchorSchema,
  AttachmentSchema,
  JsonSuccessBaseSchema,
  JsonSuccessSchema,
  MessagesBaseSchema,
} from '../components'

const t = initTRPC.create()

export const messagesRouter = t.router({
  getMessages: t.procedure
    .input(
      z.object({
        anchor: AnchorSchema.exactOptional(),
        include_anchor: z.boolean().default(true).exactOptional(),
        anchor_date: z.string().exactOptional(),
        num_before: z.int().min(0).exactOptional(),
        num_after: z.int().min(0).exactOptional(),
        client_gravatar: z.boolean().default(true).exactOptional(),
        apply_markdown: z.boolean().default(true).exactOptional(),
        use_first_unread_anchor: z.boolean().default(false).exactOptional(),
        allow_empty_topic_name: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any(),
            msg: z.any(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            anchor: z
              .int()
              .meta({
                description:
                  'The same `anchor` specified in the request (or the computed one, if\n`use_first_unread_anchor` is `true`).\n\nOnly present if `message_ids` is not provided.\n',
              })
              .exactOptional(),
            found_newest: z
              .boolean()
              .meta({
                description:
                  'Whether the server promises that the `messages` list includes the very\nnewest messages matching the narrow (used by clients that paginate their\nrequests to decide whether there may be more messages to fetch).\n',
              })
              .exactOptional(),
            found_oldest: z
              .boolean()
              .meta({
                description:
                  'Whether the server promises that the `messages` list includes the very\noldest messages matching the narrow (used by clients that paginate their\nrequests to decide whether there may be more messages to fetch).\n',
              })
              .exactOptional(),
            found_anchor: z
              .boolean()
              .meta({
                description:
                  'Whether the anchor message is included in the\nresponse. If the message with the ID specified\nin the request does not exist, did not match\nthe narrow, or was excluded via\n`"include_anchor": false`, this will be false.\n',
              })
              .exactOptional(),
            history_limited: z
              .boolean()
              .meta({
                description:
                  'Whether the message history was limited due to\nplan restrictions. This flag is set to `true`\nonly when the oldest messages(`found_oldest`)\nmatching the narrow is fetched.\n',
              })
              .exactOptional(),
            messages: z
              .array(
                z.intersection(
                  MessagesBaseSchema,
                  z.strictObject({
                    avatar_url: z.any().nullable().exactOptional(),
                    client: z.any().exactOptional(),
                    content: z.any().exactOptional(),
                    content_type: z.any().exactOptional(),
                    display_recipient: z.any().exactOptional(),
                    edit_history: z.any().exactOptional(),
                    id: z.any().exactOptional(),
                    is_me_message: z.any().exactOptional(),
                    last_edit_timestamp: z.any().exactOptional(),
                    last_moved_timestamp: z.any().exactOptional(),
                    reactions: z.any().exactOptional(),
                    recipient_id: z.any().exactOptional(),
                    sender_email: z.any().exactOptional(),
                    sender_full_name: z.any().exactOptional(),
                    sender_id: z.any().exactOptional(),
                    sender_realm_str: z.any().exactOptional(),
                    stream_id: z.any().exactOptional(),
                    subject: z.any().exactOptional(),
                    submessages: z.any().exactOptional(),
                    timestamp: z.any().exactOptional(),
                    topic_links: z.any().exactOptional(),
                    type: z.any().exactOptional(),
                    flags: z
                      .array(z.string())
                      .meta({
                        description:
                          "The user's [message flags][message-flags] for the message.\n\n**Changes**: In Zulip 8.0 (feature level 224), the `wildcard_mentioned`\nflag was deprecated in favor of the `stream_wildcard_mentioned` and\n`topic_wildcard_mentioned` flags. The `wildcard_mentioned` flag exists\nfor backwards compatibility with older clients and equals\n`stream_wildcard_mentioned || topic_wildcard_mentioned`. Clients\nsupporting older server versions should treat this field as a previous\nname for the `stream_wildcard_mentioned` flag as topic wildcard mentions\nwere not available prior to this feature level.\n\n[message-flags]: /api/update-message-flags#available-flags\n",
                      })
                      .exactOptional(),
                    match_content: z
                      .string()
                      .meta({
                        description:
                          'Only present if keyword search was included among the narrow parameters.\n\nHTML content of a queried message that matches the narrow, with\n`<span class="highlight">` elements wrapping the matches for the\nsearch keywords.\n',
                      })
                      .exactOptional(),
                    match_subject: z
                      .string()
                      .meta({
                        description:
                          'Only present if keyword search was included among the narrow parameters.\n\nHTML-escaped topic of a queried message that matches the narrow, with\n`<span class="highlight">` elements wrapping the matches for the\nsearch keywords.\n',
                      })
                      .exactOptional(),
                  }),
                ),
              )
              .meta({
                description:
                  'An array of `message` objects.\n\n**Changes**: In Zulip 3.1 (feature level 26), the\n`sender_short_name` field was removed from message\nobjects.\n',
              }),
          })
          .meta({
            examples: [
              {
                anchor: 21,
                found_newest: true,
                found_anchor: true,
                result: 'success',
                msg: '',
                messages: [
                  {
                    subject: '',
                    sender_realm_str: 'zulip',
                    type: 'private',
                    content:
                      '<p>Security experts agree that relational algorithms are an interesting new topic in the field of networking, and scholars concur.</p>',
                    flags: ['read'],
                    id: 16,
                    display_recipient: [
                      {
                        id: 4,
                        is_mirror_dummy: false,
                        email: 'hamlet@zulip.com',
                        full_name: 'King Hamlet',
                      },
                      { id: 5, is_mirror_dummy: false, email: 'iago@zulip.com', full_name: 'Iago' },
                      {
                        id: 8,
                        is_mirror_dummy: false,
                        email: 'prospero@zulip.com',
                        full_name: 'Prospero from The Tempest',
                      },
                    ],
                    content_type: 'text/html',
                    is_me_message: false,
                    timestamp: 1527921326,
                    sender_id: 4,
                    sender_full_name: 'King Hamlet',
                    recipient_id: 27,
                    topic_links: [],
                    client: 'ZulipDataImport',
                    avatar_url:
                      'https://secure.gravatar.com/avatar/6d8cad0fd00256e7b40691d27ddfd466?d=identicon&version=1',
                    submessages: [],
                    sender_email: 'hamlet@zulip.com',
                    reactions: [],
                  },
                  {
                    subject: 'Verona3',
                    stream_id: 5,
                    sender_realm_str: 'zulip',
                    type: 'stream',
                    content:
                      '<p>Wait, is this from the frontend js code or backend python code</p>',
                    flags: ['read'],
                    id: 21,
                    display_recipient: 'Verona',
                    content_type: 'text/html',
                    is_me_message: false,
                    timestamp: 1527939746,
                    sender_id: 4,
                    sender_full_name: 'King Hamlet',
                    recipient_id: 20,
                    topic_links: [],
                    client: 'ZulipDataImport',
                    avatar_url:
                      'https://secure.gravatar.com/avatar/6d8cad0fd00256e7b40691d27ddfd466?d=identicon&version=1',
                    submessages: [],
                    sender_email: 'hamlet@zulip.com',
                    reactions: [],
                  },
                ],
              },
            ],
          }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessages: t.procedure
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            id: z.int().meta({ description: 'The unique ID assigned to the sent message.\n' }),
            message_url: z
              .string()
              .meta({
                description:
                  "A URL that [links directly to the sent\nmessage](/help/link-to-a-message-or-conversation#get-a-link-to-a-specific-message)\nwithin its conversation.\n\nFor channel messages, [the channel's name is included in the\nURL](/api/zulip-urls#encoding-channels) only when the sender has access to\nthe channel's metadata. Otherwise, a URL referencing the channel by ID alone\nis returned, so that the channel's name is not revealed to a sender who\ncannot otherwise access it (such as a bot with permission to post to the\nchannel but not to read it).\n\n**Changes**: New in Zulip 13.0 (feature level 508).\n",
              }),
            message_link: z
              .string()
              .meta({
                description:
                  'A [Markdown link](/help/format-your-message-using-markdown#links) to the\nsent message within its conversation, matching the link produced by the\n["Copy link to\nmessage"](/help/link-to-a-message-or-conversation#get-a-link-to-a-specific-message)\nfeature in the Zulip web app; for example,\n`[#channel name > topic name @ 💬](message_url)`.\n\nFor direct messages, and for channel messages where the channel name is\nomitted from `message_url` as described above, this is the same plain URL as\n`message_url` since there is no suitable text label for the Markdown link\nformatting.\n\n**Changes**: New in Zulip 13.0 (feature level 508).\n',
              }),
            automatic_new_visibility_policy: z
              .union([z.literal(2), z.literal(3)])
              .meta({
                description:
                  "If the message's sender had configured their [visibility policy settings](/help/mute-a-topic)\nto potentially automatically follow or unmute topics when sending messages,\nand one of these policies did in fact change the user's visibility policy\nfor the topic where this message was sent, the new value for that user's\nvisibility policy for the recipient topic.\n\nOnly present if the sender's visibility was in fact changed.\n\nThe value can be either [unmuted or followed](/api/update-user-topic#parameter-visibility_policy).\n\nClients will also be notified about the change in policy via a\n`user_topic` event as usual. This field is intended to be used by clients\nto explicitly inform the user when a topic's visibility policy was changed\nautomatically due to sending a message.\n\nFor example, the Zulip web application uses this field to decide whether\nto display a warning or notice suggesting to unmute the topic after\nsending a message to a muted channel. Such a notice would be confusing in\nthe event that the act of sending the message had already resulted in the\nuser automatically unmuting or following the topic in question.\n\n**Changes**: New in Zulip 8.0 (feature level 218).\n",
              })
              .exactOptional(),
          })
          .meta({
            examples: [
              {
                msg: '',
                id: 42,
                message_url:
                  'https://example.zulipchat.com/#narrow/channel/7-test-here/topic/test/near/42',
                message_link:
                  '[#test here > test @ 💬](https://example.zulipchat.com/#narrow/channel/7-test-here/topic/test/near/42)',
                automatic_new_visibility_policy: 2,
                result: 'success',
              },
            ],
          }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagesMessageIdHistory: t.procedure
    .input(
      z.object({
        message_id: z.int(),
        allow_empty_topic_name: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            message_history: z
              .array(
                z.strictObject({
                  topic: z
                    .string()
                    .meta({
                      description: 'The topic of the message immediately\nafter this edit event.\n',
                    })
                    .exactOptional(),
                  prev_topic: z
                    .string()
                    .meta({
                      description:
                        "Only present if message's topic was edited.\n\nThe topic of the message immediately\nprior to this edit event.\n",
                    })
                    .exactOptional(),
                  stream: z
                    .int()
                    .meta({
                      description:
                        "Only present if message's channel was edited.\n\nThe ID of the channel containing the message\nimmediately after this edit event.\n\n**Changes**: New in Zulip 5.0 (feature level 118).\n",
                    })
                    .exactOptional(),
                  prev_stream: z
                    .int()
                    .meta({
                      description:
                        "Only present if message's channel was edited.\n\nThe ID of the channel containing the message immediately\nprior to this edit event.\n\n**Changes**: New in Zulip 3.0 (feature level 1).\n",
                    })
                    .exactOptional(),
                  content: z
                    .string()
                    .meta({
                      description:
                        'The raw [Zulip-flavored Markdown](/help/format-your-message-using-markdown) content of the message\nimmediately after this edit event.\n',
                    })
                    .exactOptional(),
                  rendered_content: z
                    .string()
                    .meta({
                      description:
                        "The rendered HTML representation of `content`.\n\nSee [Markdown message formatting](/api/message-formatting) for details on Zulip's HTML format.\n",
                    })
                    .exactOptional(),
                  prev_content: z
                    .string()
                    .meta({
                      description:
                        "Only present if message's content was edited.\n\nThe raw [Zulip-flavored Markdown](/help/format-your-message-using-markdown) content of the message immediately\nprior to this edit event.\n",
                    })
                    .exactOptional(),
                  prev_rendered_content: z
                    .string()
                    .meta({
                      description:
                        "Only present if message's content was edited.\n\nThe rendered HTML representation of `prev_content`.\n\nSee [Markdown message formatting](/api/message-formatting) for details on Zulip's HTML format.\n",
                    })
                    .exactOptional(),
                  user_id: z
                    .int()
                    .nullable()
                    .meta({
                      description:
                        'The ID of the user that made the edit.\n\nWill be `null` only for edit history\nevents predating March 2017.\n\nClients can display edit history events where this\nis `null` as modified by either the sender (for content\nedits) or an unknown user (for topic edits).\n',
                    })
                    .exactOptional(),
                  content_html_diff: z
                    .string()
                    .meta({
                      description:
                        "Only present if message's content was edited.\n\nAn HTML diff between this version of the message\nand the previous one.\n",
                    })
                    .exactOptional(),
                  timestamp: z
                    .int()
                    .meta({ description: 'The UNIX timestamp for this edit.\n' })
                    .exactOptional(),
                }),
              )
              .meta({
                description:
                  'A chronologically sorted, oldest to newest, array\nof `snapshot` objects, each one with the values of\nthe message after the edit.\n',
              })
              .exactOptional(),
          })
          .meta({
            examples: [
              {
                message_history: [
                  {
                    content: 'Hello!',
                    topic: 'party at my houz',
                    rendered_content: '<p>Hello!</p>',
                    timestamp: 1530129122,
                    user_id: 5,
                  },
                  {
                    topic: 'party at my house',
                    content: 'Howdy!',
                    prev_content: 'Hello!',
                    rendered_content: '<p>Howdy!</p>',
                    user_id: 5,
                    prev_rendered_content: '<p>Hello!</p>',
                    content_html_diff:
                      '<div><p><span class="highlight_text_inserted">Howdy!</span></p> <p><span class="highlight_text_deleted">Hello!</span></p></div>',
                    prev_topic: 'party at my houz',
                    timestamp: 1530129134,
                  },
                ],
                msg: '',
                result: 'success',
              },
            ],
          }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagesFlags: t.procedure
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            messages: z
              .array(z.int())
              .meta({ description: 'An array with the IDs of the modified messages.\n' })
              .exactOptional(),
            ignored_because_not_subscribed_channels: z
              .array(z.int())
              .meta({
                description:
                  'Only present if the flag is `read` and the operation is `remove`.\n\nZulip has an invariant that all unread messages must be in channels\nthe user is subscribed to. This field will contain a list of the\nchannels whose messages were skipped to mark as unread because the\nuser is not subscribed to them.\n\n**Changes**: New in Zulip 10.0 (feature level 355).\n',
              })
              .exactOptional(),
          })
          .meta({
            examples: [
              {
                msg: '',
                messages: [4, 18, 15],
                ignored_because_not_subscribed_channels: [12, 13, 9],
                result: 'success',
              },
            ],
          }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagesFlagsNarrow: t.procedure
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            processed_count: z
              .int()
              .meta({
                description:
                  'The number of messages that were within the\nupdate range (at most `num_before + 1 +\nnum_after`).\n',
              }),
            updated_count: z
              .int()
              .meta({
                description:
                  "The number of messages where the flag's\nvalue was changed (at most\n`processed_count`).\n",
              }),
            first_processed_id: z
              .int()
              .nullable()
              .meta({
                description:
                  'The ID of the oldest message within the\nupdate range, or `null` if the range was\nempty.\n',
              }),
            last_processed_id: z
              .int()
              .nullable()
              .meta({
                description:
                  'The ID of the newest message within the\nupdate range, or `null` if the range was\nempty.\n',
              }),
            found_oldest: z
              .boolean()
              .meta({
                description:
                  'Whether the update range reached backward\nfar enough to include very oldest message\nmatching the narrow (used by clients doing a\nbulk update to decide whether to issue\nanother request anchored at\n`first_processed_id`).\n',
              }),
            found_newest: z
              .boolean()
              .meta({
                description:
                  'Whether the update range reached forward far\nenough to include very oldest message\nmatching the narrow (used by clients doing a\nbulk update to decide whether to issue\nanother request anchored at\n`last_processed_id`).\n',
              }),
            ignored_because_not_subscribed_channels: z
              .array(z.int())
              .meta({
                description:
                  'Only present if the flag is `read` and the operation is `remove`.\n\nZulip has an invariant that all unread messages must be in channels\nthe user is subscribed to. This field will contain a list of the\nchannels whose messages were skipped to mark as unread because the\nuser is not subscribed to them.\n\n**Changes**: New in Zulip 10.0 (feature level 355).\n',
              })
              .exactOptional(),
          })
          .meta({
            examples: [
              {
                result: 'success',
                msg: '',
                processed_count: 11,
                updated_count: 8,
                first_processed_id: 35,
                last_processed_id: 55,
                found_oldest: false,
                found_newest: true,
                ignored_because_not_subscribed_channels: [12, 13, 9],
              },
            ],
          }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagesRender: t.procedure
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            rendered: z.string().meta({ description: 'The rendered HTML.\n' }).exactOptional(),
          })
          .meta({
            examples: [{ msg: '', rendered: '<p><strong>foo</strong></p>', result: 'success' }],
          }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagesMessageIdReactions: t.procedure
    .input(z.object({ message_id: z.int() }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMessagesMessageIdReactions: t.procedure
    .input(z.object({ message_id: z.int() }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagesMessageIdReadReceipts: t.procedure
    .input(z.object({ message_id: z.int() }))
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            user_ids: z
              .array(z.int())
              .meta({
                description:
                  'An array of IDs of users who have marked the target message as\nread and whose read status is available to the current user.\n\nThe IDs of users who have disabled sending read receipts\n(`"send_read_receipts": false`) will never appear in the response,\nnor will the message\'s sender. Additionally, the IDs of any users\nwho have been muted by the current user or who have muted the\ncurrent user will not be included in the response.\n\nThe current user\'s ID will appear if they have marked the target\nmessage as read.\n\n**Changes**: Prior to Zulip 6.0 (feature level 143), the IDs of\nusers who have been muted by or have muted the current user were\nincluded in the response.\n',
              })
              .exactOptional(),
          })
          .meta({ examples: [{ msg: '', result: 'success', user_ids: [3, 7, 9] }] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagesMatchesNarrow: t.procedure
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            messages: z
              .record(
                z.string(),
                z
                  .strictObject({
                    match_content: z
                      .string()
                      .meta({
                        description:
                          'HTML content of a queried message that matches the narrow. If the\nnarrow is a search narrow, `<span class="highlight">` elements\nwill be included, wrapping the matches for the search keywords.\n',
                      })
                      .exactOptional(),
                    match_subject: z
                      .string()
                      .meta({
                        description:
                          'HTML-escaped topic of a queried message that matches the narrow. If the\nnarrow is a search narrow, `<span class="highlight">` elements\nwill be included wrapping the matches for the search keywords.\n',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      '`message_id`: The ID of the message that matches the narrow. No record will be returned\nfor queried messages that do not match the narrow.\n',
                  }),
              )
              .meta({
                description:
                  'A dictionary with a key for each queried message that matches the narrow,\nwith message IDs as keys and search rendering data as values.\n',
              })
              .exactOptional(),
          })
          .meta({
            examples: [
              {
                result: 'success',
                msg: '',
                messages: {
                  '31': {
                    match_content:
                      '<p><a href="http://foo.com" target="_blank" title="http://foo.com">http://foo.com</a></p>',
                    match_subject: 'test_topic',
                  },
                },
              },
            ],
          }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagesMessageId: t.procedure
    .input(
      z.object({
        message_id: z.int(),
        apply_markdown: z.boolean().default(true).exactOptional(),
        allow_empty_topic_name: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            raw_content: z
              .string()
              .meta({
                description:
                  'The raw Markdown content of the message.\n\nSee the help center article on [message formatting](/help/format-your-message-using-markdown) for details on Zulip-flavored Markdown.\n\n**Deprecated** and to be removed once no longer required for\nlegacy clients. Modern clients should prefer passing\n`"apply_markdown": false` to request raw message content.\n',
                deprecated: true,
              })
              .exactOptional(),
            message: z
              .intersection(
                MessagesBaseSchema,
                z.strictObject({
                  avatar_url: z.any().nullable().exactOptional(),
                  client: z.any().exactOptional(),
                  content: z.any().exactOptional(),
                  content_type: z.any().exactOptional(),
                  display_recipient: z.any().exactOptional(),
                  edit_history: z.any().exactOptional(),
                  id: z.any().exactOptional(),
                  is_me_message: z.any().exactOptional(),
                  last_edit_timestamp: z.any().exactOptional(),
                  last_moved_timestamp: z.any().exactOptional(),
                  reactions: z.any().exactOptional(),
                  recipient_id: z.any().exactOptional(),
                  sender_email: z.any().exactOptional(),
                  sender_full_name: z.any().exactOptional(),
                  sender_id: z.any().exactOptional(),
                  sender_realm_str: z.any().exactOptional(),
                  stream_id: z.any().exactOptional(),
                  subject: z.any().exactOptional(),
                  submessages: z.any().exactOptional(),
                  timestamp: z.any().exactOptional(),
                  topic_links: z.any().exactOptional(),
                  type: z.any().exactOptional(),
                  flags: z
                    .array(z.string())
                    .meta({
                      description:
                        "The user's [message flags][message-flags] for the message.\n\n**Changes**: In Zulip 8.0 (feature level 224), the `wildcard_mentioned`\nflag was deprecated in favor of the `stream_wildcard_mentioned` and\n`topic_wildcard_mentioned` flags. The `wildcard_mentioned` flag exists\nfor backwards compatibility with older clients and equals\n`stream_wildcard_mentioned || topic_wildcard_mentioned`. Clients\nsupporting older server versions should treat this field as a previous\nname for the `stream_wildcard_mentioned` flag as topic wildcard mentions\nwere not available prior to this feature level.\n\n[message-flags]: /api/update-message-flags#available-flags\n",
                    })
                    .exactOptional(),
                }),
              )
              .meta({
                description:
                  'An object containing details of the message.\n\n**Changes**: New in Zulip 5.0 (feature level 120).\n',
              })
              .exactOptional(),
          })
          .meta({
            examples: [
              {
                raw_content: "**Don't** forget your towel!",
                result: 'success',
                msg: '',
                message: {
                  subject: '',
                  sender_realm_str: 'zulip',
                  type: 'private',
                  content:
                    '<p>Security experts agree that relational algorithms are an interesting new topic in the field of networking, and scholars concur.</p>',
                  flags: ['read'],
                  id: 16,
                  display_recipient: [
                    {
                      id: 4,
                      is_mirror_dummy: false,
                      email: 'hamlet@zulip.com',
                      full_name: 'King Hamlet',
                    },
                    { id: 5, is_mirror_dummy: false, email: 'iago@zulip.com', full_name: 'Iago' },
                    {
                      id: 8,
                      is_mirror_dummy: false,
                      email: 'prospero@zulip.com',
                      full_name: 'Prospero from The Tempest',
                    },
                  ],
                  content_type: 'text/html',
                  is_me_message: false,
                  timestamp: 1527921326,
                  sender_id: 4,
                  sender_full_name: 'King Hamlet',
                  recipient_id: 27,
                  topic_links: [],
                  client: 'ZulipDataImport',
                  avatar_url:
                    'https://secure.gravatar.com/avatar/6d8cad0fd00256e7b40691d27ddfd466?d=identicon&version=1',
                  submessages: [],
                  sender_email: 'hamlet@zulip.com',
                  reactions: [],
                },
              },
            ],
          }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMessagesMessageId: t.procedure
    .input(z.object({ message_id: z.int() }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMessagesMessageId: t.procedure
    .input(z.object({ message_id: z.int() }))
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            detached_uploads: z
              .array(AttachmentSchema)
              .meta({
                description:
                  'Details on all files uploaded by the acting user whose only references\nwere removed when editing this message. Clients should ask the acting user\nif they wish to delete the uploaded files returned in this response,\nwhich might otherwise remain visible only in message edit history.\n\nNote that [access to message edit history][edit-history-access]\nis configurable; this detail may be important in presenting the\nquestion clearly to users.\n\nNew in Zulip 10.0 (feature level 285).\n\n[edit-history-access]: /help/restrict-message-edit-history-access\n',
              })
              .exactOptional(),
          })
          .meta({
            examples: [
              {
                result: 'success',
                msg: '',
                detached_uploads: [
                  {
                    id: 3,
                    name: '1253601-1.jpg',
                    path_id: '2/5d/BD5NRptFxPDKY3RUKwhhup8r/1253601-1.jpg',
                    size: 1339060,
                    create_time: 1687984706,
                    message_ids: [],
                  },
                ],
              },
            ],
          }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagesMessageIdReport: t.procedure
    .input(z.object({ message_id: z.int() }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagesMessageIdTyping: t.procedure
    .input(z.object({ message_id: z.int() }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
