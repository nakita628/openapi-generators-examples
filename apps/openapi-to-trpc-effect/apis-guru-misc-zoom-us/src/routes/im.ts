import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const imRouter = t.router({
  postImChatMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.annotate({
            description: 'Account ID of the authorized account.',
          }),
          content: Schema.Struct({}).annotate({
            description:
              'JSON template describing how the message should be displayed for the user. For more information please see our ["Send Message" templates](https://marketplace.zoom.us/docs/guides/chatbots/sending-messages#example-request).',
          }),
          is_markdown_support: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '**Optional**<br>\nApplies the markdown parser to your chatbot message if the value of this field is set to `true`.<br> To learn more, refer to the Chatbot message [markdown reference](https://marketplace.zoom.us/docs/guides/chatbots/customizing-messages/message-with-markdown).',
            }),
          ),
          robot_jid: Schema.String.annotate({
            description:
              'Robot JID created when enabling chatbot features on your marketplace app.',
          }),
          to_jid: Schema.String.annotate({
            description: 'Unique JID of reciever. Can be a group or user.',
          }),
          user_jid: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '**Optional**<br>\nThe UserJID of the user on whose behalf the message is being sent. Use this field to prevent members of a channel from getting notifications that were set up by a user who has left the channel.',
            }),
          ),
          visible_to_user: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "**Optional**<br>Allow a Chatbot to send a message to a group channel, but have only one designated person in that group channel see the message by providing the person's UserID in this field.",
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putImChatMessagesMessageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message_id: Schema.String,
          account_id: Schema.String.annotate({
            description:
              'The AccountID of the Zoom account to which the message was sent. Retrieve this from the Chatbot request sent to your server as shown in the example [here]( https://marketplace.zoom.us/docs/guides/chatbots/sending-messages).',
          }),
          content: Schema.Struct({}).annotate({
            description:
              'JSON template describing how the edited message should be displayed for the user. For more information please see our ["Send Message" templates](https://marketplace.zoom.us/docs/guides/chatbots/sending-messages#example-request).',
          }),
          is_markdown_support: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '**Optional**<br>\nEnable or disable markdown parser to your chatbot message. Applies the markdown parser to your chatbot message if the value of this field is set to `true`.<br> To learn more, refer to the Chatbot message [markdown reference](https://marketplace.zoom.us/docs/guides/chatbots/customizing-messages/message-with-markdown).',
            }),
          ),
          robot_jid: Schema.String.annotate({
            description:
              'Robot JID created when enabling chatbot features on your marketplace app.',
          }),
          user_jid: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '**Optional**<br>\nThe UserJID of the user on whose behalf the message is being sent. Use this field to prevent members of a channel from getting notifications that were set up by a user who has left the channel.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Unique Identifier of the updated message,' }),
          ),
          robot_jid: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The BotJID found in the Chat Subscription Section on the Features page of your App Dashboard.',
            }),
          ),
          sent_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'The date and time at which the message was sent.' }),
          ),
          to_jid: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The JID of the Channel or User to whom the message was sent.',
            }),
          ),
          user_jid: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The UserJID of the user on whose behalf the message is being sent. Used to prevent members of a channel from getting notifications that were set up by a user who has left the channel.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteImChatMessagesMessageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message_id: Schema.String,
          account_id: Schema.String.annotate({
            description:
              'The AccountID of the Zoom account to which the message was sent. Retrieve this from the Chatbot request sent to your server as shown in the example [here]( https://marketplace.zoom.us/docs/guides/chatbots/sending-messages).',
          }),
          robot_jid: Schema.String.annotate({
            description:
              'The BotJID found in the Chat Subscription Section on the Features page of your App Dashboard.',
          }),
          user_jid: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The UserJID of the user on whose behalf the message is being sent. Used to prevent members of a channel from getting notifications that were set up by a user who has left the channel.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Unique identifier of the message that was deleted.',
            }),
          ),
          robot_jid: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The BotJID of the Chatbot app. It can be found in the Chat Subscription Section on the Features page of your App Dashboard',
            }),
          ),
          sent_time: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The date and time at which the message was deleted.',
            }),
          ),
          to_jid: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The JID of the Channel or User to whom the message was sent.',
            }),
          ),
          user_jid: Schema.optionalKey(
            Schema.String.annotate({
              description:
                ' The UserJID of the user on whose behalf the message was sent. Used to prevent members of a channel from getting notifications that were set up by a user who has left the channel.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImChatSessions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          to: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300)).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
          next_page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            from: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ).annotate({ description: 'Start date.' }),
            ),
            to: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ).annotate({ description: 'End date.' }),
            ),
          }).fields,
          ...Schema.Struct({
            next_page_token: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of the available result list exceeds the page size. The expiration period is 15 minutes.',
              }),
            ),
            page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300))
              .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
              .annotate({
                description: 'The amount of records returns within a single API call. ',
              }),
          }).annotate({ description: 'Pagination object.' }).fields,
          ...Schema.Struct({
            sessions: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  last_message_sent_time: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ description: 'Last message sent time.' }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Meeting topic.' }),
                  ),
                  session_id: Schema.optionalKey(
                    Schema.String.annotate({ description: 'IM chat session ID.' }),
                  ),
                  type: Schema.optionalKey(
                    Schema.Literals(['Group', '1:1']).annotate({
                      description: 'IM chat session type.',
                    }),
                  ),
                }),
              ).annotate({ description: 'Array of session objects.' }),
            ),
          }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImChatSessionsSessionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sessionId: Schema.String,
          from: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          to: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300)).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
          next_page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            from: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ).annotate({ description: 'Start date.' }),
            ),
            session_id: Schema.optionalKey(
              Schema.String.annotate({ description: 'IM chat session ID.' }),
            ),
            to: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ).annotate({ description: 'End date.' }),
            ),
          }).fields,
          ...Schema.Struct({
            next_page_token: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of the available result list exceeds the page size. The expiration period is 15 minutes.',
              }),
            ),
            page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300))
              .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
              .annotate({
                description: 'The amount of records returns within a single API call. ',
              }),
          }).annotate({ description: 'Pagination object.' }).fields,
          ...Schema.Struct({
            messages: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  action: Schema.optionalKey(
                    Schema.String.annotate({ description: 'IM chat message action.' }),
                  ),
                  action_time: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ description: 'Action time.' }),
                  ),
                  date_time: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ description: 'IM chat message sent time.' }),
                  ),
                  message: Schema.optionalKey(
                    Schema.String.annotate({ description: 'IM chat message content.' }),
                  ),
                  sender: Schema.optionalKey(
                    Schema.String.annotate({ description: 'IM chat message sender.' }),
                  ),
                }),
              ).annotate({ description: 'Array of session objects.' }),
            ),
          }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImGroups: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            total_records: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Total number of records returned.',
              }),
            ),
          }).fields,
          ...Schema.Struct({
            groups: Schema.Array(
              Schema.Struct({
                ...Schema.Struct({
                  id: Schema.optionalKey(Schema.String.annotate({ description: 'IM group ID.' })),
                }).fields,
                ...Schema.Struct({
                  ...Schema.Struct({
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Group name.' }),
                    ),
                    total_members: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Total number of members in this group.',
                      }),
                    ),
                  }).annotate({ description: 'Group object.' }).fields,
                  ...Schema.Struct({
                    search_by_account: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Members can search for others under same account.',
                      }),
                    ),
                    search_by_domain: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Members can search for others in the same email domain.',
                      }),
                    ),
                    search_by_ma_account: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Members can search for others under same master account - including all sub accounts.',
                      }),
                    ),
                    type: Schema.Literals(['normal', 'shared', 'restricted'])
                      .pipe(Schema.withDecodingDefault(Effect.succeed('normal')))
                      .annotate({
                        description:
                          'IM Group types:<br>`normal` - Only members can see the other members in the group. Other people can search for members in the group.<br>`shared` - Everyone in the account can see the group and members. <br>`restricted` - No one except group members can see the group or search for other group members. ',
                      }),
                  }).fields,
                }).annotate({ description: 'IM group object.' }).fields,
              }),
            ).annotate({ description: 'List of group objects.' }),
          }).fields,
        }).annotate({ description: 'List of IM Groups.' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postImGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'Group name: must be unique to one account.' }),
          ),
          search_by_account: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Members can search for others under same account.',
            }),
          ),
          search_by_domain: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Members can search for others in the same email domain.',
            }),
          ),
          search_by_ma_account: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Members can search for others under same master account, including all sub accounts.',
            }),
          ),
          type: Schema.Literals(['normal', 'shared', 'restricted'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('normal')))
            .annotate({
              description:
                'IM Group types:<br>`normal` - Only members can see automatically see the other members of this group. Other people can search for members within this group. <br>`shared` - Everyone under an account can see the group members automatically.<br>`restricted` - Nobody can see the group or search for members except the members in the group.',
            }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String.annotate({ description: 'Group ID.' })),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Group name.' })),
          search_by_account: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Members can search for others under same account.',
            }),
          ),
          search_by_domain: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Members can search for others in the same email domain.',
            }),
          ),
          search_by_ma_account: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Members can search for others under same master account, including all sub accounts.',
            }),
          ),
          total_members: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Group member count.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImGroupsGroupId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            id: Schema.optionalKey(Schema.String.annotate({ description: 'Group ID.' })),
          }).fields,
          ...Schema.Struct({
            ...Schema.Struct({
              name: Schema.optionalKey(Schema.String.annotate({ description: 'Group name.' })),
              total_members: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Total number of members in this group.',
                }),
              ),
            }).annotate({ description: 'Group object.' }).fields,
            ...Schema.Struct({
              search_by_account: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Members can search for others under same account.',
                }),
              ),
              search_by_domain: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Members can search for others in the same email domain.',
                }),
              ),
              search_by_ma_account: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Members can search for others under same master account - including all sub accounts.',
                }),
              ),
              type: Schema.Literals(['normal', 'shared', 'restricted'])
                .pipe(Schema.withDecodingDefault(Effect.succeed('normal')))
                .annotate({
                  description:
                    'IM Group types:<br>`normal` - Only members can see the other members in the group. Other people can search for members in the group.<br>`shared` - Everyone in the account can see the group and members. <br>`restricted` - No one except group members can see the group or search for other group members. ',
                }),
            }).fields,
          }).annotate({ description: 'IM group object.' }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteImGroupsGroupId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchImGroupsGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: Schema.String,
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'Group name: must be unique to one account.' }),
          ),
          search_by_account: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Members can search for others under same account.',
            }),
          ),
          search_by_domain: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Members can search for others in the same email domain.',
            }),
          ),
          search_by_ma_account: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Members can search for others under same master account, including all sub accounts.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['normal', 'shared', 'restricted']).annotate({
              description:
                'IM Group types:<br>`normal` - Only group members can automatically see others in their group. Other people can search for members in the group.<br>`shared` - Everyone under the account can see the group and members automatically.<br>`restricted` - Nobody can see the group or search for members except for the members in the group.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImGroupsGroupIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: Schema.String,
          page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300)).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
          page_number: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          next_page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            next_page_token: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
              }),
            ),
            page_count: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The number of pages returned for the request made.',
              }),
            ),
            page_number: Schema.Number.check(Schema.isInt())
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
              }),
            page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300))
              .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
              .annotate({ description: 'The number of records returned with a single API call.' }),
            total_records: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The total number of all the records available across pages.',
              }),
            ),
          }).annotate({ description: 'Pagination Object.' }).fields,
          ...Schema.Struct({
            members: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  email: Schema.optionalKey(Schema.String.annotate({ description: 'User email.' })),
                  first_name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'User first name.' }),
                  ),
                  id: Schema.optionalKey(Schema.String.annotate({ description: 'User ID.' })),
                  last_name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'User last name.' }),
                  ),
                  type: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'User type.<br>\n`1` - Basic<br> `2` - Licensed<br> \n`3` - On-prem',
                    }),
                  ),
                }).annotate({ description: 'Group member object.' }),
              ).annotate({ description: 'List of Group member objects.' }),
            ),
          }).fields,
        }).annotate({ description: 'List of Group Members.' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postImGroupsGroupIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: Schema.String,
          members: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                email: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'User email. If the user ID is given then ignore the user email. ',
                  }),
                ),
                id: Schema.optionalKey(Schema.String.annotate({ description: 'User ID.' })),
              }),
            ).annotate({ description: 'List of IM group members.' }),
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
            ),
          ),
          ids: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteImGroupsGroupIdMembersMemberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String, memberId: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postImUsersMeChatMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chat_user: Schema.optionalKey(Schema.String),
          message: Schema.optionalKey(
            Schema.String.annotate({ description: 'IM message content.' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({ description: 'IM message UUID.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImUsersUserIdChatMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          chat_user: Schema.optionalKey(Schema.String),
          channel: Schema.optionalKey(Schema.String),
          date: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(30))),
          next_page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Query date time, format as yyyy-mm-dd.' }),
          ),
          messages: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                date_time: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'IM message send time.' }),
                ),
                id: Schema.optionalKey(
                  Schema.String.check(Schema.isUUID()).annotate({
                    description: 'IM message UUID.',
                  }),
                ),
                message: Schema.optionalKey(
                  Schema.String.annotate({ description: 'IM message content.' }),
                ),
                sender: Schema.optionalKey(
                  Schema.String.annotate({ description: 'IM message sender.' }),
                ),
                timstamp: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'IM message send timestamp.',
                  }),
                ),
              }),
            ).annotate({ description: 'Array of im messages.' }),
          ),
          next_page_token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
            }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of records returned within a single API call.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
