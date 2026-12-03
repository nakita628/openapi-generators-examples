import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const chatRouter = t.router({
  getChatChannelsChannelId: t.procedure
    .input(z.object({ channelId: z.string() }))
    .output(
      z
        .object({
          id: z.string().meta({ description: 'Channel Id.' }).exactOptional(),
          name: z.string().max(128).meta({ description: 'Name of the channel.' }).exactOptional(),
          type: z
            .union([z.literal(1), z.literal(2), z.literal(3)])
            .meta({
              description:
                'Type of the channel. The value can be one of the following:<br>\n`1`: Private channel. In this type of channel, members must be invited to join a channel.<br>\n`2`: Private channel with members that belong to one Zoom account. Members in this channel should be invited and the members should be from the same organization.<br>\n`3`: Public channel. Anyone can search for this channel and join the channel.<br>',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'The channel object represents a Zoom chat [channel](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-). ',
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChatChannelsChannelId: t.procedure
    .input(z.object({ channelId: z.string() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChatChannelsChannelId: t.procedure
    .input(
      z.object({
        channelId: z.string(),
        name: z.string().meta({ description: 'A new name for the channel.' }),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatChannelsChannelIdMembersMe: t.procedure
    .input(z.object({ channelId: z.string() }))
    .output(
      z.object({
        added_at: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The date and time at which a user joined the channel.' })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'Member Id of the user who joined the public channel.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChatChannelsChannelIdMembersMe: t.procedure
    .input(z.object({ channelId: z.string() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChatChannelsChannelIdMembersMemberId: t.procedure
    .input(z.object({ channelId: z.string(), memberId: z.string() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatUsersMeContacts: t.procedure
    .input(
      z.object({
        type: z.string().default('company').exactOptional(),
        page_size: z.int().max(50).default(10).exactOptional(),
        next_page_token: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        contacts: z
          .array(
            z.object({
              email: z.email().meta({ description: "Contact's email address." }).exactOptional(),
              first_name: z.string().meta({ description: "Contact's first name." }).exactOptional(),
              id: z.string().meta({ description: 'Contact Id.' }).exactOptional(),
              last_name: z.string().meta({ description: "Contact's last name." }).exactOptional(),
            }),
          )
          .meta({ description: 'The contacts object.' })
          .exactOptional(),
        next_page_token: z
          .string()
          .meta({
            description:
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          })
          .exactOptional(),
        page_size: z
          .int()
          .max(100)
          .meta({
            description:
              'The number of records returned with a single API call.\nDefault value: 30.',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatUsersMeContactsContactId: t.procedure
    .input(z.object({ contactId: z.string(), query_presence_status: z.boolean().exactOptional() }))
    .output(
      z.object({
        direct_numbers: z
          .array(z.string())
          .meta({ description: 'Direct number(s) assigned to the contact.' })
          .exactOptional(),
        email: z.email().meta({ description: "Contact's email address." }).exactOptional(),
        extension_number: z
          .string()
          .meta({ description: 'Extension number of the contact.' })
          .exactOptional(),
        first_name: z.string().meta({ description: "Contact's first name" }).exactOptional(),
        id: z.string().meta({ description: 'User ID of the contact.' }).exactOptional(),
        last_name: z.string().meta({ description: "Contact's last name" }).exactOptional(),
        phone_number: z
          .string()
          .meta({ description: 'Phone number of the contact.' })
          .exactOptional(),
        presence_status: z
          .enum(['Do_Not_Disturb', 'Away', 'Available', 'Offline'])
          .meta({
            description:
              "Contact's Presence Status in the Zoom Chat Client. The status can be one of the following: <br> `Do_Not_Disturb`<br> `Away`<br> `Available`<br> `Offline`",
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatUsersUserIdChannels: t.procedure
    .input(
      z.object({
        userId: z.string(),
        page_size: z.int().max(50).default(10).exactOptional(),
        next_page_token: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        channels: z
          .array(
            z.object({
              channels_settings: z
                .object({
                  allow_to_add_external_users: z.int().exactOptional(),
                  new_members_can_see_previous_messages_files: z.boolean().exactOptional(),
                  posting_permissions: z.int().exactOptional(),
                })
                .exactOptional(),
              id: z
                .string()
                .meta({ description: 'Channel ID: Unique identifier of the Channel.' })
                .exactOptional(),
              name: z.string().meta({ description: 'Name of the channel.' }).exactOptional(),
              type: z
                .int()
                .meta({
                  description:
                    'Type of the channel. The value can be one of the following:<br>\n`1`: **Private channel.** In this type of channel, members must be invited to join a channel.<br>\n`2`: **Private channel with users that belong to the same Zoom account**. Members in this channel should be invited and the members should be from the same organization.<br>\n`3`: **Public channel.** Anyone can search for this channel and join the channel. External members cannot be invited.<br>\n`4`: **New chat**. This is an instant channel which can be created by adding members to a new chat.<br>\n`5`: **Public channel**, similar to above, except members can invite members of other accounts.',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Chat Channel object(s).' })
          .exactOptional(),
        next_page_token: z
          .string()
          .meta({
            description:
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          })
          .exactOptional(),
        page_size: z
          .int()
          .max(100)
          .meta({
            description:
              'The number of records returned with a single API call.\nDefault value: 30.',
          })
          .exactOptional(),
        total_records: z
          .int()
          .meta({ description: 'The total number of records found.' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatUsersUserIdChannels: t.procedure
    .input(
      z.object({
        userId: z.string(),
        members: z
          .array(z.object({ email: z.email().meta({ description: "Member's email address." }) }))
          .meta({
            description:
              'Member(s) to include in the channel. A max of 5 members can be added to the channel at once with this API.',
          })
          .exactOptional(),
        name: z.string().max(128).meta({ description: 'Name of the channel.' }).exactOptional(),
        type: z
          .union([z.literal(1), z.literal(2), z.literal(3)])
          .meta({
            description:
              'Type of the channel. The value can be one of the following:<br>\n`1`: Private channel. In this type of channel, members must be invited to join a channel.<br>\n`2`: Private channel with members that belong to one Zoom account. Members in this channel should be invited and the members should be from the same organization.<br>\n`3`: Public channel. Anyone can search for this channel and join the channel.<br>\n`4`: New chat. This is an instant channel which can be created by adding members to a new chat. ',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z
          .string()
          .meta({ description: 'Channel ID: Unique Identifier of the Channel.' })
          .exactOptional(),
        jid: z.string().meta({ description: 'Channel JID. ' }).exactOptional(),
        name: z.string().meta({ description: 'Channel name.' }).exactOptional(),
        type: z.int().meta({ description: 'Channel type.' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatUsersUserIdChannelsChannelId: t.procedure
    .input(z.object({ userId: z.string(), channelId: z.string() }))
    .output(
      z
        .object({
          id: z.string().meta({ description: 'Channel Id.' }).exactOptional(),
          name: z.string().max(128).meta({ description: 'Name of the channel.' }).exactOptional(),
          type: z
            .union([z.literal(1), z.literal(2), z.literal(3)])
            .meta({
              description:
                'Type of the channel. The value can be one of the following:<br>\n`1`: Private channel. In this type of channel, members must be invited to join a channel.<br>\n`2`: Private channel with members that belong to one Zoom account. Members in this channel should be invited and the members should be from the same organization.<br>\n`3`: Public channel. Anyone can search for this channel and join the channel.<br>',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'The channel object represents a Zoom chat [channel](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-). ',
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChatUsersUserIdChannelsChannelId: t.procedure
    .input(z.object({ userId: z.string(), channelId: z.string() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChatUsersUserIdChannelsChannelId: t.procedure
    .input(
      z.object({
        userId: z.string(),
        channelId: z.string(),
        name: z.string().meta({ description: 'A new name for the channel.' }),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatUsersUserIdChannelsChannelIdMembers: t.procedure
    .input(
      z.object({
        userId: z.string(),
        channelId: z.string(),
        page_size: z.int().max(100).default(30).exactOptional(),
        next_page_token: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        members: z
          .array(
            z.object({
              email: z
                .email()
                .meta({ description: 'Email address of the member.' })
                .exactOptional(),
              first_name: z.string().meta({ description: "Member's first name." }).exactOptional(),
              id: z
                .string()
                .meta({ description: 'Member ID: Unique Identifier of the member.' })
                .exactOptional(),
              last_name: z.string().meta({ description: "Member's last name." }).exactOptional(),
              role: z
                .enum(['admin', 'owner', 'member'])
                .meta({
                  description:
                    'The role of the member. The value can be one of these: `owner`, `admin`, `member`. ',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Members in a channel.' })
          .exactOptional(),
        next_page_token: z
          .string()
          .meta({
            description:
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          })
          .exactOptional(),
        page_size: z
          .int()
          .max(100)
          .default(30)
          .meta({ description: 'The number of records returned with a single API call. ' })
          .exactOptional(),
        total_records: z
          .int()
          .meta({ description: 'The total number of records returned.' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatUsersUserIdChannelsChannelIdMembers: t.procedure
    .input(
      z.object({
        userId: z.string(),
        channelId: z.string(),
        members: z
          .array(
            z.object({ email: z.email().meta({ description: 'Email adress of the member.' }) }),
          )
          .meta({
            description:
              'Members of a channel. You can invite up to a max number of 5 members with a single API call.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        added_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The date and time at which the member(s) are added to the channe.',
          })
          .exactOptional(),
        ids: z
          .array(z.string())
          .meta({ description: 'Member Ids of the members.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChatUsersUserIdChannelsChannelIdMembersMemberId: t.procedure
    .input(z.object({ userId: z.string(), channelId: z.string(), memberId: z.string() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatUsersUserIdMessages: t.procedure
    .input(
      z.object({
        userId: z.string(),
        to_contact: z.string().exactOptional(),
        to_channel: z.string().exactOptional(),
        date: z.iso.date().exactOptional(),
        page_size: z.int().max(50).default(10).exactOptional(),
        next_page_token: z.string().exactOptional(),
        include_deleted_and_edited_message: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .object({
          date: z.iso
            .date()
            .meta({
              description:
                'The date provided in the query parameter. If a date is not provided, the default value is the **current date**.',
            })
            .exactOptional(),
          messages: z
            .array(
              z.object({
                date_time: z
                  .string()
                  .meta({ description: 'The date-time at which the message was sent.' })
                  .exactOptional(),
                id: z
                  .string()
                  .meta({ description: 'Message ID: Unique Identifier of the message.' })
                  .exactOptional(),
                message: z.string().meta({ description: 'The message content.' }).exactOptional(),
                reply_main_message_id: z
                  .string()
                  .meta({
                    description:
                      'Unique identifier of a reply. This field will only be returned if the message is a reply message.',
                  })
                  .exactOptional(),
                reply_main_message_timestamp: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({
                    description:
                      'Timestamp of when the reply message was sent. This field will only be returned if the message is a reply message.\n\nThe value of this field will be in **long** format(int64). ',
                  })
                  .exactOptional(),
                sender: z
                  .string()
                  .meta({ description: 'The email address of the sender of the message.' })
                  .exactOptional(),
                status: z
                  .enum(['Deleted', 'Edited', 'Normal'])
                  .meta({
                    description:
                      'This field indicates whether a message is an original message(unedited), an edited message or a deleted message.\n\nThis field is only returned if you set the value of `for include_deleted_and_edited_message` query parameter to `true`.',
                  })
                  .exactOptional(),
                timestamp: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'The timestamp of the message in microseconds.' })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'List of message(s).' })
            .exactOptional(),
          next_page_token: z
            .string()
            .meta({
              description:
                'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.\n',
            })
            .exactOptional(),
          page_size: z
            .int()
            .default(10)
            .meta({ description: 'The number of records returned with a single API call.' })
            .exactOptional(),
        })
        .meta({ description: 'Chat message object.' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatUsersUserIdMessages: t.procedure
    .input(
      z.object({
        userId: z.string(),
        at_items: z
          .array(
            z.object({
              at_contact: z
                .string()
                .meta({
                  description:
                    'This field is required if the value of `at_type` field is set to 1. \n\nEmail address of the contact. \n\n',
                })
                .exactOptional(),
              at_type: z
                .union([z.literal(1), z.literal(2)])
                .meta({
                  description:
                    'Type of mention. You can use one of the following values:<br>\n* `1`: Mention a contact. \n\n* `2`: Mention "all" to notify everyone in the channel.',
                })
                .exactOptional(),
              end_position: z
                .int()
                .meta({
                  description:
                    'End position of the mention.\n\nExample message: "@Shrijana How are you?"\nIn this case, the end position of the mention "@Shrijana" is 8. Hence, the value of this field will be 8.',
                })
                .exactOptional(),
              start_position: z
                .int()
                .meta({
                  description:
                    'Start position of the mention("@") in the message string. \n\nFor example if you want to include the mention at the beginning of the message, the value for this field will be 0. \n\nExample message: "@Shrijana How are you?"\n\n',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              '[Chat mentions](https://support.zoom.us/hc/en-us/articles/360037567431-Using-chat-mentions-and-slash-commands) object. Use this object to include mentions in the message that will be sent to  a channel. ',
          })
          .exactOptional(),
        message: z.string().max(1024).meta({ description: 'The message to be sent.' }),
        to_channel: z
          .string()
          .meta({
            description: 'The Channel Id of the channel where you would like to send a message.',
          })
          .exactOptional(),
        to_contact: z
          .string()
          .meta({
            description:
              'The email address of the contact to whom you would like to send the message.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z
          .string()
          .meta({ description: 'Message ID: Unique Identifier of the message.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChatUsersUserIdMessagesMessageId: t.procedure
    .input(
      z.object({
        userId: z.string(),
        messageId: z.string(),
        message: z.string().meta({ description: 'The edited message.' }).exactOptional(),
        to_channel: z
          .string()
          .meta({
            description:
              "The Channel ID of the channel where you sent the message.<br>You must provide either `to_contact` or `to_channel` parameter in the API request.\n Channel ID can be retrieved from List User's Channels API. ",
          })
          .exactOptional(),
        to_contact: z
          .string()
          .meta({
            description:
              'The email address of the contact to whom the message was sent.<br>\nYou must provide either `to_contact` or `to_channel` parameter in the API request.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChatUsersUserIdMessagesMessageId: t.procedure
    .input(
      z.object({
        userId: z.string(),
        messageId: z.string(),
        to_contact: z.string().exactOptional(),
        to_channel: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
