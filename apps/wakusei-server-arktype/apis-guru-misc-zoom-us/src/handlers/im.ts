import { os } from '@orpc/server'
import { type } from 'arktype'

export const postImChatMessages = os
  .route({
    method: 'POST',
    path: '/im/chat/messages',
    tags: ['Chatbot Messages'],
    summary: 'Send chatbot messages',
    description:
      'Send chatbot messages from your marketplace chatbot app.<br><br>\n**Scopes:** `imchat:bot`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n**Authorization Flow**: Client Credentials Flow<br><br>\nTo get authorized, make a POST request to `/oauth/token` endpoint with grant type as `client_credentials`. <br>Use `https://api.zoom.us/oauth/token?grant_type=client_credentials` as the endpoint for the request. \nYou will need to send your ClientID and Secret as a Basic base64 encoded AUthorization header. Ex. `Basic base64Encode({client_id}:{client_sceret})`<br><br> Next, use the token recieved (access_token) as a bearer token while making the POST /im/chat/messages request to send chatbot messages.<br><br>\nLearn more about how to authorize chatbots in the [Chatbot Authorization](https://marketplace.zoom.us/docs/guides/chatbots/authorization) guide.',
    successDescription: '**HTTP Status Code:** `200` **OK**<br>\nMessage Sent.',
  })
  .input(
    type({
      account_id: type('string').describe('Account ID of the authorized account.'),
      content: type({}).describe(
        'JSON template describing how the message should be displayed for the user. For more information please see our ["Send Message" templates](https://marketplace.zoom.us/docs/guides/chatbots/sending-messages#example-request).',
      ),
      'is_markdown_support?': type('boolean').describe(
        '**Optional**<br>\nApplies the markdown parser to your chatbot message if the value of this field is set to `true`.<br> To learn more, refer to the Chatbot message [markdown reference](https://marketplace.zoom.us/docs/guides/chatbots/customizing-messages/message-with-markdown).',
      ),
      robot_jid: type('string').describe(
        'Robot JID created when enabling chatbot features on your marketplace app.',
      ),
      to_jid: type('string').describe('Unique JID of reciever. Can be a group or user.'),
      'user_jid?': type('string').describe(
        '**Optional**<br>\nThe UserJID of the user on whose behalf the message is being sent. Use this field to prevent members of a channel from getting notifications that were set up by a user who has left the channel.',
      ),
      'visible_to_user?': type('string').describe(
        "**Optional**<br>Allow a Chatbot to send a message to a group channel, but have only one designated person in that group channel see the message by providing the person's UserID in this field.",
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putImChatMessagesMessageId = os
  .route({
    method: 'PUT',
    path: '/im/chat/messages/{message_id}',
    tags: ['Chatbot Messages'],
    summary: 'Edit a chatbot message',
    description:
      'Edit a message that was [sent](https://marketplace.zoom.us/docs/api-reference/zoom-api/im-chat/sendchatbot) by your Chatbot app.<br> After sending a message using the Send Chatbot Message API, you must store the messageId returned in the response so that you can make edits to the associated message using this API.\n\n**Scope:** `imchat:bot`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n**Authorization Flow**: Client Credentials Flow<br><br>\nTo get authorized, make a POST request to `/oauth/token` endpoint with grant type as `client_credentials`. <br>Use `https://api.zoom.us/oauth/token?grant_type=client_credentials` as the endpoint for the request. \nYou will need to send your ClientID and Secret as a Basic base64 encoded AUthorization header. Ex. `Basic base64Encode({client_id}:{client_sceret})`<br><br> Next, use the token received (access_token) as a bearer token while making the PUT /im/chat/messages/{message_id} request to edit a chatbot message.<br><br>\nLearn more about how to authotize chatbots in the [Chatbot Authorization](https://marketplace.zoom.us/docs/guides/chatbots/authorization) guide.',
    successDescription: '**HTTP Status Code:** `200` **OK**<br>\nMessage updated.',
  })
  .input(
    type({
      message_id: type('string'),
      account_id: type('string').describe(
        'The AccountID of the Zoom account to which the message was sent. Retrieve this from the Chatbot request sent to your server as shown in the example [here]( https://marketplace.zoom.us/docs/guides/chatbots/sending-messages).',
      ),
      content: type({}).describe(
        'JSON template describing how the edited message should be displayed for the user. For more information please see our ["Send Message" templates](https://marketplace.zoom.us/docs/guides/chatbots/sending-messages#example-request).',
      ),
      'is_markdown_support?': type('boolean').describe(
        '**Optional**<br>\nEnable or disable markdown parser to your chatbot message. Applies the markdown parser to your chatbot message if the value of this field is set to `true`.<br> To learn more, refer to the Chatbot message [markdown reference](https://marketplace.zoom.us/docs/guides/chatbots/customizing-messages/message-with-markdown).',
      ),
      robot_jid: type('string').describe(
        'Robot JID created when enabling chatbot features on your marketplace app.',
      ),
      'user_jid?': type('string').describe(
        '**Optional**<br>\nThe UserJID of the user on whose behalf the message is being sent. Use this field to prevent members of a channel from getting notifications that were set up by a user who has left the channel.',
      ),
    }),
  )
  .output(
    type({
      'message_id?': type('string').describe('Unique Identifier of the updated message,'),
      'robot_jid?': type('string').describe(
        'The BotJID found in the Chat Subscription Section on the Features page of your App Dashboard.',
      ),
      'sent_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date and time at which the message was sent.'),
      'to_jid?': type('string').describe(
        'The JID of the Channel or User to whom the message was sent.',
      ),
      'user_jid?': type('string').describe(
        'The UserJID of the user on whose behalf the message is being sent. Used to prevent members of a channel from getting notifications that were set up by a user who has left the channel.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteImChatMessagesMessageId = os
  .route({
    method: 'DELETE',
    path: '/im/chat/messages/{message_id}',
    tags: ['Chatbot Messages'],
    summary: 'Delete a chatbot message',
    description:
      'Delete a message that was sent by your chatbot app.<br><br> **Scopes:** `imchat:bot`<br> **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>**Authorization Flow**: Client Credentials Flow<br><br>To get authorized, make a POST request to `/oauth/token` endpoint with grant type as `client_credentials`. <br>Use `https://api.zoom.us/oauth/token?grant_type=client_credentials` as the endpoint for the request. \nYou will need to send your ClientID and Secret as a Basic base64 encoded AUthorization header. Ex. `Basic base64Encode({client_id}:{client_sceret})`<br><br> Next, use the token received (access_token) as a bearer token while making the DELETE /im/chat/messages/{message_id} request to delete a message.<br><br>\nLearn more about how to authotize chatbots in the [Chatbot Authorization](https://marketplace.zoom.us/docs/guides/chatbots/authorization) guide.',
    successDescription: '**HTTP Status Code:** `200` **OK**<br>\nMessage deleted.',
  })
  .input(
    type({
      message_id: type('string'),
      account_id: type('string').describe(
        'The AccountID of the Zoom account to which the message was sent. Retrieve this from the Chatbot request sent to your server as shown in the example [here]( https://marketplace.zoom.us/docs/guides/chatbots/sending-messages).',
      ),
      robot_jid: type('string').describe(
        'The BotJID found in the Chat Subscription Section on the Features page of your App Dashboard.',
      ),
      'user_jid?': type('string').describe(
        'The UserJID of the user on whose behalf the message is being sent. Used to prevent members of a channel from getting notifications that were set up by a user who has left the channel.',
      ),
    }),
  )
  .output(
    type({
      'message_id?': type('string').describe('Unique identifier of the message that was deleted.'),
      'robot_jid?': type('string').describe(
        'The BotJID of the Chatbot app. It can be found in the Chat Subscription Section on the Features page of your App Dashboard',
      ),
      'sent_time?': type('string').describe('The date and time at which the message was deleted.'),
      'to_jid?': type('string').describe(
        'The JID of the Channel or User to whom the message was sent.',
      ),
      'user_jid?': type('string').describe(
        ' The UserJID of the user on whose behalf the message was sent. Used to prevent members of a channel from getting notifications that were set up by a user who has left the channel.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImChatSessions = os
  .route({
    method: 'GET',
    path: '/im/chat/sessions',
    tags: ['IM Chat'],
    summary: 'Get IM chat sessions',
    description:
      'Retrieve IM Chat sessions for a specified period of time. <aside>Note: This API only supports Oauth2.</aside><br>\n \n**Scopes:** `imchat:read, imchat:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`\n \n Please see our [announcements page related to this deprecation](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#im-api-notice).',
    deprecated: true,
    successDescription: '**HTTP Status Code:** `200` <br>\nArchived IM chat sessions returned.',
  })
  .input(
    type({
      from: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      to: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 300'),
      'next_page_token?': type('string'),
    }),
  )
  .output(
    type(
      type(
        type({
          'from?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('Start date.'),
          'to?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('End date.'),
        }),
      ).and(
        type({
          'next_page_token?': type('string').describe(
            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of the available result list exceeds the page size. The expiration period is 15 minutes.',
          ),
          'page_size?': type('number.integer <= 300').describe(
            'The amount of records returns within a single API call. ',
          ),
        }).describe('Pagination object.'),
      ),
    ).and(
      type({
        'sessions?': type(
          type({
            'last_message_sent_time?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Last message sent time.'),
            'name?': type('string').describe('Meeting topic.'),
            'session_id?': type('string').describe('IM chat session ID.'),
            'type?': type("'Group' | '1:1'").describe('IM chat session type.'),
          }),
        )
          .array()
          .describe('Array of session objects.'),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImChatSessionsSessionId = os
  .route({
    method: 'GET',
    path: '/im/chat/sessions/{sessionId}',
    tags: ['IM Chat'],
    summary: 'Get IM chat messages',
    description:
      'Retrieve IM chat messages for a specified period of time. <aside>Note: This API only supports oauth2.</aside><br><br>\n\n**Scopes:** `imchat:read`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n \nPlease see our [announcements page related to this deprecation](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#im-api-notice).\n \n\n',
    deprecated: true,
    successDescription: '**HTTP Status Code:** `200` <br>\nArchived IM chat messages returned.',
  })
  .input(
    type({
      sessionId: type('string'),
      from: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      to: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 300'),
      'next_page_token?': type('string'),
    }),
  )
  .output(
    type(
      type(
        type({
          'from?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('Start date.'),
          'session_id?': type('string').describe('IM chat session ID.'),
          'to?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('End date.'),
        }),
      ).and(
        type({
          'next_page_token?': type('string').describe(
            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of the available result list exceeds the page size. The expiration period is 15 minutes.',
          ),
          'page_size?': type('number.integer <= 300').describe(
            'The amount of records returns within a single API call. ',
          ),
        }).describe('Pagination object.'),
      ),
    ).and(
      type({
        'messages?': type(
          type({
            'action?': type('string').describe('IM chat message action.'),
            'action_time?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Action time.'),
            'date_time?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('IM chat message sent time.'),
            'message?': type('string').describe('IM chat message content.'),
            'sender?': type('string').describe('IM chat message sender.'),
          }),
        )
          .array()
          .describe('Array of session objects.'),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImGroups = os
  .route({
    method: 'GET',
    path: '/im/groups',
    tags: ['IM Groups'],
    summary: 'List IM directory groups',
    description:
      'List [IM directory groups](https://support.zoom.us/hc/en-us/articles/203749815-IM-Management).<br><br>\n**Scopes**: `imgroup:read:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
    successDescription:
      '**HTTP Status Code:** `200` <br>\nList of groups returned.\n**Error Code:** `200` <br>\nList of IM groups returned.<br>\nOnly available for paid account:{accountId}.',
  })
  .output(
    type(
      type({
        'total_records?': type('number.integer').describe('Total number of records returned.'),
      }),
    )
      .and(
        type({
          'groups?': type(
            type(type({ 'id?': type('string').describe('IM group ID.') })).and(
              type(
                type({
                  'name?': type('string').describe('Group name.'),
                  'total_members?': type('number.integer').describe(
                    'Total number of members in this group.',
                  ),
                }).describe('Group object.'),
              )
                .and(
                  type({
                    'search_by_account?': type('boolean').describe(
                      'Members can search for others under same account.',
                    ),
                    'search_by_domain?': type('boolean').describe(
                      'Members can search for others in the same email domain.',
                    ),
                    'search_by_ma_account?': type('boolean').describe(
                      'Members can search for others under same master account - including all sub accounts.',
                    ),
                    'type?': type("'normal' | 'shared' | 'restricted'").describe(
                      'IM Group types:<br>`normal` - Only members can see the other members in the group. Other people can search for members in the group.<br>`shared` - Everyone in the account can see the group and members. <br>`restricted` - No one except group members can see the group or search for other group members. ',
                    ),
                  }),
                )
                .describe('IM group object.'),
            ),
          )
            .array()
            .describe('List of group objects.'),
        }),
      )
      .describe('List of IM Groups.'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postImGroups = os
  .route({
    method: 'POST',
    path: '/im/groups',
    tags: ['IM Groups'],
    summary: 'Create an IM directory group',
    description:
      'Create an [IM directory group](https://support.zoom.us/hc/en-us/articles/203749815-IM-Management) under your account.<br><br>\n**Scopes**: `imgroup:write:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
    successDescription: '**Error Code:** `200` <br>\nOnly available for paid account:{accountId}.',
  })
  .input(
    type({
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Group name: must be unique to one account.'),
      'search_by_account?': type('boolean').describe(
        'Members can search for others under same account.',
      ),
      'search_by_domain?': type('boolean').describe(
        'Members can search for others in the same email domain.',
      ),
      'search_by_ma_account?': type('boolean').describe(
        'Members can search for others under same master account, including all sub accounts.',
      ),
      'type?': type("'normal' | 'shared' | 'restricted'").describe(
        'IM Group types:<br>`normal` - Only members can see automatically see the other members of this group. Other people can search for members within this group. <br>`shared` - Everyone under an account can see the group members automatically.<br>`restricted` - Nobody can see the group or search for members except the members in the group.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImGroupsGroupId = os
  .route({
    method: 'GET',
    path: '/im/groups/{groupId}',
    tags: ['IM Groups'],
    summary: 'Retrieve an IM directory group',
    description:
      'Retrieve an [IM directory group](https://support.zoom.us/hc/en-us/articles/203749815-IM-Management) under your account.<br><br>\nScopes: `imgroup:read:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light` ',
    successDescription:
      '**HTTP Status Code:** `200` <br>\nIM group object returned.<br>\n**Error Code:** `200` <br>\nOnly available for paid account:{accountId}.',
  })
  .input(type({ groupId: type('string') }))
  .output(
    type(type({ 'id?': type('string').describe('Group ID.') })).and(
      type(
        type({
          'name?': type('string').describe('Group name.'),
          'total_members?': type('number.integer').describe(
            'Total number of members in this group.',
          ),
        }).describe('Group object.'),
      )
        .and(
          type({
            'search_by_account?': type('boolean').describe(
              'Members can search for others under same account.',
            ),
            'search_by_domain?': type('boolean').describe(
              'Members can search for others in the same email domain.',
            ),
            'search_by_ma_account?': type('boolean').describe(
              'Members can search for others under same master account - including all sub accounts.',
            ),
            'type?': type("'normal' | 'shared' | 'restricted'").describe(
              'IM Group types:<br>`normal` - Only members can see the other members in the group. Other people can search for members in the group.<br>`shared` - Everyone in the account can see the group and members. <br>`restricted` - No one except group members can see the group or search for other group members. ',
            ),
          }),
        )
        .describe('IM group object.'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteImGroupsGroupId = os
  .route({
    method: 'DELETE',
    path: '/im/groups/{groupId}',
    tags: ['IM Groups'],
    summary: 'Delete an IM directory group',
    description:
      'Delete an [IM directory group](https://support.zoom.us/hc/en-us/articles/203749815-IM-Management) under your account.<br><br>\nScopes: `imgroup:write:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
    successStatus: 204,
    successDescription: '**HTTP Status Code:** `204` <br>\nIM group deleted.\n\n',
  })
  .input(type({ groupId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchImGroupsGroupId = os
  .route({
    method: 'PATCH',
    path: '/im/groups/{groupId}',
    tags: ['IM Groups'],
    summary: 'Update an IM directory group',
    description:
      'Update an [IM directory group](https://support.zoom.us/hc/en-us/articles/203749815-IM-Management) under your account.<br><br>\n**Scopes**: `imgroup:write:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
    successStatus: 204,
    successDescription: '**HTTP Status Code:** `204` <br>\nIM group updated.',
  })
  .input(
    type({
      groupId: type('string'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Group name: must be unique to one account.'),
      'search_by_account?': type('boolean').describe(
        'Members can search for others under same account.',
      ),
      'search_by_domain?': type('boolean').describe(
        'Members can search for others in the same email domain.',
      ),
      'search_by_ma_account?': type('boolean').describe(
        'Members can search for others under same master account, including all sub accounts.',
      ),
      'type?': type("'normal' | 'shared' | 'restricted'").describe(
        'IM Group types:<br>`normal` - Only group members can automatically see others in their group. Other people can search for members in the group.<br>`shared` - Everyone under the account can see the group and members automatically.<br>`restricted` - Nobody can see the group or search for members except for the members in the group.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImGroupsGroupIdMembers = os
  .route({
    method: 'GET',
    path: '/im/groups/{groupId}/members',
    tags: ['IM Groups'],
    summary: 'List IM directory group members',
    description:
      'List the members of an [IM directory group](https://support.zoom.us/hc/en-us/articles/203749815-IM-Management).<br><br>\n**Scope:** `imgroup:read:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
    successDescription:
      '**HTTP Status Code:** `200` <br>\nIM group member list returned.<br>\n**Error Code:** `200` <br> \nOnly available for paid account:{accountId}.',
  })
  .input(
    type({
      groupId: type('string'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 300'),
      'page_number?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_page_token?': type('string'),
    }),
  )
  .output(
    type(
      type({
        'next_page_token?': type('string').describe(
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
        ),
        'page_count?': type('number.integer').describe(
          'The number of pages returned for the request made.',
        ),
        'page_number?': type('number.integer').describe(
          '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
        ),
        'page_size?': type('number.integer <= 300').describe(
          'The number of records returned with a single API call.',
        ),
        'total_records?': type('number.integer').describe(
          'The total number of all the records available across pages.',
        ),
      }).describe('Pagination Object.'),
    )
      .and(
        type({
          'members?': type(
            type({
              'email?': type('string').describe('User email.'),
              'first_name?': type('string').describe('User first name.'),
              'id?': type('string').describe('User ID.'),
              'last_name?': type('string').describe('User last name.'),
              'type?': type('number.integer').describe(
                'User type.<br>\n`1` - Basic<br> `2` - Licensed<br> \n`3` - On-prem',
              ),
            }).describe('Group member object.'),
          )
            .array()
            .describe('List of Group member objects.'),
        }),
      )
      .describe('List of Group Members.'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postImGroupsGroupIdMembers = os
  .route({
    method: 'POST',
    path: '/im/groups/{groupId}/members',
    tags: ['IM Groups'],
    summary: 'Add IM directory group members',
    description:
      'Add members to an [IM directory group](https://support.zoom.us/hc/en-us/articles/203749815-IM-Management) under an account.<br><br>\n**Scope:** `imgroup:write:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
    successDescription: '**Error Code:** `200` <br>\nOnly available for paid account:{accountId}.',
  })
  .input(
    type({
      groupId: type('string'),
      'members?': type(
        type({
          'email?': type('string').describe(
            'User email. If the user ID is given then ignore the user email. ',
          ),
          'id?': type('string').describe('User ID.'),
        }),
      )
        .array()
        .describe('List of IM group members.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteImGroupsGroupIdMembersMemberId = os
  .route({
    method: 'DELETE',
    path: '/im/groups/{groupId}/members/{memberId}',
    tags: ['IM Groups'],
    summary: 'Delete an IM directory group member',
    description:
      'Delete a member from an [IM directory group](https://support.zoom.us/hc/en-us/articles/203749815-IM-Management) under an account.<br><br>\nScopes: `imgroup:write:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
    successDescription: '**Error Code:** `200` <br>\nOnly available for paid account, {accountId}.',
  })
  .input(type({ groupId: type('string'), memberId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postImUsersMeChatMessages = os
  .route({
    method: 'POST',
    path: '/im/users/me/chat/messages',
    tags: ['IM Chat'],
    summary: 'Send IM messages',
    description:
      'Send chat message to a user. <aside>Note: This API only supports OAuth 2.0.</aside><br><br>**Scope:** `imchat:write`\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium` ',
    deprecated: true,
    successStatus: 201,
    successDescription: '**HTTP Status Code:** `201`<br>\nMessage Sent.',
  })
  .input(
    type({
      'chat_user?': type('string'),
      'message?': type('string').describe('IM message content.'),
    }),
  )
  .output(type({ 'id?': type('string.uuid').describe('IM message UUID.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImUsersUserIdChatMessages = os
  .route({
    method: 'GET',
    path: '/im/users/{userId}/chat/messages',
    tags: ['IM Chat'],
    summary: 'Get user’s IM messages',
    description:
      'Get IM Chat messages for a specified period of time. <aside>Note: This API only supports Oauth2.</aside><br><br>\n**Scopes:** `imchat:read`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n\nPlease see the [announcements page related to this deprecation.](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#im-api-notice)',
    deprecated: true,
    successDescription: "**HTTP Status Code:** `200`<br>\nUser's IM messages returned.",
  })
  .input(
    type({
      userId: type('string'),
      'chat_user?': type('string'),
      'channel?': type('string'),
      'date?': type('string'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'next_page_token?': type('string'),
    }),
  )
  .output(
    type({
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Query date time, format as yyyy-mm-dd.'),
      'messages?': type(
        type({
          'date_time?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('IM message send time.'),
          'id?': type('string.uuid').describe('IM message UUID.'),
          'message?': type('string').describe('IM message content.'),
          'sender?': type('string').describe('IM message sender.'),
          'timstamp?': type('number.integer').describe('IM message send timestamp.'),
        }),
      )
        .array()
        .describe('Array of im messages.'),
      'next_page_token?': type('string').describe(
        'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
      ),
      'page_size?': type('number.integer').describe(
        'The number of records returned within a single API call.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
