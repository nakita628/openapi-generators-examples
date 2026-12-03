import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AnchorSchema,
  AttachmentSchema,
  JsonSuccessBaseSchema,
  JsonSuccessSchema,
  MessagesBaseSchema,
} from '../components'

export const getMessages = os
  .route({
    method: 'GET',
    path: '/messages',
    tags: ['messages'],
    summary: 'Get messages',
    description:
      "This endpoint is the primary way to fetch messages. It is used by all official\nZulip clients (e.g. the web, desktop, mobile, and terminal clients) as well as\nmany bots, API clients, backup scripts, etc.\n\nMost queries will specify a [narrow filter](/api/get-messages#parameter-narrow),\nto fetch the messages matching any supported [search\nquery](/help/search-for-messages). If not specified, it will return messages\ncorresponding to the user's [combined feed](/help/combined-feed). There are two\nways to specify which messages matching the narrow filter to fetch:\n\n- A range of messages, described by an `anchor` message ID (or a string-format\n  specification of how the server should computer an anchor to use) and a maximum\n  number of messages in each direction from that anchor.\n\n- A rarely used variant (`message_ids`) where the client specifies the message IDs\n  to fetch.\n\nThe server returns the matching messages, sorted by message ID, as well as some\nmetadata that makes it easy for a client to determine whether there are more\nmessages matching the query that were not returned due to the `num_before` and\n`num_after` limits.\n\nNote that a user's message history does not contain messages sent to\nchannels before they [subscribe](/api/subscribe), and newly created\nbot users are not usually subscribed to any channels.\n\nWe recommend requesting at most 1000 messages in a batch, to avoid generating very\nlarge HTTP responses. A maximum of 5000 messages can be obtained per request;\nattempting to exceed this will result in an error.\n\n**Changes**: The `message_ids` option is new in Zulip 10.0 (feature level 300).\n",
    successDescription: 'Success.',
  })
  .input(
    v.object({
      anchor: v.optional(AnchorSchema),
      include_anchor: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      anchor_date: v.optional(v.string()),
      num_before: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      num_after: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      narrow: v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.union([
                v.strictObject({
                  operator: v.string(),
                  operand: v.union([
                    v.string(),
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                      ),
                    ),
                  ]),
                  negated: v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                  ),
                }),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                  v.length(2),
                ),
              ]),
            ),
          ),
          [],
        ),
      ),
      client_gravatar: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      apply_markdown: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      use_first_unread_anchor: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      message_ids: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
      allow_empty_topic_name: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(
    v.intersect([
      JsonSuccessBaseSchema,
      v.pipe(
        v.strictObject({
          result: v.any(),
          msg: v.any(),
          ignored_parameters_unsupported: v.optional(v.any()),
          anchor: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'The same `anchor` specified in the request (or the computed one, if\n`use_first_unread_anchor` is `true`).\n\nOnly present if `message_ids` is not provided.\n',
              ),
            ),
          ),
          found_newest: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Whether the server promises that the `messages` list includes the very\nnewest messages matching the narrow (used by clients that paginate their\nrequests to decide whether there may be more messages to fetch).\n',
              ),
            ),
          ),
          found_oldest: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Whether the server promises that the `messages` list includes the very\noldest messages matching the narrow (used by clients that paginate their\nrequests to decide whether there may be more messages to fetch).\n',
              ),
            ),
          ),
          found_anchor: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Whether the anchor message is included in the\nresponse. If the message with the ID specified\nin the request does not exist, did not match\nthe narrow, or was excluded via\n`"include_anchor": false`, this will be false.\n',
              ),
            ),
          ),
          history_limited: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Whether the message history was limited due to\nplan restrictions. This flag is set to `true`\nonly when the oldest messages(`found_oldest`)\nmatching the narrow is fetched.\n',
              ),
            ),
          ),
          messages: v.pipe(
            v.array(
              v.intersect([
                MessagesBaseSchema,
                v.partial(
                  v.strictObject({
                    avatar_url: v.nullable(v.any()),
                    client: v.any(),
                    content: v.any(),
                    content_type: v.any(),
                    display_recipient: v.any(),
                    edit_history: v.any(),
                    id: v.any(),
                    is_me_message: v.any(),
                    last_edit_timestamp: v.any(),
                    last_moved_timestamp: v.any(),
                    reactions: v.any(),
                    recipient_id: v.any(),
                    sender_email: v.any(),
                    sender_full_name: v.any(),
                    sender_id: v.any(),
                    sender_realm_str: v.any(),
                    stream_id: v.any(),
                    subject: v.any(),
                    submessages: v.any(),
                    timestamp: v.any(),
                    topic_links: v.any(),
                    type: v.any(),
                    flags: v.pipe(
                      v.array(v.string()),
                      v.description(
                        "The user's [message flags][message-flags] for the message.\n\n**Changes**: In Zulip 8.0 (feature level 224), the `wildcard_mentioned`\nflag was deprecated in favor of the `stream_wildcard_mentioned` and\n`topic_wildcard_mentioned` flags. The `wildcard_mentioned` flag exists\nfor backwards compatibility with older clients and equals\n`stream_wildcard_mentioned || topic_wildcard_mentioned`. Clients\nsupporting older server versions should treat this field as a previous\nname for the `stream_wildcard_mentioned` flag as topic wildcard mentions\nwere not available prior to this feature level.\n\n[message-flags]: /api/update-message-flags#available-flags\n",
                      ),
                    ),
                    match_content: v.pipe(
                      v.string(),
                      v.description(
                        'Only present if keyword search was included among the narrow parameters.\n\nHTML content of a queried message that matches the narrow, with\n`<span class="highlight">` elements wrapping the matches for the\nsearch keywords.\n',
                      ),
                    ),
                    match_subject: v.pipe(
                      v.string(),
                      v.description(
                        'Only present if keyword search was included among the narrow parameters.\n\nHTML-escaped topic of a queried message that matches the narrow, with\n`<span class="highlight">` elements wrapping the matches for the\nsearch keywords.\n',
                      ),
                    ),
                  }),
                ),
              ]),
            ),
            v.description(
              'An array of `message` objects.\n\n**Changes**: In Zulip 3.1 (feature level 26), the\n`sender_short_name` field was removed from message\nobjects.\n',
            ),
          ),
        }),
        v.metadata({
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
                  content: '<p>Wait, is this from the frontend js code or backend python code</p>',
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
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessages = os
  .route({
    method: 'POST',
    path: '/messages',
    tags: ['messages'],
    summary: 'Send a message',
    description:
      'Send a [channel message](/help/introduction-to-topics) or a\n[direct message](/help/direct-messages).\n',
    successDescription: 'Success.',
  })
  .output(
    v.intersect([
      JsonSuccessBaseSchema,
      v.pipe(
        v.strictObject({
          result: v.optional(v.any()),
          msg: v.optional(v.any()),
          ignored_parameters_unsupported: v.optional(v.any()),
          id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The unique ID assigned to the sent message.\n'),
          ),
          message_url: v.pipe(
            v.string(),
            v.description(
              "A URL that [links directly to the sent\nmessage](/help/link-to-a-message-or-conversation#get-a-link-to-a-specific-message)\nwithin its conversation.\n\nFor channel messages, [the channel's name is included in the\nURL](/api/zulip-urls#encoding-channels) only when the sender has access to\nthe channel's metadata. Otherwise, a URL referencing the channel by ID alone\nis returned, so that the channel's name is not revealed to a sender who\ncannot otherwise access it (such as a bot with permission to post to the\nchannel but not to read it).\n\n**Changes**: New in Zulip 13.0 (feature level 508).\n",
            ),
          ),
          message_link: v.pipe(
            v.string(),
            v.description(
              'A [Markdown link](/help/format-your-message-using-markdown#links) to the\nsent message within its conversation, matching the link produced by the\n["Copy link to\nmessage"](/help/link-to-a-message-or-conversation#get-a-link-to-a-specific-message)\nfeature in the Zulip web app; for example,\n`[#channel name > topic name @ 💬](message_url)`.\n\nFor direct messages, and for channel messages where the channel name is\nomitted from `message_url` as described above, this is the same plain URL as\n`message_url` since there is no suitable text label for the Markdown link\nformatting.\n\n**Changes**: New in Zulip 13.0 (feature level 508).\n',
            ),
          ),
          automatic_new_visibility_policy: v.optional(
            v.pipe(
              v.union([v.literal(2), v.literal(3)]),
              v.description(
                "If the message's sender had configured their [visibility policy settings](/help/mute-a-topic)\nto potentially automatically follow or unmute topics when sending messages,\nand one of these policies did in fact change the user's visibility policy\nfor the topic where this message was sent, the new value for that user's\nvisibility policy for the recipient topic.\n\nOnly present if the sender's visibility was in fact changed.\n\nThe value can be either [unmuted or followed](/api/update-user-topic#parameter-visibility_policy).\n\nClients will also be notified about the change in policy via a\n`user_topic` event as usual. This field is intended to be used by clients\nto explicitly inform the user when a topic's visibility policy was changed\nautomatically due to sending a message.\n\nFor example, the Zulip web application uses this field to decide whether\nto display a warning or notice suggesting to unmute the topic after\nsending a message to a muted channel. Such a notice would be confusing in\nthe event that the act of sending the message had already resulted in the\nuser automatically unmuting or following the topic in question.\n\n**Changes**: New in Zulip 8.0 (feature level 218).\n",
              ),
            ),
          ),
        }),
        v.metadata({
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
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMessagesMessageIdHistory = os
  .route({
    method: 'GET',
    path: '/messages/{message_id}/history',
    tags: ['messages'],
    summary: "Get a message's edit history",
    description:
      'Fetch the message edit history of a previously edited message.\n\nNote that edit history may be disabled in some organizations; see the\n[Zulip help center documentation on editing messages][edit-settings].\n\n[edit-settings]: /help/view-a-messages-edit-history\n',
    successDescription: 'Success.',
  })
  .input(
    v.object({
      message_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      allow_empty_topic_name: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(
    v.intersect([
      JsonSuccessBaseSchema,
      v.pipe(
        v.partial(
          v.strictObject({
            result: v.any(),
            msg: v.any(),
            ignored_parameters_unsupported: v.any(),
            message_history: v.pipe(
              v.array(
                v.partial(
                  v.strictObject({
                    topic: v.pipe(
                      v.string(),
                      v.description(
                        'The topic of the message immediately\nafter this edit event.\n',
                      ),
                    ),
                    prev_topic: v.pipe(
                      v.string(),
                      v.description(
                        "Only present if message's topic was edited.\n\nThe topic of the message immediately\nprior to this edit event.\n",
                      ),
                    ),
                    stream: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        "Only present if message's channel was edited.\n\nThe ID of the channel containing the message\nimmediately after this edit event.\n\n**Changes**: New in Zulip 5.0 (feature level 118).\n",
                      ),
                    ),
                    prev_stream: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        "Only present if message's channel was edited.\n\nThe ID of the channel containing the message immediately\nprior to this edit event.\n\n**Changes**: New in Zulip 3.0 (feature level 1).\n",
                      ),
                    ),
                    content: v.pipe(
                      v.string(),
                      v.description(
                        'The raw [Zulip-flavored Markdown](/help/format-your-message-using-markdown) content of the message\nimmediately after this edit event.\n',
                      ),
                    ),
                    rendered_content: v.pipe(
                      v.string(),
                      v.description(
                        "The rendered HTML representation of `content`.\n\nSee [Markdown message formatting](/api/message-formatting) for details on Zulip's HTML format.\n",
                      ),
                    ),
                    prev_content: v.pipe(
                      v.string(),
                      v.description(
                        "Only present if message's content was edited.\n\nThe raw [Zulip-flavored Markdown](/help/format-your-message-using-markdown) content of the message immediately\nprior to this edit event.\n",
                      ),
                    ),
                    prev_rendered_content: v.pipe(
                      v.string(),
                      v.description(
                        "Only present if message's content was edited.\n\nThe rendered HTML representation of `prev_content`.\n\nSee [Markdown message formatting](/api/message-formatting) for details on Zulip's HTML format.\n",
                      ),
                    ),
                    user_id: v.pipe(
                      v.nullable(v.pipe(v.number(), v.integer())),
                      v.description(
                        'The ID of the user that made the edit.\n\nWill be `null` only for edit history\nevents predating March 2017.\n\nClients can display edit history events where this\nis `null` as modified by either the sender (for content\nedits) or an unknown user (for topic edits).\n',
                      ),
                    ),
                    content_html_diff: v.pipe(
                      v.string(),
                      v.description(
                        "Only present if message's content was edited.\n\nAn HTML diff between this version of the message\nand the previous one.\n",
                      ),
                    ),
                    timestamp: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The UNIX timestamp for this edit.\n'),
                    ),
                  }),
                ),
              ),
              v.description(
                'A chronologically sorted, oldest to newest, array\nof `snapshot` objects, each one with the values of\nthe message after the edit.\n',
              ),
            ),
          }),
        ),
        v.metadata({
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
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessagesFlags = os
  .route({
    method: 'POST',
    path: '/messages/flags',
    tags: ['messages'],
    summary: 'Update personal message flags',
    description:
      'Add or remove personal message flags like `read` and `starred`\non a collection of message IDs.\n\nSee also the endpoint for [updating flags on a range of\nmessages within a narrow](/api/update-message-flags-for-narrow).\n',
    successDescription: 'Success.',
  })
  .output(
    v.intersect([
      JsonSuccessBaseSchema,
      v.pipe(
        v.partial(
          v.strictObject({
            result: v.any(),
            msg: v.any(),
            ignored_parameters_unsupported: v.any(),
            messages: v.pipe(
              v.array(v.pipe(v.number(), v.integer())),
              v.description('An array with the IDs of the modified messages.\n'),
            ),
            ignored_because_not_subscribed_channels: v.pipe(
              v.array(v.pipe(v.number(), v.integer())),
              v.description(
                'Only present if the flag is `read` and the operation is `remove`.\n\nZulip has an invariant that all unread messages must be in channels\nthe user is subscribed to. This field will contain a list of the\nchannels whose messages were skipped to mark as unread because the\nuser is not subscribed to them.\n\n**Changes**: New in Zulip 10.0 (feature level 355).\n',
              ),
            ),
          }),
        ),
        v.metadata({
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
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessagesFlagsNarrow = os
  .route({
    method: 'POST',
    path: '/messages/flags/narrow',
    tags: ['messages'],
    summary: 'Update personal message flags for narrow',
    description:
      'Add or remove personal message flags like `read` and `starred`\non a range of messages within a narrow.\n\nSee also [the endpoint for updating flags on specific message\nIDs](/api/update-message-flags).\n\n**Changes**: New in Zulip 6.0 (feature level 155).\n',
    successDescription: 'Success.',
  })
  .output(
    v.intersect([
      JsonSuccessBaseSchema,
      v.pipe(
        v.strictObject({
          result: v.optional(v.any()),
          msg: v.optional(v.any()),
          processed_count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The number of messages that were within the\nupdate range (at most `num_before + 1 +\nnum_after`).\n',
            ),
          ),
          updated_count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "The number of messages where the flag's\nvalue was changed (at most\n`processed_count`).\n",
            ),
          ),
          first_processed_id: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'The ID of the oldest message within the\nupdate range, or `null` if the range was\nempty.\n',
            ),
          ),
          last_processed_id: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'The ID of the newest message within the\nupdate range, or `null` if the range was\nempty.\n',
            ),
          ),
          found_oldest: v.pipe(
            v.boolean(),
            v.description(
              'Whether the update range reached backward\nfar enough to include very oldest message\nmatching the narrow (used by clients doing a\nbulk update to decide whether to issue\nanother request anchored at\n`first_processed_id`).\n',
            ),
          ),
          found_newest: v.pipe(
            v.boolean(),
            v.description(
              'Whether the update range reached forward far\nenough to include very oldest message\nmatching the narrow (used by clients doing a\nbulk update to decide whether to issue\nanother request anchored at\n`last_processed_id`).\n',
            ),
          ),
          ignored_because_not_subscribed_channels: v.optional(
            v.pipe(
              v.array(v.pipe(v.number(), v.integer())),
              v.description(
                'Only present if the flag is `read` and the operation is `remove`.\n\nZulip has an invariant that all unread messages must be in channels\nthe user is subscribed to. This field will contain a list of the\nchannels whose messages were skipped to mark as unread because the\nuser is not subscribed to them.\n\n**Changes**: New in Zulip 10.0 (feature level 355).\n',
              ),
            ),
          ),
        }),
        v.metadata({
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
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessagesRender = os
  .route({
    method: 'POST',
    path: '/messages/render',
    tags: ['messages'],
    summary: 'Render a message',
    description: 'Render a message to HTML.\n',
    successDescription: 'Success.',
  })
  .output(
    v.intersect([
      JsonSuccessBaseSchema,
      v.pipe(
        v.partial(
          v.strictObject({
            result: v.any(),
            msg: v.any(),
            ignored_parameters_unsupported: v.any(),
            rendered: v.pipe(v.string(), v.description('The rendered HTML.\n')),
          }),
        ),
        v.metadata({
          examples: [{ msg: '', rendered: '<p><strong>foo</strong></p>', result: 'success' }],
        }),
      ),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessagesMessageIdReactions = os
  .route({
    method: 'POST',
    path: '/messages/{message_id}/reactions',
    tags: ['messages'],
    summary: 'Add an emoji reaction',
    description: 'Add an [emoji reaction](/help/emoji-reactions) to a message.\n',
    successDescription: 'Success.',
  })
  .input(
    v.object({
      message_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMessagesMessageIdReactions = os
  .route({
    method: 'DELETE',
    path: '/messages/{message_id}/reactions',
    tags: ['messages'],
    summary: 'Remove an emoji reaction',
    description: 'Remove an [emoji reaction](/help/emoji-reactions) from a message.\n',
    successDescription: 'Success.',
  })
  .input(
    v.object({
      message_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMessagesMessageIdReadReceipts = os
  .route({
    method: 'GET',
    path: '/messages/{message_id}/read_receipts',
    tags: ['messages'],
    summary: "Get a message's read receipts",
    description:
      "Returns a list containing the IDs for all users who have\nmarked the message as read (and whose privacy settings allow\nsharing that information).\n\nThe list of users IDs will include any bots who have marked\nthe message as read via the API (providing a way for bots to\nindicate whether they have processed a message successfully in\na way that can be easily inspected in a Zulip client). Bots\nfor which this behavior is not desired may disable the\n`send_read_receipts` setting via the API.\n\nIt will never contain the message's sender.\n\n**Changes**: New in Zulip 6.0 (feature level 137).\n",
    successDescription: 'Success.',
  })
  .input(
    v.object({
      message_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(
    v.intersect([
      JsonSuccessBaseSchema,
      v.pipe(
        v.partial(
          v.strictObject({
            result: v.any(),
            msg: v.any(),
            ignored_parameters_unsupported: v.any(),
            user_ids: v.pipe(
              v.array(v.pipe(v.number(), v.integer())),
              v.description(
                'An array of IDs of users who have marked the target message as\nread and whose read status is available to the current user.\n\nThe IDs of users who have disabled sending read receipts\n(`"send_read_receipts": false`) will never appear in the response,\nnor will the message\'s sender. Additionally, the IDs of any users\nwho have been muted by the current user or who have muted the\ncurrent user will not be included in the response.\n\nThe current user\'s ID will appear if they have marked the target\nmessage as read.\n\n**Changes**: Prior to Zulip 6.0 (feature level 143), the IDs of\nusers who have been muted by or have muted the current user were\nincluded in the response.\n',
              ),
            ),
          }),
        ),
        v.metadata({ examples: [{ msg: '', result: 'success', user_ids: [3, 7, 9] }] }),
      ),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMessagesMatchesNarrow = os
  .route({
    method: 'GET',
    path: '/messages/matches_narrow',
    tags: ['messages'],
    summary: 'Check if messages match a narrow',
    description:
      'Check whether a set of messages match a [narrow](/api/construct-narrow).\n\nFor many common narrows (e.g. a topic), clients can write an efficient\nclient-side check to determine whether a newly arrived message belongs\nin the view.\n\nThis endpoint is designed to allow clients to handle more complex narrows\nfor which the client does not (or in the case of full-text search, cannot)\nimplement this check.\n\nThe format of the `match_subject` and `match_content` objects is designed\nto match those returned by the [`GET /messages`](/api/get-messages#response)\nendpoint, so that a client can splice these fields into a `message` object\nreceived from [`GET /events`](/api/get-events#message) and end up with an\nextended message object identical to how a [`GET /messages`](/api/get-messages)\nrequest for the current narrow would have returned the message.\n',
    successDescription: 'Success.',
  })
  .input(
    v.object({
      msg_ids: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      ),
      narrow: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.object({})),
      ),
    }),
  )
  .output(
    v.intersect([
      JsonSuccessBaseSchema,
      v.pipe(
        v.partial(
          v.strictObject({
            result: v.any(),
            msg: v.any(),
            ignored_parameters_unsupported: v.any(),
            messages: v.pipe(
              v.record(
                v.string(),
                v.pipe(
                  v.partial(
                    v.strictObject({
                      match_content: v.pipe(
                        v.string(),
                        v.description(
                          'HTML content of a queried message that matches the narrow. If the\nnarrow is a search narrow, `<span class="highlight">` elements\nwill be included, wrapping the matches for the search keywords.\n',
                        ),
                      ),
                      match_subject: v.pipe(
                        v.string(),
                        v.description(
                          'HTML-escaped topic of a queried message that matches the narrow. If the\nnarrow is a search narrow, `<span class="highlight">` elements\nwill be included wrapping the matches for the search keywords.\n',
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    '`message_id`: The ID of the message that matches the narrow. No record will be returned\nfor queried messages that do not match the narrow.\n',
                  ),
                ),
              ),
              v.description(
                'A dictionary with a key for each queried message that matches the narrow,\nwith message IDs as keys and search rendering data as values.\n',
              ),
            ),
          }),
        ),
        v.metadata({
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
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMessagesMessageId = os
  .route({
    method: 'GET',
    path: '/messages/{message_id}',
    tags: ['messages'],
    summary: 'Fetch a single message',
    description:
      "Given a message ID, return the message object.\n\nAdditionally, a `raw_content` field is included. This field is\nuseful for clients that primarily work with HTML-rendered\nmessages but might need to occasionally fetch the message's\nraw [Zulip-flavored Markdown](/help/format-your-message-using-markdown) (e.g. for [view\nsource](/help/view-the-markdown-source-of-a-message) or\nprefilling a message edit textarea).\n\n**Changes**: Before Zulip 5.0 (feature level 120), this\nendpoint only returned the `raw_content` field.\n",
    successDescription: 'Success.',
  })
  .input(
    v.object({
      message_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      apply_markdown: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      allow_empty_topic_name: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(
    v.intersect([
      JsonSuccessBaseSchema,
      v.pipe(
        v.partial(
          v.strictObject({
            result: v.any(),
            msg: v.any(),
            ignored_parameters_unsupported: v.any(),
            raw_content: v.pipe(
              v.string(),
              v.description(
                'The raw Markdown content of the message.\n\nSee the help center article on [message formatting](/help/format-your-message-using-markdown) for details on Zulip-flavored Markdown.\n\n**Deprecated** and to be removed once no longer required for\nlegacy clients. Modern clients should prefer passing\n`"apply_markdown": false` to request raw message content.\n',
              ),
              v.metadata({ deprecated: true }),
            ),
            message: v.pipe(
              v.intersect([
                MessagesBaseSchema,
                v.partial(
                  v.strictObject({
                    avatar_url: v.nullable(v.any()),
                    client: v.any(),
                    content: v.any(),
                    content_type: v.any(),
                    display_recipient: v.any(),
                    edit_history: v.any(),
                    id: v.any(),
                    is_me_message: v.any(),
                    last_edit_timestamp: v.any(),
                    last_moved_timestamp: v.any(),
                    reactions: v.any(),
                    recipient_id: v.any(),
                    sender_email: v.any(),
                    sender_full_name: v.any(),
                    sender_id: v.any(),
                    sender_realm_str: v.any(),
                    stream_id: v.any(),
                    subject: v.any(),
                    submessages: v.any(),
                    timestamp: v.any(),
                    topic_links: v.any(),
                    type: v.any(),
                    flags: v.pipe(
                      v.array(v.string()),
                      v.description(
                        "The user's [message flags][message-flags] for the message.\n\n**Changes**: In Zulip 8.0 (feature level 224), the `wildcard_mentioned`\nflag was deprecated in favor of the `stream_wildcard_mentioned` and\n`topic_wildcard_mentioned` flags. The `wildcard_mentioned` flag exists\nfor backwards compatibility with older clients and equals\n`stream_wildcard_mentioned || topic_wildcard_mentioned`. Clients\nsupporting older server versions should treat this field as a previous\nname for the `stream_wildcard_mentioned` flag as topic wildcard mentions\nwere not available prior to this feature level.\n\n[message-flags]: /api/update-message-flags#available-flags\n",
                      ),
                    ),
                  }),
                ),
              ]),
              v.description(
                'An object containing details of the message.\n\n**Changes**: New in Zulip 5.0 (feature level 120).\n',
              ),
            ),
          }),
        ),
        v.metadata({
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
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMessagesMessageId = os
  .route({
    method: 'DELETE',
    path: '/messages/{message_id}',
    tags: ['messages'],
    summary: 'Delete a message',
    description:
      'Permanently delete a message.\n\nThis API corresponds to the [delete a message completely][delete-completely]\nfeature documented in the Zulip help center.\n\nA user must be able to access the content of a message in order to delete it.\nSee [channel permissions](/help/channel-permissions) for more information\nabout content access for channel messages. For direct messages, the user\nmust have received or sent the direct message to have content access.\n\nSee [restricting message deletion](/help/restrict-message-editing-and-deletion)\nfor documentation on when users are allowed to delete messages.\n\nThe relevant realm settings in the API that are related to the above linked\ndocumentation on when users are allowed to delete messages are:\n\n- `realm_can_delete_any_message_group`\n- `realm_can_delete_own_message_group`\n- `realm_can_set_delete_message_policy_group`\n- `realm_message_content_delete_limit_seconds`\n\nThe relevant per-channel permission settings in the API that are related to the\nabove linked documentation on when users are allowed to delete messages in a\nspecific channel are:\n\n- `can_delete_any_message_group`\n- `can_delete_own_message_group`\n\nMore details about these realm and channel settings can be found in the\n[`POST /register`](/api/register-queue) response.\n\n**Changes**: Prior to Zulip 10.0 (feature level 281), only organization\nadministrators had permission to permanently delete a message.\n\n[delete-completely]: /help/delete-a-message#delete-a-message-completely\n',
    successDescription: 'Success.',
  })
  .input(
    v.object({
      message_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMessagesMessageId = os
  .route({
    method: 'PATCH',
    path: '/messages/{message_id}',
    tags: ['messages'],
    summary: 'Edit a message',
    description:
      'Update the content, topic, or channel of the message with the specified\nID.\n\nYou can [resolve topics](/help/resolve-a-topic) by editing the topic to\n`✔ {original_topic}` with the `propagate_mode` parameter set to\n`"change_all"`.\n\nSee [configuring message editing][config-message-editing] for detailed\ndocumentation on when users are allowed to edit message content, and\n[restricting moving messages][restrict-move-messages] for detailed\ndocumentation on when users are allowed to change a message\'s topic\nand/or channel.\n\nThe relevant realm settings in the API that are related to the above\nlinked documentation on when users are allowed to update messages are:\n\n- `allow_message_editing`\n- `can_resolve_topics_group`\n- `can_move_messages_between_channels_group`\n- `can_move_messages_between_topics_group`\n- `message_content_edit_limit_seconds`\n- `move_messages_within_stream_limit_seconds`\n- `move_messages_between_streams_limit_seconds`\n\nMore details about these realm settings can be found in the\n[`POST /register`](/api/register-queue) response or in the documentation\nof the [`realm op: update_dict`](/api/get-events#realm-update_dict)\nevent in [`GET /events`](/api/get-events).\n\n**Changes**: Prior to Zulip 10.0 (feature level 367), the permission for\nresolving a topic was managed by `can_move_messages_between_topics_group`.\nAs of this feature level, users belonging to the `can_resolve_topics_group`\nwill have the permission to [resolve topics](/help/resolve-a-topic) in the organization.\n\nIn Zulip 10.0 (feature level 316), `edit_topic_policy`\nwas removed and replaced by `can_move_messages_between_topics_group`\nrealm setting.\n\n**Changes**: In Zulip 10.0 (feature level 310), `move_messages_between_streams_policy`\nwas removed and replaced by `can_move_messages_between_channels_group`\nrealm setting.\n\nPrior to Zulip 7.0 (feature level 172), anyone could add a\ntopic to channel messages without a topic, regardless of the organization\'s\n[topic editing permissions](/help/restrict-moving-messages). As of this\nfeature level, messages without topics have the same restrictions for\ntopic edits as messages with topics.\n\nBefore Zulip 7.0 (feature level 172), by using the `change_all` value for\nthe `propagate_mode` parameter, users could move messages after the\norganization\'s configured time limits for changing a message\'s topic or\nchannel had passed. As of this feature level, the server will [return an\nerror](/api/update-message#response) with `"code":\n"MOVE_MESSAGES_TIME_LIMIT_EXCEEDED"` if users, other than organization\nadministrators or moderators, try to move messages after these time\nlimits have passed.\n\nBefore Zulip 7.0 (feature level 162), users who were not administrators or\nmoderators could only edit topics if the target message was sent within the\nlast 3 days. As of this feature level, that time limit is now controlled by\nthe realm setting `move_messages_within_stream_limit_seconds`. Also at this\nfeature level, a similar time limit for moving messages between channels was\nadded, controlled by the realm setting\n`move_messages_between_streams_limit_seconds`. Previously, all users who\nhad permission to move messages between channels did not have any time limit\nrestrictions when doing so.\n\nBefore Zulip 7.0 (feature level 159), editing channels and topics of messages\nwas forbidden if the realm setting for `allow_message_editing` was `false`,\nregardless of an organization\'s configuration for the realm settings\n`edit_topic_policy` or `move_messages_between_streams_policy`.\n\nBefore Zulip 7.0 (feature level 159), message senders were allowed to edit\nthe topic of their messages indefinitely.\n\nIn Zulip 5.0 (feature level 75), the `edit_topic_policy` realm setting\nwas added, replacing the `allow_community_topic_editing` boolean.\n\nIn Zulip 4.0 (feature level 56), the `move_messages_between_streams_policy`\nrealm setting was added.\n\n[config-message-editing]: /help/restrict-message-editing-and-deletion\n[restrict-move-messages]: /help/restrict-moving-messages\n',
    successDescription: 'Success.',
  })
  .input(
    v.object({
      message_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(
    v.intersect([
      JsonSuccessBaseSchema,
      v.pipe(
        v.partial(
          v.strictObject({
            result: v.any(),
            msg: v.any(),
            ignored_parameters_unsupported: v.any(),
            detached_uploads: v.pipe(
              v.array(AttachmentSchema),
              v.description(
                'Details on all files uploaded by the acting user whose only references\nwere removed when editing this message. Clients should ask the acting user\nif they wish to delete the uploaded files returned in this response,\nwhich might otherwise remain visible only in message edit history.\n\nNote that [access to message edit history][edit-history-access]\nis configurable; this detail may be important in presenting the\nquestion clearly to users.\n\nNew in Zulip 10.0 (feature level 285).\n\n[edit-history-access]: /help/restrict-message-edit-history-access\n',
              ),
            ),
          }),
        ),
        v.metadata({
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
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessagesMessageIdReport = os
  .route({
    method: 'POST',
    path: '/messages/{message_id}/report',
    tags: ['messages'],
    summary: 'Report a message',
    description:
      'Sends a notification to the organization\'s [moderation request\nchannel](/help/enable-moderation-requests), if it is configured, that\nreports the targeted message for [review and moderation](/help/report-a-message).\n\nClients should check the `moderation_request_channel` realm setting to\ndecide whether to show the option to report messages in the UI.\n\nIf the `report_type` parameter value is `"other"`, the `description`\nparameter is required. Clients should also enforce and communicate this\nbehavior in the UI.\n\n**Changes**: Before Zulip 13.0 (feature level 511), this endpoint\ndid not return an error if the message report failed to be sent to the\nmoderation request channel.\n\nNew in Zulip 11.0 (feature level 382). This API builds on the\n`moderation_request_channel` realm setting, which was added in\nfeature level 331.\n',
    successDescription: 'Success.',
  })
  .input(
    v.object({
      message_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessagesMessageIdTyping = os
  .route({
    method: 'POST',
    path: '/messages/{message_id}/typing',
    tags: ['users'],
    summary: 'Set "typing" status for message editing',
    description:
      'Notify other users whether the current user is editing a message.\n\nTyping notifications for editing messages follow the same protocol as\n[set-typing-status](/api/set-typing-status), see that endpoint for\ndetails.\n\n**Changes**: Before Zulip 10.0 (feature level 361), the endpoint was\nnamed `/message_edit_typing` with `message_id` a required parameter in\nthe request body. Clients are recommended to start using sending these\ntyping notifications starting from this feature level.\n\nNew in Zulip 10.0 (feature level 351). Previously, typing notifications were\nnot available when editing messages.\n',
    successDescription: 'Success.',
  })
  .input(
    v.object({
      message_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
