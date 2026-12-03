import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const imRouter = t.router({
  postImChatMessages: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.string(), v.description('Account ID of the authorized account.')),
        content: v.pipe(
          v.object({}),
          v.description(
            'JSON template describing how the message should be displayed for the user. For more information please see our ["Send Message" templates](https://marketplace.zoom.us/docs/guides/chatbots/sending-messages#example-request).',
          ),
        ),
        is_markdown_support: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              '**Optional**<br>\nApplies the markdown parser to your chatbot message if the value of this field is set to `true`.<br> To learn more, refer to the Chatbot message [markdown reference](https://marketplace.zoom.us/docs/guides/chatbots/customizing-messages/message-with-markdown).',
            ),
          ),
        ),
        robot_jid: v.pipe(
          v.string(),
          v.description(
            'Robot JID created when enabling chatbot features on your marketplace app.',
          ),
        ),
        to_jid: v.pipe(
          v.string(),
          v.description('Unique JID of reciever. Can be a group or user.'),
        ),
        user_jid: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '**Optional**<br>\nThe UserJID of the user on whose behalf the message is being sent. Use this field to prevent members of a channel from getting notifications that were set up by a user who has left the channel.',
            ),
          ),
        ),
        visible_to_user: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "**Optional**<br>Allow a Chatbot to send a message to a group channel, but have only one designated person in that group channel see the message by providing the person's UserID in this field.",
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putImChatMessagesMessageId: t.procedure
    .input(
      v.object({
        message_id: v.string(),
        account_id: v.pipe(
          v.string(),
          v.description(
            'The AccountID of the Zoom account to which the message was sent. Retrieve this from the Chatbot request sent to your server as shown in the example [here]( https://marketplace.zoom.us/docs/guides/chatbots/sending-messages).',
          ),
        ),
        content: v.pipe(
          v.object({}),
          v.description(
            'JSON template describing how the edited message should be displayed for the user. For more information please see our ["Send Message" templates](https://marketplace.zoom.us/docs/guides/chatbots/sending-messages#example-request).',
          ),
        ),
        is_markdown_support: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              '**Optional**<br>\nEnable or disable markdown parser to your chatbot message. Applies the markdown parser to your chatbot message if the value of this field is set to `true`.<br> To learn more, refer to the Chatbot message [markdown reference](https://marketplace.zoom.us/docs/guides/chatbots/customizing-messages/message-with-markdown).',
            ),
          ),
        ),
        robot_jid: v.pipe(
          v.string(),
          v.description(
            'Robot JID created when enabling chatbot features on your marketplace app.',
          ),
        ),
        user_jid: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '**Optional**<br>\nThe UserJID of the user on whose behalf the message is being sent. Use this field to prevent members of a channel from getting notifications that were set up by a user who has left the channel.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          message_id: v.pipe(
            v.string(),
            v.description('Unique Identifier of the updated message,'),
          ),
          robot_jid: v.pipe(
            v.string(),
            v.description(
              'The BotJID found in the Chat Subscription Section on the Features page of your App Dashboard.',
            ),
          ),
          sent_time: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The date and time at which the message was sent.'),
          ),
          to_jid: v.pipe(
            v.string(),
            v.description('The JID of the Channel or User to whom the message was sent.'),
          ),
          user_jid: v.pipe(
            v.string(),
            v.description(
              'The UserJID of the user on whose behalf the message is being sent. Used to prevent members of a channel from getting notifications that were set up by a user who has left the channel.',
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteImChatMessagesMessageId: t.procedure
    .input(
      v.object({
        message_id: v.string(),
        account_id: v.pipe(
          v.string(),
          v.description(
            'The AccountID of the Zoom account to which the message was sent. Retrieve this from the Chatbot request sent to your server as shown in the example [here]( https://marketplace.zoom.us/docs/guides/chatbots/sending-messages).',
          ),
        ),
        robot_jid: v.pipe(
          v.string(),
          v.description(
            'The BotJID found in the Chat Subscription Section on the Features page of your App Dashboard.',
          ),
        ),
        user_jid: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The UserJID of the user on whose behalf the message is being sent. Used to prevent members of a channel from getting notifications that were set up by a user who has left the channel.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          message_id: v.pipe(
            v.string(),
            v.description('Unique identifier of the message that was deleted.'),
          ),
          robot_jid: v.pipe(
            v.string(),
            v.description(
              'The BotJID of the Chatbot app. It can be found in the Chat Subscription Section on the Features page of your App Dashboard',
            ),
          ),
          sent_time: v.pipe(
            v.string(),
            v.description('The date and time at which the message was deleted.'),
          ),
          to_jid: v.pipe(
            v.string(),
            v.description('The JID of the Channel or User to whom the message was sent.'),
          ),
          user_jid: v.pipe(
            v.string(),
            v.description(
              ' The UserJID of the user on whose behalf the message was sent. Used to prevent members of a channel from getting notifications that were set up by a user who has left the channel.',
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImChatSessions: t.procedure
    .input(
      v.object({
        from: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        to: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
        next_page_token: v.optional(v.string()),
      }),
    )
    .output(
      v.intersect([
        v.partial(
          v.object({
            from: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              v.description('Start date.'),
            ),
            to: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              v.description('End date.'),
            ),
          }),
        ),
        v.pipe(
          v.object({
            next_page_token: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of the available result list exceeds the page size. The expiration period is 15 minutes.',
                ),
              ),
            ),
            page_size: v.pipe(
              v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
              v.description('The amount of records returns within a single API call. '),
            ),
          }),
          v.description('Pagination object.'),
        ),
        v.partial(
          v.object({
            sessions: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    last_message_sent_time: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('Last message sent time.'),
                    ),
                    name: v.pipe(v.string(), v.description('Meeting topic.')),
                    session_id: v.pipe(v.string(), v.description('IM chat session ID.')),
                    type: v.pipe(
                      v.picklist(['Group', '1:1']),
                      v.description('IM chat session type.'),
                    ),
                  }),
                ),
              ),
              v.description('Array of session objects.'),
            ),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImChatSessionsSessionId: t.procedure
    .input(
      v.object({
        sessionId: v.string(),
        from: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        to: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
        next_page_token: v.optional(v.string()),
      }),
    )
    .output(
      v.intersect([
        v.partial(
          v.object({
            from: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              v.description('Start date.'),
            ),
            session_id: v.pipe(v.string(), v.description('IM chat session ID.')),
            to: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              v.description('End date.'),
            ),
          }),
        ),
        v.pipe(
          v.object({
            next_page_token: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of the available result list exceeds the page size. The expiration period is 15 minutes.',
                ),
              ),
            ),
            page_size: v.pipe(
              v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
              v.description('The amount of records returns within a single API call. '),
            ),
          }),
          v.description('Pagination object.'),
        ),
        v.partial(
          v.object({
            messages: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    action: v.pipe(v.string(), v.description('IM chat message action.')),
                    action_time: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('Action time.'),
                    ),
                    date_time: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('IM chat message sent time.'),
                    ),
                    message: v.pipe(v.string(), v.description('IM chat message content.')),
                    sender: v.pipe(v.string(), v.description('IM chat message sender.')),
                  }),
                ),
              ),
              v.description('Array of session objects.'),
            ),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImGroups: t.procedure
    .output(
      v.pipe(
        v.intersect([
          v.partial(
            v.object({
              total_records: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Total number of records returned.'),
              ),
            }),
          ),
          v.partial(
            v.object({
              groups: v.pipe(
                v.array(
                  v.intersect([
                    v.partial(v.object({ id: v.pipe(v.string(), v.description('IM group ID.')) })),
                    v.pipe(
                      v.intersect([
                        v.pipe(
                          v.partial(
                            v.object({
                              name: v.pipe(v.string(), v.description('Group name.')),
                              total_members: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('Total number of members in this group.'),
                              ),
                            }),
                          ),
                          v.description('Group object.'),
                        ),
                        v.object({
                          search_by_account: v.optional(
                            v.pipe(
                              v.boolean(),
                              v.description('Members can search for others under same account.'),
                            ),
                          ),
                          search_by_domain: v.optional(
                            v.pipe(
                              v.boolean(),
                              v.description(
                                'Members can search for others in the same email domain.',
                              ),
                            ),
                          ),
                          search_by_ma_account: v.optional(
                            v.pipe(
                              v.boolean(),
                              v.description(
                                'Members can search for others under same master account - including all sub accounts.',
                              ),
                            ),
                          ),
                          type: v.pipe(
                            v.optional(v.picklist(['normal', 'shared', 'restricted']), 'normal'),
                            v.description(
                              'IM Group types:<br>`normal` - Only members can see the other members in the group. Other people can search for members in the group.<br>`shared` - Everyone in the account can see the group and members. <br>`restricted` - No one except group members can see the group or search for other group members. ',
                            ),
                          ),
                        }),
                      ]),
                      v.description('IM group object.'),
                    ),
                  ]),
                ),
                v.description('List of group objects.'),
              ),
            }),
          ),
        ]),
        v.description('List of IM Groups.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postImGroups: t.procedure
    .input(
      v.object({
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.description('Group name: must be unique to one account.'),
          ),
        ),
        search_by_account: v.optional(
          v.pipe(v.boolean(), v.description('Members can search for others under same account.')),
        ),
        search_by_domain: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Members can search for others in the same email domain.'),
          ),
        ),
        search_by_ma_account: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Members can search for others under same master account, including all sub accounts.',
            ),
          ),
        ),
        type: v.pipe(
          v.optional(v.picklist(['normal', 'shared', 'restricted']), 'normal'),
          v.description(
            'IM Group types:<br>`normal` - Only members can see automatically see the other members of this group. Other people can search for members within this group. <br>`shared` - Everyone under an account can see the group members automatically.<br>`restricted` - Nobody can see the group or search for members except the members in the group.',
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          id: v.pipe(v.string(), v.description('Group ID.')),
          name: v.pipe(v.string(), v.description('Group name.')),
          search_by_account: v.pipe(
            v.boolean(),
            v.description('Members can search for others under same account.'),
          ),
          search_by_domain: v.pipe(
            v.boolean(),
            v.description('Members can search for others in the same email domain.'),
          ),
          search_by_ma_account: v.pipe(
            v.boolean(),
            v.description(
              'Members can search for others under same master account, including all sub accounts.',
            ),
          ),
          total_members: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Group member count.'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImGroupsGroupId: t.procedure
    .input(v.object({ groupId: v.string() }))
    .output(
      v.intersect([
        v.partial(v.object({ id: v.pipe(v.string(), v.description('Group ID.')) })),
        v.pipe(
          v.intersect([
            v.pipe(
              v.partial(
                v.object({
                  name: v.pipe(v.string(), v.description('Group name.')),
                  total_members: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Total number of members in this group.'),
                  ),
                }),
              ),
              v.description('Group object.'),
            ),
            v.object({
              search_by_account: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('Members can search for others under same account.'),
                ),
              ),
              search_by_domain: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('Members can search for others in the same email domain.'),
                ),
              ),
              search_by_ma_account: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Members can search for others under same master account - including all sub accounts.',
                  ),
                ),
              ),
              type: v.pipe(
                v.optional(v.picklist(['normal', 'shared', 'restricted']), 'normal'),
                v.description(
                  'IM Group types:<br>`normal` - Only members can see the other members in the group. Other people can search for members in the group.<br>`shared` - Everyone in the account can see the group and members. <br>`restricted` - No one except group members can see the group or search for other group members. ',
                ),
              ),
            }),
          ]),
          v.description('IM group object.'),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteImGroupsGroupId: t.procedure.input(v.object({ groupId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchImGroupsGroupId: t.procedure
    .input(
      v.object({
        groupId: v.string(),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.description('Group name: must be unique to one account.'),
          ),
        ),
        search_by_account: v.optional(
          v.pipe(v.boolean(), v.description('Members can search for others under same account.')),
        ),
        search_by_domain: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Members can search for others in the same email domain.'),
          ),
        ),
        search_by_ma_account: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Members can search for others under same master account, including all sub accounts.',
            ),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist(['normal', 'shared', 'restricted']),
            v.description(
              'IM Group types:<br>`normal` - Only group members can automatically see others in their group. Other people can search for members in the group.<br>`shared` - Everyone under the account can see the group and members automatically.<br>`restricted` - Nobody can see the group or search for members except for the members in the group.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImGroupsGroupIdMembers: t.procedure
    .input(
      v.object({
        groupId: v.string(),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
        page_number: v.optional(v.pipe(v.number(), v.integer()), 1),
        next_page_token: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.intersect([
          v.pipe(
            v.object({
              next_page_token: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                  ),
                ),
              ),
              page_count: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The number of pages returned for the request made.'),
                ),
              ),
              page_number: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 1),
                v.description(
                  '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
                ),
              ),
              page_size: v.pipe(
                v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
                v.description('The number of records returned with a single API call.'),
              ),
              total_records: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The total number of all the records available across pages.'),
                ),
              ),
            }),
            v.description('Pagination Object.'),
          ),
          v.partial(
            v.object({
              members: v.pipe(
                v.array(
                  v.pipe(
                    v.partial(
                      v.object({
                        email: v.pipe(v.string(), v.description('User email.')),
                        first_name: v.pipe(v.string(), v.description('User first name.')),
                        id: v.pipe(v.string(), v.description('User ID.')),
                        last_name: v.pipe(v.string(), v.description('User last name.')),
                        type: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            'User type.<br>\n`1` - Basic<br> `2` - Licensed<br> \n`3` - On-prem',
                          ),
                        ),
                      }),
                    ),
                    v.description('Group member object.'),
                  ),
                ),
                v.description('List of Group member objects.'),
              ),
            }),
          ),
        ]),
        v.description('List of Group Members.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postImGroupsGroupIdMembers: t.procedure
    .input(
      v.object({
        groupId: v.string(),
        members: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  email: v.pipe(
                    v.string(),
                    v.description(
                      'User email. If the user ID is given then ignore the user email. ',
                    ),
                  ),
                  id: v.pipe(v.string(), v.description('User ID.')),
                }),
              ),
            ),
            v.description('List of IM group members.'),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          added_at: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          ids: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteImGroupsGroupIdMembersMemberId: t.procedure
    .input(v.object({ groupId: v.string(), memberId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postImUsersMeChatMessages: t.procedure
    .input(
      v.partial(
        v.object({
          chat_user: v.string(),
          message: v.pipe(v.string(), v.description('IM message content.')),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('IM message UUID.'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImUsersUserIdChatMessages: t.procedure
    .input(
      v.object({
        userId: v.string(),
        chat_user: v.optional(v.string()),
        channel: v.optional(v.string()),
        date: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 30),
        next_page_token: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          date: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Query date time, format as yyyy-mm-dd.'),
          ),
          messages: v.pipe(
            v.array(
              v.partial(
                v.object({
                  date_time: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('IM message send time.'),
                  ),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('IM message UUID.'),
                  ),
                  message: v.pipe(v.string(), v.description('IM message content.')),
                  sender: v.pipe(v.string(), v.description('IM message sender.')),
                  timstamp: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('IM message send timestamp.'),
                  ),
                }),
              ),
            ),
            v.description('Array of im messages.'),
          ),
          next_page_token: v.pipe(
            v.string(),
            v.description(
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
            ),
          ),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of records returned within a single API call.'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
