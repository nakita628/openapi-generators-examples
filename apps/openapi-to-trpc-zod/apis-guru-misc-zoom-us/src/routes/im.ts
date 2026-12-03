import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const imRouter = t.router({
  postImChatMessages: t.procedure
    .input(
      z.object({
        account_id: z.string().meta({ description: 'Account ID of the authorized account.' }),
        content: z
          .object({})
          .meta({
            description:
              'JSON template describing how the message should be displayed for the user. For more information please see our ["Send Message" templates](https://marketplace.zoom.us/docs/guides/chatbots/sending-messages#example-request).',
          }),
        is_markdown_support: z
          .boolean()
          .meta({
            description:
              '**Optional**<br>\nApplies the markdown parser to your chatbot message if the value of this field is set to `true`.<br> To learn more, refer to the Chatbot message [markdown reference](https://marketplace.zoom.us/docs/guides/chatbots/customizing-messages/message-with-markdown).',
          })
          .exactOptional(),
        robot_jid: z
          .string()
          .meta({
            description:
              'Robot JID created when enabling chatbot features on your marketplace app.',
          }),
        to_jid: z.string().meta({ description: 'Unique JID of reciever. Can be a group or user.' }),
        user_jid: z
          .string()
          .meta({
            description:
              '**Optional**<br>\nThe UserJID of the user on whose behalf the message is being sent. Use this field to prevent members of a channel from getting notifications that were set up by a user who has left the channel.',
          })
          .exactOptional(),
        visible_to_user: z
          .string()
          .meta({
            description:
              "**Optional**<br>Allow a Chatbot to send a message to a group channel, but have only one designated person in that group channel see the message by providing the person's UserID in this field.",
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putImChatMessagesMessageId: t.procedure
    .input(
      z.object({
        message_id: z.string(),
        account_id: z
          .string()
          .meta({
            description:
              'The AccountID of the Zoom account to which the message was sent. Retrieve this from the Chatbot request sent to your server as shown in the example [here]( https://marketplace.zoom.us/docs/guides/chatbots/sending-messages).',
          }),
        content: z
          .object({})
          .meta({
            description:
              'JSON template describing how the edited message should be displayed for the user. For more information please see our ["Send Message" templates](https://marketplace.zoom.us/docs/guides/chatbots/sending-messages#example-request).',
          }),
        is_markdown_support: z
          .boolean()
          .meta({
            description:
              '**Optional**<br>\nEnable or disable markdown parser to your chatbot message. Applies the markdown parser to your chatbot message if the value of this field is set to `true`.<br> To learn more, refer to the Chatbot message [markdown reference](https://marketplace.zoom.us/docs/guides/chatbots/customizing-messages/message-with-markdown).',
          })
          .exactOptional(),
        robot_jid: z
          .string()
          .meta({
            description:
              'Robot JID created when enabling chatbot features on your marketplace app.',
          }),
        user_jid: z
          .string()
          .meta({
            description:
              '**Optional**<br>\nThe UserJID of the user on whose behalf the message is being sent. Use this field to prevent members of a channel from getting notifications that were set up by a user who has left the channel.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        message_id: z
          .string()
          .meta({ description: 'Unique Identifier of the updated message,' })
          .exactOptional(),
        robot_jid: z
          .string()
          .meta({
            description:
              'The BotJID found in the Chat Subscription Section on the Features page of your App Dashboard.',
          })
          .exactOptional(),
        sent_time: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The date and time at which the message was sent.' })
          .exactOptional(),
        to_jid: z
          .string()
          .meta({ description: 'The JID of the Channel or User to whom the message was sent.' })
          .exactOptional(),
        user_jid: z
          .string()
          .meta({
            description:
              'The UserJID of the user on whose behalf the message is being sent. Used to prevent members of a channel from getting notifications that were set up by a user who has left the channel.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteImChatMessagesMessageId: t.procedure
    .input(
      z.object({
        message_id: z.string(),
        account_id: z
          .string()
          .meta({
            description:
              'The AccountID of the Zoom account to which the message was sent. Retrieve this from the Chatbot request sent to your server as shown in the example [here]( https://marketplace.zoom.us/docs/guides/chatbots/sending-messages).',
          }),
        robot_jid: z
          .string()
          .meta({
            description:
              'The BotJID found in the Chat Subscription Section on the Features page of your App Dashboard.',
          }),
        user_jid: z
          .string()
          .meta({
            description:
              'The UserJID of the user on whose behalf the message is being sent. Used to prevent members of a channel from getting notifications that were set up by a user who has left the channel.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        message_id: z
          .string()
          .meta({ description: 'Unique identifier of the message that was deleted.' })
          .exactOptional(),
        robot_jid: z
          .string()
          .meta({
            description:
              'The BotJID of the Chatbot app. It can be found in the Chat Subscription Section on the Features page of your App Dashboard',
          })
          .exactOptional(),
        sent_time: z
          .string()
          .meta({ description: 'The date and time at which the message was deleted.' })
          .exactOptional(),
        to_jid: z
          .string()
          .meta({ description: 'The JID of the Channel or User to whom the message was sent.' })
          .exactOptional(),
        user_jid: z
          .string()
          .meta({
            description:
              ' The UserJID of the user on whose behalf the message was sent. Used to prevent members of a channel from getting notifications that were set up by a user who has left the channel.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImChatSessions: t.procedure
    .input(
      z.object({
        from: z.iso.date(),
        to: z.iso.date(),
        page_size: z.int().max(300).default(30).exactOptional(),
        next_page_token: z.string().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z.intersection(
          z.object({
            from: z.iso.date().meta({ description: 'Start date.' }).exactOptional(),
            to: z.iso.date().meta({ description: 'End date.' }).exactOptional(),
          }),
          z
            .object({
              next_page_token: z
                .string()
                .meta({
                  description:
                    'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of the available result list exceeds the page size. The expiration period is 15 minutes.',
                })
                .exactOptional(),
              page_size: z
                .int()
                .max(300)
                .default(30)
                .meta({ description: 'The amount of records returns within a single API call. ' })
                .exactOptional(),
            })
            .meta({ description: 'Pagination object.' }),
        ),
        z.object({
          sessions: z
            .array(
              z.object({
                last_message_sent_time: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Last message sent time.' })
                  .exactOptional(),
                name: z.string().meta({ description: 'Meeting topic.' }).exactOptional(),
                session_id: z.string().meta({ description: 'IM chat session ID.' }).exactOptional(),
                type: z
                  .enum(['Group', '1:1'])
                  .meta({ description: 'IM chat session type.' })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Array of session objects.' })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImChatSessionsSessionId: t.procedure
    .input(
      z.object({
        sessionId: z.string(),
        from: z.iso.date(),
        to: z.iso.date(),
        page_size: z.int().max(300).default(30).exactOptional(),
        next_page_token: z.string().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z.intersection(
          z.object({
            from: z.iso.date().meta({ description: 'Start date.' }).exactOptional(),
            session_id: z.string().meta({ description: 'IM chat session ID.' }).exactOptional(),
            to: z.iso.date().meta({ description: 'End date.' }).exactOptional(),
          }),
          z
            .object({
              next_page_token: z
                .string()
                .meta({
                  description:
                    'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of the available result list exceeds the page size. The expiration period is 15 minutes.',
                })
                .exactOptional(),
              page_size: z
                .int()
                .max(300)
                .default(30)
                .meta({ description: 'The amount of records returns within a single API call. ' })
                .exactOptional(),
            })
            .meta({ description: 'Pagination object.' }),
        ),
        z.object({
          messages: z
            .array(
              z.object({
                action: z.string().meta({ description: 'IM chat message action.' }).exactOptional(),
                action_time: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Action time.' })
                  .exactOptional(),
                date_time: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'IM chat message sent time.' })
                  .exactOptional(),
                message: z
                  .string()
                  .meta({ description: 'IM chat message content.' })
                  .exactOptional(),
                sender: z.string().meta({ description: 'IM chat message sender.' }).exactOptional(),
              }),
            )
            .meta({ description: 'Array of session objects.' })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImGroups: t.procedure
    .output(
      z
        .intersection(
          z.object({
            total_records: z
              .int()
              .meta({ description: 'Total number of records returned.' })
              .exactOptional(),
          }),
          z.object({
            groups: z
              .array(
                z.intersection(
                  z.object({
                    id: z.string().meta({ description: 'IM group ID.' }).exactOptional(),
                  }),
                  z
                    .intersection(
                      z
                        .object({
                          name: z.string().meta({ description: 'Group name.' }).exactOptional(),
                          total_members: z
                            .int()
                            .meta({ description: 'Total number of members in this group.' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Group object.' }),
                      z.object({
                        search_by_account: z
                          .boolean()
                          .meta({
                            description: 'Members can search for others under same account.',
                          })
                          .exactOptional(),
                        search_by_domain: z
                          .boolean()
                          .meta({
                            description: 'Members can search for others in the same email domain.',
                          })
                          .exactOptional(),
                        search_by_ma_account: z
                          .boolean()
                          .meta({
                            description:
                              'Members can search for others under same master account - including all sub accounts.',
                          })
                          .exactOptional(),
                        type: z
                          .enum(['normal', 'shared', 'restricted'])
                          .default('normal')
                          .meta({
                            description:
                              'IM Group types:<br>`normal` - Only members can see the other members in the group. Other people can search for members in the group.<br>`shared` - Everyone in the account can see the group and members. <br>`restricted` - No one except group members can see the group or search for other group members. ',
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'IM group object.' }),
                ),
              )
              .meta({ description: 'List of group objects.' })
              .exactOptional(),
          }),
        )
        .meta({ description: 'List of IM Groups.' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postImGroups: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .max(128)
          .meta({ description: 'Group name: must be unique to one account.' })
          .exactOptional(),
        search_by_account: z
          .boolean()
          .meta({ description: 'Members can search for others under same account.' })
          .exactOptional(),
        search_by_domain: z
          .boolean()
          .meta({ description: 'Members can search for others in the same email domain.' })
          .exactOptional(),
        search_by_ma_account: z
          .boolean()
          .meta({
            description:
              'Members can search for others under same master account, including all sub accounts.',
          })
          .exactOptional(),
        type: z
          .enum(['normal', 'shared', 'restricted'])
          .default('normal')
          .meta({
            description:
              'IM Group types:<br>`normal` - Only members can see automatically see the other members of this group. Other people can search for members within this group. <br>`shared` - Everyone under an account can see the group members automatically.<br>`restricted` - Nobody can see the group or search for members except the members in the group.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z.string().meta({ description: 'Group ID.' }).exactOptional(),
        name: z.string().meta({ description: 'Group name.' }).exactOptional(),
        search_by_account: z
          .boolean()
          .meta({ description: 'Members can search for others under same account.' })
          .exactOptional(),
        search_by_domain: z
          .boolean()
          .meta({ description: 'Members can search for others in the same email domain.' })
          .exactOptional(),
        search_by_ma_account: z
          .boolean()
          .meta({
            description:
              'Members can search for others under same master account, including all sub accounts.',
          })
          .exactOptional(),
        total_members: z.int().meta({ description: 'Group member count.' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImGroupsGroupId: t.procedure
    .input(z.object({ groupId: z.string() }))
    .output(
      z.intersection(
        z.object({ id: z.string().meta({ description: 'Group ID.' }).exactOptional() }),
        z
          .intersection(
            z
              .object({
                name: z.string().meta({ description: 'Group name.' }).exactOptional(),
                total_members: z
                  .int()
                  .meta({ description: 'Total number of members in this group.' })
                  .exactOptional(),
              })
              .meta({ description: 'Group object.' }),
            z.object({
              search_by_account: z
                .boolean()
                .meta({ description: 'Members can search for others under same account.' })
                .exactOptional(),
              search_by_domain: z
                .boolean()
                .meta({ description: 'Members can search for others in the same email domain.' })
                .exactOptional(),
              search_by_ma_account: z
                .boolean()
                .meta({
                  description:
                    'Members can search for others under same master account - including all sub accounts.',
                })
                .exactOptional(),
              type: z
                .enum(['normal', 'shared', 'restricted'])
                .default('normal')
                .meta({
                  description:
                    'IM Group types:<br>`normal` - Only members can see the other members in the group. Other people can search for members in the group.<br>`shared` - Everyone in the account can see the group and members. <br>`restricted` - No one except group members can see the group or search for other group members. ',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'IM group object.' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteImGroupsGroupId: t.procedure.input(z.object({ groupId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchImGroupsGroupId: t.procedure
    .input(
      z.object({
        groupId: z.string(),
        name: z
          .string()
          .max(128)
          .meta({ description: 'Group name: must be unique to one account.' })
          .exactOptional(),
        search_by_account: z
          .boolean()
          .meta({ description: 'Members can search for others under same account.' })
          .exactOptional(),
        search_by_domain: z
          .boolean()
          .meta({ description: 'Members can search for others in the same email domain.' })
          .exactOptional(),
        search_by_ma_account: z
          .boolean()
          .meta({
            description:
              'Members can search for others under same master account, including all sub accounts.',
          })
          .exactOptional(),
        type: z
          .enum(['normal', 'shared', 'restricted'])
          .meta({
            description:
              'IM Group types:<br>`normal` - Only group members can automatically see others in their group. Other people can search for members in the group.<br>`shared` - Everyone under the account can see the group and members automatically.<br>`restricted` - Nobody can see the group or search for members except for the members in the group.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImGroupsGroupIdMembers: t.procedure
    .input(
      z.object({
        groupId: z.string(),
        page_size: z.int().max(300).default(30).exactOptional(),
        page_number: z.int().default(1).exactOptional(),
        next_page_token: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .intersection(
          z
            .object({
              next_page_token: z
                .string()
                .meta({
                  description:
                    'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                })
                .exactOptional(),
              page_count: z
                .int()
                .meta({ description: 'The number of pages returned for the request made.' })
                .exactOptional(),
              page_number: z
                .int()
                .default(1)
                .meta({
                  description:
                    '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
                })
                .exactOptional(),
              page_size: z
                .int()
                .max(300)
                .default(30)
                .meta({ description: 'The number of records returned with a single API call.' })
                .exactOptional(),
              total_records: z
                .int()
                .meta({
                  description: 'The total number of all the records available across pages.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Pagination Object.' }),
          z.object({
            members: z
              .array(
                z
                  .object({
                    email: z.string().meta({ description: 'User email.' }).exactOptional(),
                    first_name: z
                      .string()
                      .meta({ description: 'User first name.' })
                      .exactOptional(),
                    id: z.string().meta({ description: 'User ID.' }).exactOptional(),
                    last_name: z.string().meta({ description: 'User last name.' }).exactOptional(),
                    type: z
                      .int()
                      .meta({
                        description:
                          'User type.<br>\n`1` - Basic<br> `2` - Licensed<br> \n`3` - On-prem',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'Group member object.' }),
              )
              .meta({ description: 'List of Group member objects.' })
              .exactOptional(),
          }),
        )
        .meta({ description: 'List of Group Members.' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postImGroupsGroupIdMembers: t.procedure
    .input(
      z.object({
        groupId: z.string(),
        members: z
          .array(
            z.object({
              email: z
                .string()
                .meta({
                  description: 'User email. If the user ID is given then ignore the user email. ',
                })
                .exactOptional(),
              id: z.string().meta({ description: 'User ID.' }).exactOptional(),
            }),
          )
          .meta({ description: 'List of IM group members.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        added_at: z.iso.datetime({ offset: true }).exactOptional(),
        ids: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteImGroupsGroupIdMembersMemberId: t.procedure
    .input(z.object({ groupId: z.string(), memberId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postImUsersMeChatMessages: t.procedure
    .input(
      z.object({
        chat_user: z.string().exactOptional(),
        message: z.string().meta({ description: 'IM message content.' }).exactOptional(),
      }),
    )
    .output(z.object({ id: z.uuid().meta({ description: 'IM message UUID.' }).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImUsersUserIdChatMessages: t.procedure
    .input(
      z.object({
        userId: z.string(),
        chat_user: z.string().exactOptional(),
        channel: z.string().exactOptional(),
        date: z.string().exactOptional(),
        page_size: z.int().min(1).max(100).default(30).exactOptional(),
        next_page_token: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        date: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Query date time, format as yyyy-mm-dd.' })
          .exactOptional(),
        messages: z
          .array(
            z.object({
              date_time: z.iso
                .datetime({ offset: true })
                .meta({ description: 'IM message send time.' })
                .exactOptional(),
              id: z.uuid().meta({ description: 'IM message UUID.' }).exactOptional(),
              message: z.string().meta({ description: 'IM message content.' }).exactOptional(),
              sender: z.string().meta({ description: 'IM message sender.' }).exactOptional(),
              timstamp: z.int().meta({ description: 'IM message send timestamp.' }).exactOptional(),
            }),
          )
          .meta({ description: 'Array of im messages.' })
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
          .meta({ description: 'The number of records returned within a single API call.' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
