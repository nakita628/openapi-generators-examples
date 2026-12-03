import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const chatRouter = t.router({
  getChatChannelsChannelId: t.procedure
    .input(v.object({ channelId: v.string() }))
    .output(
      v.pipe(
        v.partial(
          v.object({
            id: v.pipe(v.string(), v.description('Channel Id.')),
            name: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(128)),
              v.description('Name of the channel.'),
            ),
            type: v.pipe(
              v.union([v.literal(1), v.literal(2), v.literal(3)]),
              v.description(
                'Type of the channel. The value can be one of the following:<br>\n`1`: Private channel. In this type of channel, members must be invited to join a channel.<br>\n`2`: Private channel with members that belong to one Zoom account. Members in this channel should be invited and the members should be from the same organization.<br>\n`3`: Public channel. Anyone can search for this channel and join the channel.<br>',
              ),
            ),
          }),
        ),
        v.description(
          'The channel object represents a Zoom chat [channel](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-). ',
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChatChannelsChannelId: t.procedure
    .input(v.object({ channelId: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChatChannelsChannelId: t.procedure
    .input(
      v.object({
        channelId: v.string(),
        name: v.pipe(v.string(), v.description('A new name for the channel.')),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatChannelsChannelIdMembersMe: t.procedure
    .input(v.object({ channelId: v.string() }))
    .output(
      v.partial(
        v.object({
          added_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The date and time at which a user joined the channel.'),
          ),
          id: v.pipe(
            v.string(),
            v.description('Member Id of the user who joined the public channel.'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChatChannelsChannelIdMembersMe: t.procedure
    .input(v.object({ channelId: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChatChannelsChannelIdMembersMemberId: t.procedure
    .input(v.object({ channelId: v.string(), memberId: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatUsersMeContacts: t.procedure
    .input(
      v.object({
        type: v.optional(v.string(), 'company'),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(50)), 10),
        next_page_token: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          contacts: v.pipe(
            v.array(
              v.partial(
                v.object({
                  email: v.pipe(
                    v.pipe(v.string(), v.email()),
                    v.description("Contact's email address."),
                  ),
                  first_name: v.pipe(v.string(), v.description("Contact's first name.")),
                  id: v.pipe(v.string(), v.description('Contact Id.')),
                  last_name: v.pipe(v.string(), v.description("Contact's last name.")),
                }),
              ),
            ),
            v.description('The contacts object.'),
          ),
          next_page_token: v.pipe(
            v.string(),
            v.description(
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
            ),
          ),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer(), v.maxValue(100)),
            v.description(
              'The number of records returned with a single API call.\nDefault value: 30.',
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatUsersMeContactsContactId: t.procedure
    .input(v.object({ contactId: v.string(), query_presence_status: v.optional(v.boolean()) }))
    .output(
      v.partial(
        v.object({
          direct_numbers: v.pipe(
            v.array(v.string()),
            v.description('Direct number(s) assigned to the contact.'),
          ),
          email: v.pipe(v.pipe(v.string(), v.email()), v.description("Contact's email address.")),
          extension_number: v.pipe(v.string(), v.description('Extension number of the contact.')),
          first_name: v.pipe(v.string(), v.description("Contact's first name")),
          id: v.pipe(v.string(), v.description('User ID of the contact.')),
          last_name: v.pipe(v.string(), v.description("Contact's last name")),
          phone_number: v.pipe(v.string(), v.description('Phone number of the contact.')),
          presence_status: v.pipe(
            v.picklist(['Do_Not_Disturb', 'Away', 'Available', 'Offline']),
            v.description(
              "Contact's Presence Status in the Zoom Chat Client. The status can be one of the following: <br> `Do_Not_Disturb`<br> `Away`<br> `Available`<br> `Offline`",
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatUsersUserIdChannels: t.procedure
    .input(
      v.object({
        userId: v.string(),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(50)), 10),
        next_page_token: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          channels: v.pipe(
            v.array(
              v.partial(
                v.object({
                  channels_settings: v.partial(
                    v.object({
                      allow_to_add_external_users: v.pipe(v.number(), v.integer()),
                      new_members_can_see_previous_messages_files: v.boolean(),
                      posting_permissions: v.pipe(v.number(), v.integer()),
                    }),
                  ),
                  id: v.pipe(
                    v.string(),
                    v.description('Channel ID: Unique identifier of the Channel.'),
                  ),
                  name: v.pipe(v.string(), v.description('Name of the channel.')),
                  type: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'Type of the channel. The value can be one of the following:<br>\n`1`: **Private channel.** In this type of channel, members must be invited to join a channel.<br>\n`2`: **Private channel with users that belong to the same Zoom account**. Members in this channel should be invited and the members should be from the same organization.<br>\n`3`: **Public channel.** Anyone can search for this channel and join the channel. External members cannot be invited.<br>\n`4`: **New chat**. This is an instant channel which can be created by adding members to a new chat.<br>\n`5`: **Public channel**, similar to above, except members can invite members of other accounts.',
                    ),
                  ),
                }),
              ),
            ),
            v.description('Chat Channel object(s).'),
          ),
          next_page_token: v.pipe(
            v.string(),
            v.description(
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
            ),
          ),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer(), v.maxValue(100)),
            v.description(
              'The number of records returned with a single API call.\nDefault value: 30.',
            ),
          ),
          total_records: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The total number of records found.'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatUsersUserIdChannels: t.procedure
    .input(
      v.object({
        userId: v.string(),
        members: v.optional(
          v.pipe(
            v.array(
              v.object({
                email: v.pipe(
                  v.pipe(v.string(), v.email()),
                  v.description("Member's email address."),
                ),
              }),
            ),
            v.description(
              'Member(s) to include in the channel. A max of 5 members can be added to the channel at once with this API.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(128)), v.description('Name of the channel.')),
        ),
        type: v.optional(
          v.pipe(
            v.union([v.literal(1), v.literal(2), v.literal(3)]),
            v.description(
              'Type of the channel. The value can be one of the following:<br>\n`1`: Private channel. In this type of channel, members must be invited to join a channel.<br>\n`2`: Private channel with members that belong to one Zoom account. Members in this channel should be invited and the members should be from the same organization.<br>\n`3`: Public channel. Anyone can search for this channel and join the channel.<br>\n`4`: New chat. This is an instant channel which can be created by adding members to a new chat. ',
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          id: v.pipe(v.string(), v.description('Channel ID: Unique Identifier of the Channel.')),
          jid: v.pipe(v.string(), v.description('Channel JID. ')),
          name: v.pipe(v.string(), v.description('Channel name.')),
          type: v.pipe(v.pipe(v.number(), v.integer()), v.description('Channel type.')),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatUsersUserIdChannelsChannelId: t.procedure
    .input(v.object({ userId: v.string(), channelId: v.string() }))
    .output(
      v.pipe(
        v.partial(
          v.object({
            id: v.pipe(v.string(), v.description('Channel Id.')),
            name: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(128)),
              v.description('Name of the channel.'),
            ),
            type: v.pipe(
              v.union([v.literal(1), v.literal(2), v.literal(3)]),
              v.description(
                'Type of the channel. The value can be one of the following:<br>\n`1`: Private channel. In this type of channel, members must be invited to join a channel.<br>\n`2`: Private channel with members that belong to one Zoom account. Members in this channel should be invited and the members should be from the same organization.<br>\n`3`: Public channel. Anyone can search for this channel and join the channel.<br>',
              ),
            ),
          }),
        ),
        v.description(
          'The channel object represents a Zoom chat [channel](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-). ',
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChatUsersUserIdChannelsChannelId: t.procedure
    .input(v.object({ userId: v.string(), channelId: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChatUsersUserIdChannelsChannelId: t.procedure
    .input(
      v.object({
        userId: v.string(),
        channelId: v.string(),
        name: v.pipe(v.string(), v.description('A new name for the channel.')),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatUsersUserIdChannelsChannelIdMembers: t.procedure
    .input(
      v.object({
        userId: v.string(),
        channelId: v.string(),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(100)), 30),
        next_page_token: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        members: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  email: v.pipe(
                    v.pipe(v.string(), v.email()),
                    v.description('Email address of the member.'),
                  ),
                  first_name: v.pipe(v.string(), v.description("Member's first name.")),
                  id: v.pipe(
                    v.string(),
                    v.description('Member ID: Unique Identifier of the member.'),
                  ),
                  last_name: v.pipe(v.string(), v.description("Member's last name.")),
                  role: v.pipe(
                    v.picklist(['admin', 'owner', 'member']),
                    v.description(
                      'The role of the member. The value can be one of these: `owner`, `admin`, `member`. ',
                    ),
                  ),
                }),
              ),
            ),
            v.description('Members in a channel.'),
          ),
        ),
        next_page_token: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
            ),
          ),
        ),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.maxValue(100)), 30),
          v.description('The number of records returned with a single API call. '),
        ),
        total_records: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The total number of records returned.'),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatUsersUserIdChannelsChannelIdMembers: t.procedure
    .input(
      v.object({
        userId: v.string(),
        channelId: v.string(),
        members: v.optional(
          v.pipe(
            v.array(
              v.object({
                email: v.pipe(
                  v.pipe(v.string(), v.email()),
                  v.description('Email adress of the member.'),
                ),
              }),
            ),
            v.description(
              'Members of a channel. You can invite up to a max number of 5 members with a single API call.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          added_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The date and time at which the member(s) are added to the channe.'),
          ),
          ids: v.pipe(v.array(v.string()), v.description('Member Ids of the members.')),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChatUsersUserIdChannelsChannelIdMembersMemberId: t.procedure
    .input(v.object({ userId: v.string(), channelId: v.string(), memberId: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatUsersUserIdMessages: t.procedure
    .input(
      v.object({
        userId: v.string(),
        to_contact: v.optional(v.string()),
        to_channel: v.optional(v.string()),
        date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(50)), 10),
        next_page_token: v.optional(v.string()),
        include_deleted_and_edited_message: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.object({
          date: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              v.description(
                'The date provided in the query parameter. If a date is not provided, the default value is the **current date**.',
              ),
            ),
          ),
          messages: v.optional(
            v.pipe(
              v.array(
                v.partial(
                  v.object({
                    date_time: v.pipe(
                      v.string(),
                      v.description('The date-time at which the message was sent.'),
                    ),
                    id: v.pipe(
                      v.string(),
                      v.description('Message ID: Unique Identifier of the message.'),
                    ),
                    message: v.pipe(v.string(), v.description('The message content.')),
                    reply_main_message_id: v.pipe(
                      v.string(),
                      v.description(
                        'Unique identifier of a reply. This field will only be returned if the message is a reply message.',
                      ),
                    ),
                    reply_main_message_timestamp: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.description(
                        'Timestamp of when the reply message was sent. This field will only be returned if the message is a reply message.\n\nThe value of this field will be in **long** format(int64). ',
                      ),
                    ),
                    sender: v.pipe(
                      v.string(),
                      v.description('The email address of the sender of the message.'),
                    ),
                    status: v.pipe(
                      v.picklist(['Deleted', 'Edited', 'Normal']),
                      v.description(
                        'This field indicates whether a message is an original message(unedited), an edited message or a deleted message.\n\nThis field is only returned if you set the value of `for include_deleted_and_edited_message` query parameter to `true`.',
                      ),
                    ),
                    timestamp: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.description('The timestamp of the message in microseconds.'),
                    ),
                  }),
                ),
              ),
              v.description('List of message(s).'),
            ),
          ),
          next_page_token: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.\n',
              ),
            ),
          ),
          page_size: v.pipe(
            v.optional(v.pipe(v.number(), v.integer()), 10),
            v.description('The number of records returned with a single API call.'),
          ),
        }),
        v.description('Chat message object.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatUsersUserIdMessages: t.procedure
    .input(
      v.object({
        userId: v.string(),
        at_items: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  at_contact: v.pipe(
                    v.string(),
                    v.description(
                      'This field is required if the value of `at_type` field is set to 1. \n\nEmail address of the contact. \n\n',
                    ),
                  ),
                  at_type: v.pipe(
                    v.union([v.literal(1), v.literal(2)]),
                    v.description(
                      'Type of mention. You can use one of the following values:<br>\n* `1`: Mention a contact. \n\n* `2`: Mention "all" to notify everyone in the channel.',
                    ),
                  ),
                  end_position: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'End position of the mention.\n\nExample message: "@Shrijana How are you?"\nIn this case, the end position of the mention "@Shrijana" is 8. Hence, the value of this field will be 8.',
                    ),
                  ),
                  start_position: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'Start position of the mention("@") in the message string. \n\nFor example if you want to include the mention at the beginning of the message, the value for this field will be 0. \n\nExample message: "@Shrijana How are you?"\n\n',
                    ),
                  ),
                }),
              ),
            ),
            v.description(
              '[Chat mentions](https://support.zoom.us/hc/en-us/articles/360037567431-Using-chat-mentions-and-slash-commands) object. Use this object to include mentions in the message that will be sent to  a channel. ',
            ),
          ),
        ),
        message: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1024)),
          v.description('The message to be sent.'),
        ),
        to_channel: v.optional(
          v.pipe(
            v.string(),
            v.description('The Channel Id of the channel where you would like to send a message.'),
          ),
        ),
        to_contact: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The email address of the contact to whom you would like to send the message.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          id: v.pipe(v.string(), v.description('Message ID: Unique Identifier of the message.')),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChatUsersUserIdMessagesMessageId: t.procedure
    .input(
      v.object({
        userId: v.string(),
        messageId: v.string(),
        message: v.optional(v.pipe(v.string(), v.description('The edited message.'))),
        to_channel: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The Channel ID of the channel where you sent the message.<br>You must provide either `to_contact` or `to_channel` parameter in the API request.\n Channel ID can be retrieved from List User's Channels API. ",
            ),
          ),
        ),
        to_contact: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The email address of the contact to whom the message was sent.<br>\nYou must provide either `to_contact` or `to_channel` parameter in the API request.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChatUsersUserIdMessagesMessageId: t.procedure
    .input(
      v.object({
        userId: v.string(),
        messageId: v.string(),
        to_contact: v.optional(v.string()),
        to_channel: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
