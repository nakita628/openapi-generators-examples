import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'

const t = initTRPC.create()

export const chatRouter = t.router({
  getChatChannelsChannelId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ channelId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String.annotate({ description: 'Channel Id.' })),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'Name of the channel.' }),
          ),
          type: Schema.optionalKey(
            Schema.Literals([1, 2, 3]).annotate({
              description:
                'Type of the channel. The value can be one of the following:<br>\n`1`: Private channel. In this type of channel, members must be invited to join a channel.<br>\n`2`: Private channel with members that belong to one Zoom account. Members in this channel should be invited and the members should be from the same organization.<br>\n`3`: Public channel. Anyone can search for this channel and join the channel.<br>',
            }),
          ),
        }).annotate({
          description:
            'The channel object represents a Zoom chat [channel](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-). ',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChatChannelsChannelId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ channelId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChatChannelsChannelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelId: Schema.String,
          name: Schema.String.annotate({ description: 'A new name for the channel.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatChannelsChannelIdMembersMe: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ channelId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          added_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'The date and time at which a user joined the channel.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Member Id of the user who joined the public channel.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChatChannelsChannelIdMembersMe: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ channelId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChatChannelsChannelIdMembersMemberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ channelId: Schema.String, memberId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatUsersMeContacts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('company'))),
          page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          next_page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contacts: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                email: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                  ).annotate({ description: "Contact's email address." }),
                ),
                first_name: Schema.optionalKey(
                  Schema.String.annotate({ description: "Contact's first name." }),
                ),
                id: Schema.optionalKey(Schema.String.annotate({ description: 'Contact Id.' })),
                last_name: Schema.optionalKey(
                  Schema.String.annotate({ description: "Contact's last name." }),
                ),
              }),
            ).annotate({ description: 'The contacts object.' }),
          ),
          next_page_token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
            }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(100)).annotate({
              description:
                'The number of records returned with a single API call.\nDefault value: 30.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatUsersMeContactsContactId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contactId: Schema.String,
          query_presence_status: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          direct_numbers: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Direct number(s) assigned to the contact.',
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({ description: "Contact's email address." }),
          ),
          extension_number: Schema.optionalKey(
            Schema.String.annotate({ description: 'Extension number of the contact.' }),
          ),
          first_name: Schema.optionalKey(
            Schema.String.annotate({ description: "Contact's first name" }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'User ID of the contact.' }),
          ),
          last_name: Schema.optionalKey(
            Schema.String.annotate({ description: "Contact's last name" }),
          ),
          phone_number: Schema.optionalKey(
            Schema.String.annotate({ description: 'Phone number of the contact.' }),
          ),
          presence_status: Schema.optionalKey(
            Schema.Literals(['Do_Not_Disturb', 'Away', 'Available', 'Offline']).annotate({
              description:
                "Contact's Presence Status in the Zoom Chat Client. The status can be one of the following: <br> `Do_Not_Disturb`<br> `Away`<br> `Available`<br> `Offline`",
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatUsersUserIdChannels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          next_page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channels: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                channels_settings: Schema.optionalKey(
                  Schema.Struct({
                    allow_to_add_external_users: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()),
                    ),
                    new_members_can_see_previous_messages_files: Schema.optionalKey(Schema.Boolean),
                    posting_permissions: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  }),
                ),
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Channel ID: Unique identifier of the Channel.',
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Name of the channel.' }),
                ),
                type: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'Type of the channel. The value can be one of the following:<br>\n`1`: **Private channel.** In this type of channel, members must be invited to join a channel.<br>\n`2`: **Private channel with users that belong to the same Zoom account**. Members in this channel should be invited and the members should be from the same organization.<br>\n`3`: **Public channel.** Anyone can search for this channel and join the channel. External members cannot be invited.<br>\n`4`: **New chat**. This is an instant channel which can be created by adding members to a new chat.<br>\n`5`: **Public channel**, similar to above, except members can invite members of other accounts.',
                  }),
                ),
              }),
            ).annotate({ description: 'Chat Channel object(s).' }),
          ),
          next_page_token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
            }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(100)).annotate({
              description:
                'The number of records returned with a single API call.\nDefault value: 30.',
            }),
          ),
          total_records: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The total number of records found.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatUsersUserIdChannels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          members: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                email: Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                ).annotate({ description: "Member's email address." }),
              }),
            ).annotate({
              description:
                'Member(s) to include in the channel. A max of 5 members can be added to the channel at once with this API.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'Name of the channel.' }),
          ),
          type: Schema.optionalKey(
            Schema.Literals([1, 2, 3]).annotate({
              description:
                'Type of the channel. The value can be one of the following:<br>\n`1`: Private channel. In this type of channel, members must be invited to join a channel.<br>\n`2`: Private channel with members that belong to one Zoom account. Members in this channel should be invited and the members should be from the same organization.<br>\n`3`: Public channel. Anyone can search for this channel and join the channel.<br>\n`4`: New chat. This is an instant channel which can be created by adding members to a new chat. ',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Channel ID: Unique Identifier of the Channel.',
            }),
          ),
          jid: Schema.optionalKey(Schema.String.annotate({ description: 'Channel JID. ' })),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Channel name.' })),
          type: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Channel type.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatUsersUserIdChannelsChannelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, channelId: Schema.String })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String.annotate({ description: 'Channel Id.' })),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'Name of the channel.' }),
          ),
          type: Schema.optionalKey(
            Schema.Literals([1, 2, 3]).annotate({
              description:
                'Type of the channel. The value can be one of the following:<br>\n`1`: Private channel. In this type of channel, members must be invited to join a channel.<br>\n`2`: Private channel with members that belong to one Zoom account. Members in this channel should be invited and the members should be from the same organization.<br>\n`3`: Public channel. Anyone can search for this channel and join the channel.<br>',
            }),
          ),
        }).annotate({
          description:
            'The channel object represents a Zoom chat [channel](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-). ',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChatUsersUserIdChannelsChannelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, channelId: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChatUsersUserIdChannelsChannelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          channelId: Schema.String,
          name: Schema.String.annotate({ description: 'A new name for the channel.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatUsersUserIdChannelsChannelIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          channelId: Schema.String,
          page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(100)).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
          next_page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          members: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                email: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                  ).annotate({ description: 'Email address of the member.' }),
                ),
                first_name: Schema.optionalKey(
                  Schema.String.annotate({ description: "Member's first name." }),
                ),
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Member ID: Unique Identifier of the member.',
                  }),
                ),
                last_name: Schema.optionalKey(
                  Schema.String.annotate({ description: "Member's last name." }),
                ),
                role: Schema.optionalKey(
                  Schema.Literals(['admin', 'owner', 'member']).annotate({
                    description:
                      'The role of the member. The value can be one of these: `owner`, `admin`, `member`. ',
                  }),
                ),
              }),
            ).annotate({ description: 'Members in a channel.' }),
          ),
          next_page_token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
            }),
          ),
          page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
            .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
            .annotate({ description: 'The number of records returned with a single API call. ' }),
          total_records: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The total number of records returned.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatUsersUserIdChannelsChannelIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          channelId: Schema.String,
          members: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                email: Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                ).annotate({ description: 'Email adress of the member.' }),
              }),
            ).annotate({
              description:
                'Members of a channel. You can invite up to a max number of 5 members with a single API call.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          added_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The date and time at which the member(s) are added to the channe.',
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'Member Ids of the members.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChatUsersUserIdChannelsChannelIdMembersMemberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String, channelId: Schema.String, memberId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatUsersUserIdMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          to_contact: Schema.optionalKey(Schema.String),
          to_channel: Schema.optionalKey(Schema.String),
          date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          next_page_token: Schema.optionalKey(Schema.String),
          include_deleted_and_edited_message: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description:
                'The date provided in the query parameter. If a date is not provided, the default value is the **current date**.',
            }),
          ),
          messages: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                date_time: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The date-time at which the message was sent.',
                  }),
                ),
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Message ID: Unique Identifier of the message.',
                  }),
                ),
                message: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The message content.' }),
                ),
                reply_main_message_id: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Unique identifier of a reply. This field will only be returned if the message is a reply message.',
                  }),
                ),
                reply_main_message_timestamp: Schema.optionalKey(
                  Schema.Union([
                    Schema.BigInt,
                    Schema.Number.check(Schema.isInt()),
                    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                  ])
                    .pipe(
                      Schema.decodeTo(
                        Schema.BigInt,
                        SchemaTransformation.transform({
                          decode: (input) => BigInt(input),
                          encode: (output) => output,
                        }),
                      ),
                    )
                    .check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                    )
                    .annotate({
                      description:
                        'Timestamp of when the reply message was sent. This field will only be returned if the message is a reply message.\n\nThe value of this field will be in **long** format(int64). ',
                    }),
                ),
                sender: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The email address of the sender of the message.',
                  }),
                ),
                status: Schema.optionalKey(
                  Schema.Literals(['Deleted', 'Edited', 'Normal']).annotate({
                    description:
                      'This field indicates whether a message is an original message(unedited), an edited message or a deleted message.\n\nThis field is only returned if you set the value of `for include_deleted_and_edited_message` query parameter to `true`.',
                  }),
                ),
                timestamp: Schema.optionalKey(
                  Schema.Union([
                    Schema.BigInt,
                    Schema.Number.check(Schema.isInt()),
                    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                  ])
                    .pipe(
                      Schema.decodeTo(
                        Schema.BigInt,
                        SchemaTransformation.transform({
                          decode: (input) => BigInt(input),
                          encode: (output) => output,
                        }),
                      ),
                    )
                    .check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                    )
                    .annotate({ description: 'The timestamp of the message in microseconds.' }),
                ),
              }),
            ).annotate({ description: 'List of message(s).' }),
          ),
          next_page_token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.\n',
            }),
          ),
          page_size: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ description: 'The number of records returned with a single API call.' }),
        }).annotate({ description: 'Chat message object.' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatUsersUserIdMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          at_items: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                at_contact: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'This field is required if the value of `at_type` field is set to 1. \n\nEmail address of the contact. \n\n',
                  }),
                ),
                at_type: Schema.optionalKey(
                  Schema.Literals([1, 2]).annotate({
                    description:
                      'Type of mention. You can use one of the following values:<br>\n* `1`: Mention a contact. \n\n* `2`: Mention "all" to notify everyone in the channel.',
                  }),
                ),
                end_position: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'End position of the mention.\n\nExample message: "@Shrijana How are you?"\nIn this case, the end position of the mention "@Shrijana" is 8. Hence, the value of this field will be 8.',
                  }),
                ),
                start_position: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'Start position of the mention("@") in the message string. \n\nFor example if you want to include the mention at the beginning of the message, the value for this field will be 0. \n\nExample message: "@Shrijana How are you?"\n\n',
                  }),
                ),
              }),
            ).annotate({
              description:
                '[Chat mentions](https://support.zoom.us/hc/en-us/articles/360037567431-Using-chat-mentions-and-slash-commands) object. Use this object to include mentions in the message that will be sent to  a channel. ',
            }),
          ),
          message: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ).annotate({ description: 'The message to be sent.' }),
          to_channel: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The Channel Id of the channel where you would like to send a message.',
            }),
          ),
          to_contact: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The email address of the contact to whom you would like to send the message.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Message ID: Unique Identifier of the message.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChatUsersUserIdMessagesMessageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          messageId: Schema.String,
          message: Schema.optionalKey(
            Schema.String.annotate({ description: 'The edited message.' }),
          ),
          to_channel: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The Channel ID of the channel where you sent the message.<br>You must provide either `to_contact` or `to_channel` parameter in the API request.\n Channel ID can be retrieved from List User's Channels API. ",
            }),
          ),
          to_contact: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The email address of the contact to whom the message was sent.<br>\nYou must provide either `to_contact` or `to_channel` parameter in the API request.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChatUsersUserIdMessagesMessageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          messageId: Schema.String,
          to_contact: Schema.optionalKey(Schema.String),
          to_channel: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
