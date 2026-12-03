import { os } from '@orpc/server'
import * as v from 'valibot'

export const getApiV1LivechatUsersType = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/users/{type}',
    tags: ['Omnichannel Users'],
    summary: 'Get List of Agents or Managers',
    description:
      '* If the `type` is `manager`, permission required: `view-livechat-manager`.\n* If the `type` is `agent`, permission required: at least one of `transfer-livechat-guest` or `edit-omnichannel-contact`.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|2.2.0             | Added support to pagination       |\n|0.42.0            | Added       |',
  })
  .input(
    v.object({
      type: v.string(),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      sort: v.optional(v.any()),
      onlyAvailable: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      showIdleAgents: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      excludeId: v.optional(v.string()),
      text: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        users: v.array(
          v.partial(
            v.object({
              _id: v.string(),
              username: v.string(),
              status: v.string(),
              statusLivechat: v.string(),
              name: v.string(),
              emails: v.array(v.partial(v.object({ address: v.string(), verified: v.boolean() }))),
              livechat: v.string(),
              departments: v.array(v.string()),
            }),
          ),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LivechatUsersType = os
  .route({
    method: 'POST',
    path: '/api/v1/livechat/users/{type}',
    tags: ['Omnichannel Users'],
    summary: 'Register New Agent or Manager',
    description:
      "Register a new <a href='https://docs.rocket.chat/use-rocket.chat/omnichannel/agents' target='_blank'>agent</a> or <a href='https://docs.rocket.chat/use-rocket.chat/omnichannel/managers' target='_blank'>manager</a>.\nPermission required:\n* If the `type` is `agent`: `manage-livechat-agents`.\n* If the `type` is `manager`: `manage-livechat-managers`.\n\nRequests without the required permission return a `403` response.\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|8.9.0         | Required `manage-livechat-agents` for agents and `manage-livechat-managers` for managers. |\n|0.42.0        | Added       |",
  })
  .input(
    v.object({
      type: v.string(),
      username: v.pipe(v.string(), v.description('The user name that you want to register.')),
    }),
  )
  .output(
    v.partial(
      v.object({
        user: v.partial(v.object({ _id: v.string(), username: v.string() })),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatUsersTypeId = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/users/{type}/{_id}',
    tags: ['Omnichannel Users'],
    summary: 'Get Agent or Manager Information',
    description:
      'Get information about a particular agent or a manager.\nPermission required: `view-livechat-manager`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.42.0            | Added       |',
  })
  .input(v.object({ type: v.string(), _id: v.string() }))
  .output(
    v.partial(
      v.object({
        user: v.partial(
          v.object({
            _id: v.string(),
            username: v.string(),
            name: v.string(),
            status: v.string(),
            statusLivechat: v.string(),
            emails: v.array(v.partial(v.object({ address: v.string(), verified: v.string() }))),
            livechat: v.partial(v.object({ maxNumberSimultaneousChat: v.string() })),
          }),
        ),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1LivechatUsersTypeId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/livechat/users/{type}/{_id}',
    tags: ['Omnichannel Users'],
    summary: 'Remove Agent or Manager',
    description:
      'Remove a user as an agent or a manager.\nPermission required:\n* If the `type` is `agent`: `manage-livechat-agents`.\n* If the `type` is `manager`: `manage-livechat-managers`.\n\nRequests without the required permission return a `403` response.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.9.0             | Required `manage-livechat-agents` for agents and `manage-livechat-managers` for managers. |\n|0.42.0            | Added       |',
  })
  .input(v.object({ type: v.string(), _id: v.string() }))
  .output(v.partial(v.object({ success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatAgentInfoRidToken = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/agent.info/{rid}/{token}',
    tags: ['Omnichannel Agents'],
    summary: 'Get Agent Information',
    description:
      'Get the Livechat agent data according to the path variables. To get the `rid` and `token` values, call the <a href="https://developer.rocket.chat/apidocs/get-rooms" target="_blank">Get Rooms</a> endpoint to retrieve the details of all rooms.',
  })
  .input(v.object({ rid: v.string(), token: v.string() }))
  .output(
    v.partial(
      v.object({
        agent: v.partial(
          v.object({
            _id: v.string(),
            emails: v.array(v.partial(v.object({ address: v.string(), verified: v.boolean() }))),
            status: v.string(),
            name: v.string(),
            username: v.string(),
            livechat: v.partial(v.object({ maxNumberSimultaneousChat: v.string() })),
          }),
        ),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatAgentNextToken = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/agent.next/{token}',
    tags: ['Omnichannel Agents'],
    summary: 'Get Next Agent Information',
    description:
      'Get information about the next available agent for an incoming conversation. This endpoint returns the available agents who have not been assigned to any chat yet. To get the `token` value, call the <a href="https://developer.rocket.chat/apidocs/get-rooms" target="_blank">Get Rooms</a> endpoint to retrieve the details of all rooms.',
  })
  .input(v.object({ token: v.string() }))
  .output(
    v.partial(
      v.object({
        agent: v.partial(
          v.object({
            _id: v.string(),
            emails: v.array(v.partial(v.object({ address: v.string(), verified: v.boolean() }))),
            name: v.string(),
            username: v.string(),
          }),
        ),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LivechatAgentsSaveInfo = os
  .route({
    method: 'POST',
    path: '/api/v1/livechat/agents.saveInfo',
    tags: ['Omnichannel Agents'],
    summary: 'Update Agent Info',
    description:
      "Update an Omnichannel agent's information. Permission required: `manage-livechat-agents`.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|7.11.0            | Added       |",
  })
  .input(
    v.object({
      agentId: v.pipe(v.string(), v.description("Enter the agent's ID.")),
      agentData: v.pipe(
        v.object({}),
        v.description('Enter the agent data that you want to update.'),
      ),
      agentDepartments: v.pipe(
        v.array(v.string()),
        v.description(
          "Enter the agent's departments. You can leave it as an empty string if you don't want to add any departments.",
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LivechatAgentStatus = os
  .route({
    method: 'POST',
    path: '/api/v1/livechat/agent.status',
    tags: ['Omnichannel Agents'],
    summary: 'Update Agent Status',
    description:
      "Update the agent's livechat status. If the agent is available, using this endpoint will set the status as unavailable, and vice versa. Permission required: `view-l-room`. \nIf you want to update the status of another agent, you need the `manage-livechat-agents` permission. If you have configured business hours, the agent status cannot be updated outside of business hours.",
  })
  .input(
    v.partial(
      v.object({
        agentId: v.pipe(
          v.string(),
          v.description(
            'Enter this parameter if you want to update the livechat status of another agent. If this parameter is not provided, the agent that is calling the endpoint will be updated.',
          ),
          v.metadata({ examples: ['J6Q87AnWP5aNc9xhx'] }),
        ),
      }),
    ),
  )
  .output(v.partial(v.object({ status: v.string(), success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OmnichannelContact = os
  .route({
    method: 'GET',
    path: '/api/v1/omnichannel/contact',
    tags: ['Omnichannel Contacts'],
    summary: 'Get Omnichannel Contact',
    description:
      "> **Note:** This endpoint will be replaced. Refer to the [new API documentation](https://developer.rocket.chat/apidocs/get-omnichannel-contact) for updated usage and features.\n\nGet an Omnichannel contact by ID.\nPermission required: `view-l-room`.\n\nThe response does not include the contact's visitor `token`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Unknown query parameters return `400`. Validation error messages changed. |\n| 8.9.0   | Removed the visitor `token` from the response. |",
  })
  .input(v.object({ contactId: v.string() }))
  .output(
    v.partial(
      v.object({
        contact: v.nullable(
          v.partial(
            v.object({
              _id: v.string(),
              username: v.string(),
              status: v.string(),
              ts: v.string(),
              _updatedAt: v.string(),
              department: v.string(),
              name: v.string(),
              visitorEmails: v.array(v.partial(v.object({ address: v.string() }))),
              phone: v.array(v.partial(v.object({ phoneNumber: v.string() }))),
              livechatData: v.object({}),
            }),
          ),
        ),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OmnichannelContact = os
  .route({
    method: 'POST',
    path: '/api/v1/omnichannel/contact',
    tags: ['Omnichannel Contacts'],
    summary: 'Register or Update Omnichannel Contact',
    description:
      '> **Note:** This endpoint will be replaced. Refer to the new API documentation for [registering](https://developer.rocket.chat/apidocs/register-omnichannel-contacts) and [updating](https://developer.rocket.chat/apidocs/update-omnichannel-contact) contact for updated usage and features.\n\nRegister a guest user as a new omnichannel contact.\nPermission required: `view-l-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Unknown top-level body fields return `400`. Validation error messages changed. |',
    successDescription: 'OK\nTo update a contact, use the contact token created in the response.',
  })
  .input(
    v.object({
      token: v.pipe(
        v.string(),
        v.description(
          'The contact token. Enter a random unique string as the value. Use this same token to update the contact.',
        ),
      ),
      name: v.pipe(v.string(), v.description('The contact name.')),
      email: v.optional(v.pipe(v.string(), v.description('The contact email.'))),
      phone: v.optional(v.pipe(v.string(), v.description('The contact phone number.'))),
      contactManager: v.optional(
        v.pipe(
          v.partial(v.object({ username: v.string() })),
          v.description("The contact manager's user name."),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ contact: v.string(), success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OmnichannelContactSearch = os
  .route({
    method: 'GET',
    path: '/api/v1/omnichannel/contact.search',
    tags: ['Omnichannel Contacts'],
    summary: 'Search Contacts',
    description:
      "> **Note:** This endpoint will be replaced. Refer to the [new API documentation](https://developer.rocket.chat/apidocs/search-omnichannel-contacts) for updated usage and features.\n\nFind contacts by name, email, phone number, or any custom field values stored in the database.\nPermission required: `view-l-room`.\n* Encode values having characters like @,+, /and * to avoid breaking the endpoint.\n* To find contacts using custom fields, use the custom query parameter. The custom query parameter must be encoded by <a href=\"https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams\" target=\"_blank\">URLSearchParams</a>.\nFor example, to search contacts with premium subscription, the request is as follows:\n```\ncurl --location --globoff 'http://localhost:3000/api/v1/omnichannel/contact.search?custom={%20%22Subscription%22%3A%20%22premium%22%20}' \\\n--header 'X-Auth-Token: b5BKhblglC5OU0AfB_Tl9dKmOb0zXUvWK-nhNT_aE8V' \\\n--header 'X-User-Id: CkCPNcvsvCDfmWLqC'\n```\n\nThe response does not include the contact's visitor `token`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Unknown query parameters return `400`. Validation error messages changed. |\n| 8.9.0   | Removed the visitor `token` from the response. |",
  })
  .input(
    v.object({
      email: v.optional(v.string()),
      phone: v.optional(v.string()),
      custom: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        contact: v.partial(
          v.object({
            _id: v.string(),
            username: v.string(),
            status: v.string(),
            ts: v.string(),
            _updatedAt: v.string(),
            department: v.string(),
            name: v.string(),
            visitorEmails: v.array(v.partial(v.object({ address: v.string() }))),
            lastChat: v.partial(v.object({ _id: v.string(), ts: v.string() })),
            livechatData: v.partial(v.object({ hobby: v.string() })),
          }),
        ),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OmnichannelContacts = os
  .route({
    method: 'POST',
    path: '/api/v1/omnichannel/contacts',
    tags: ['Omnichannel Contacts'],
    summary: 'Register Omnichannel Contacts',
    description:
      'Register a new omnichannel contact.\nPermission required: `create-livechat-contact`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.1.0             | Added       |',
  })
  .input(
    v.object({
      name: v.pipe(v.string(), v.description("The contact's name.")),
      phones: v.pipe(
        v.array(v.string()),
        v.description("An array of the contact's phone number(s)."),
      ),
      emails: v.pipe(
        v.array(v.string()),
        v.description("An array of the contact's email address(es)."),
      ),
      customFields: v.optional(v.pipe(v.object({}), v.description('The custom fields.'))),
      contactManager: v.optional(v.pipe(v.string(), v.description("The contact manager's ID."))),
    }),
  )
  .output(v.partial(v.object({ contactId: v.string(), success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OmnichannelContactsUpdate = os
  .route({
    method: 'POST',
    path: '/api/v1/omnichannel/contacts.update',
    tags: ['Omnichannel Contacts'],
    summary: 'Update Omnichannel Contact',
    description:
      'Update omnichannel contact. Permission required: `update-livechat-contact`.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.1.0             | Added       |',
  })
  .input(v.object({}))
  .output(
    v.partial(
      v.object({
        contact: v.partial(
          v.object({
            _id: v.string(),
            createdAt: v.string(),
            name: v.string(),
            emails: v.array(v.partial(v.object({ address: v.string() }))),
            phones: v.array(v.partial(v.object({ phoneNumber: v.string() }))),
            channels: v.array(
              v.partial(
                v.object({
                  name: v.string(),
                  visitor: v.partial(
                    v.object({
                      visitorId: v.string(),
                      source: v.partial(v.object({ type: v.string() })),
                    }),
                  ),
                  blocked: v.boolean(),
                  verified: v.boolean(),
                  details: v.partial(v.object({ type: v.string(), destination: v.string() })),
                  lastChat: v.partial(v.object({ _id: v.string(), ts: v.string() })),
                }),
              ),
            ),
            customFields: v.partial(v.object({})),
            unknown: v.boolean(),
            preRegistration: v.boolean(),
            _updatedAt: v.string(),
            conflictingFields: v.array(v.partial(v.object({}))),
            lastChat: v.partial(v.object({ _id: v.string(), ts: v.string() })),
            contactManager: v.string(),
          }),
        ),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OmnichannelContactsConflicts = os
  .route({
    method: 'POST',
    path: '/api/v1/omnichannel/contacts.conflicts',
    tags: ['Omnichannel Contacts'],
    summary: 'Resolve Contact Conflicts',
    description:
      "Use this endpoint to resolve conflicts in a contact's details.\n\nThis endpoint works only when a contact has conflicts.\nConflicts can occur when a verified contact uses another channel to communicate with you. \nFor example, a contact's details (phone number, email address, custom fields) were saved when they \naccessed the Livechat widget.\nNext time, they use WhatsApp and they provide different details.\nBy default, the values are overwritten. \nIf you choose to flag conflicts, the conflicting detail will be displayed and you can decide the values to keep.\nYou can flag conflicts in custom fields using the [custom fields endpoints](https://developer.rocket.chat/apidocs/send-custom-field-value) or the [Set Custom Field method](https://developer.rocket.chat/apidocs/livechatwidget-api)\nfrom the livechat widget API.\n\nPermission required: `update-livechat-contact`\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|7.7.0             | Added       |",
  })
  .input(
    v.object({
      contactId: v.pipe(v.string(), v.description("The contact's ID.")),
      name: v.optional(v.pipe(v.string(), v.description("The contact's name."))),
      customFields: v.optional(
        v.pipe(
          v.partial(v.object({ field1: v.string(), field2: v.string() })),
          v.description('You can enter custom fields if you have created any.'),
        ),
      ),
      contactManager: v.optional(
        v.pipe(v.string(), v.description("The contact's assigned agent or manager.")),
      ),
      wipeConflicts: v.optional(
        v.pipe(
          v.boolean(),
          v.description('To overwrite the old data with the new details, enter `true`.'),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        result: v.partial(
          v.object({
            _id: v.string(),
            createdAt: v.string(),
            name: v.string(),
            channels: v.array(
              v.partial(
                v.object({
                  name: v.string(),
                  visitor: v.partial(
                    v.object({
                      visitorId: v.string(),
                      source: v.partial(v.object({ type: v.string() })),
                    }),
                  ),
                  blocked: v.boolean(),
                  verified: v.boolean(),
                  details: v.partial(v.object({ type: v.string(), destination: v.string() })),
                  lastChat: v.partial(v.object({ _id: v.string(), ts: v.string() })),
                  field: v.string(),
                  value: v.string(),
                  verifiedAt: v.string(),
                }),
              ),
            ),
            customFields: v.partial(v.object({ field1: v.string(), field2: v.string() })),
            unknown: v.boolean(),
            preRegistration: v.boolean(),
            _updatedAt: v.string(),
            lastChat: v.partial(v.object({ _id: v.string(), ts: v.string() })),
            activity: v.array(v.string()),
            emails: v.array(v.partial(v.object({ address: v.string() }))),
            phones: v.array(v.partial(v.object({}))),
            conflictingFields: v.array(v.partial(v.object({}))),
          }),
        ),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OmnichannelContactsGet = os
  .route({
    method: 'GET',
    path: '/api/v1/omnichannel/contacts.get',
    tags: ['Omnichannel Contacts'],
    summary: 'Get Omnichannel Contact',
    description:
      'Retrieve a single omnichannel contact by its unique `contactId`.\n\nRequired permission: `view-livechat-contact`.\n',
  })
  .input(
    v.object({
      contactId: v.pipe(v.string(), v.metadata({ examples: ['673c76df47a6c9b89dd263d8'] })),
    }),
  )
  .output(
    v.partial(
      v.object({
        contact: v.partial(
          v.object({
            _id: v.string(),
            createdAt: v.string(),
            name: v.string(),
            channels: v.array(
              v.partial(
                v.object({
                  name: v.string(),
                  visitor: v.partial(
                    v.object({
                      visitorId: v.string(),
                      source: v.partial(v.object({ type: v.string() })),
                    }),
                  ),
                  blocked: v.boolean(),
                  verified: v.boolean(),
                  details: v.partial(v.object({ type: v.string(), destination: v.string() })),
                  lastChat: v.partial(v.object({ _id: v.string(), ts: v.string() })),
                  field: v.string(),
                  value: v.string(),
                  verifiedAt: v.string(),
                }),
              ),
            ),
            customFields: v.partial(
              v.object({
                'social-number': v.string(),
                address: v.string(),
                'zip-code': v.string(),
              }),
            ),
            unknown: v.boolean(),
            _updatedAt: v.string(),
            lastChat: v.partial(v.object({ _id: v.string(), ts: v.string() })),
            conflictingFields: v.array(v.partial(v.object({}))),
            emails: v.array(v.partial(v.object({ address: v.string() }))),
            contactManager: v.string(),
            phones: v.array(v.partial(v.object({}))),
          }),
        ),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OmnichannelContactsSearch = os
  .route({
    method: 'GET',
    path: '/api/v1/omnichannel/contacts.search',
    tags: ['Omnichannel Contacts'],
    summary: 'Search Omnichannel Contacts',
    description:
      'Retrieve a list of omnichannel contacts based on search criteria like name, email or phone number.\nPermission required: `view-livechat-contact`.\n\n**Note**: Ensure to URL-encode special characters such as `@`, `+`, `/`, and `*` in query parameters to prevent issues with the endpoint. For example, encode email addresses as `mail%40example.com` instead of `mail@example.com`.',
  })
  .input(
    v.object({
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      sort: v.optional(v.any()),
      searchText: v.optional(v.pipe(v.string(), v.metadata({ examples: ['John'] }))),
      unknown: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        contacts: v.array(
          v.partial(
            v.object({
              _id: v.string(),
              createdAt: v.string(),
              name: v.string(),
              emails: v.array(v.partial(v.object({ address: v.string() }))),
              phones: v.array(v.partial(v.object({}))),
              channels: v.array(
                v.partial(
                  v.object({
                    name: v.string(),
                    visitor: v.partial(
                      v.object({
                        visitorId: v.string(),
                        source: v.partial(v.object({ type: v.string() })),
                      }),
                    ),
                    blocked: v.boolean(),
                    verified: v.boolean(),
                    details: v.partial(v.object({ type: v.string(), destination: v.string() })),
                    lastChat: v.partial(v.object({ _id: v.string(), ts: v.string() })),
                  }),
                ),
              ),
              customFields: v.partial(v.object({ 'social-number': v.string() })),
              unknown: v.boolean(),
              _updatedAt: v.string(),
              conflictingFields: v.array(v.partial(v.object({}))),
              lastChat: v.partial(v.object({ _id: v.string(), ts: v.string() })),
              contactManager: v.partial(
                v.object({ _id: v.string(), name: v.string(), username: v.string() }),
              ),
            }),
          ),
        ),
        count: v.pipe(v.number(), v.integer()),
        offset: v.pipe(v.number(), v.integer()),
        total: v.pipe(v.number(), v.integer()),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OmnichannelContactsChannels = os
  .route({
    method: 'GET',
    path: '/api/v1/omnichannel/contacts.channels',
    tags: ['Omnichannel Contacts'],
    summary: 'Get channels grouped by contact name',
    description:
      'Get channels grouped by contact name.\nPermission required: `view-livechat-contact`.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.1.0             | Added       |',
  })
  .input(
    v.object({
      contactId: v.pipe(v.string(), v.metadata({ examples: ['673653b997f0fbcd657f0ebf'] })),
    }),
  )
  .output(
    v.partial(
      v.object({
        channels: v.array(
          v.partial(
            v.object({
              name: v.string(),
              visitor: v.partial(
                v.object({
                  visitorId: v.string(),
                  source: v.partial(v.object({ type: v.string() })),
                }),
              ),
              blocked: v.boolean(),
              verified: v.boolean(),
              details: v.partial(v.object({ type: v.string(), destination: v.string() })),
              lastChat: v.partial(v.object({ _id: v.string(), ts: v.string() })),
              field: v.string(),
              value: v.string(),
              verifiedAt: v.string(),
            }),
          ),
        ),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OmnichannelContactsHistory = os
  .route({
    method: 'GET',
    path: '/api/v1/omnichannel/contacts.history',
    tags: ['Omnichannel Contacts'],
    summary: 'Get Contact History',
    description:
      "Get contact's history. Permission required: `view-livechat-contact-history`.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | The `403` response returns `errorType: error-forbidden`.       |\n|6.1.0             | Added       |",
  })
  .input(
    v.object({
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      sort: v.optional(v.any()),
      contactId: v.pipe(v.string(), v.metadata({ examples: ['673653b997f0fbcd657f0ebf'] })),
      source: v.optional(v.pipe(v.string(), v.metadata({ examples: ['widget'] }))),
    }),
  )
  .output(v.partial(v.object({ success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OmnichannelContactsCheckExistence = os
  .route({
    method: 'GET',
    path: '/api/v1/omnichannel/contacts.checkExistence',
    tags: ['Omnichannel Contacts'],
    summary: 'Check Contacts Existence',
    description:
      'This identifies whether a contact is already registered using a given query parameter such as `email` or `phone` or `contactId`.\n**Note**: You must provide only one of the parameters in the request.\n\n**Required permission**: `view-livechat-contact`.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|7.2.0             | Added       |',
  })
  .input(
    v.object({
      contactId: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['673c76df47a6c9b89dd263d8'] })),
      ),
      email: v.optional(v.pipe(v.string(), v.metadata({ examples: ['example@mail.com'] }))),
      phone: v.optional(v.pipe(v.string(), v.metadata({ examples: ['01234567843'] }))),
    }),
  )
  .output(v.partial(v.object({ exists: v.boolean(), success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OmnichannelContactsBlock = os
  .route({
    method: 'POST',
    path: '/api/v1/omnichannel/contacts.block',
    tags: ['Omnichannel Contacts'],
    summary: 'Block Omnichannel Contact',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto"></div>\n\nUse this endpoint to block an Omnichannel on a specific channel. Permission required: `block-livechat-contact`',
  })
  .input(
    v.object({
      visitor: v.pipe(
        v.object({
          visitorId: v.pipe(
            v.string(),
            v.description(
              "Enter the visitor ID of the contact that you want to block. To get the visitor ID, you can use the <a href='https://developer.rocket.chat/apidocs/search-omnichannel-contacts' target='_blank'>Search Omnichannel Contacts</a> endpoint.",
            ),
            v.metadata({ examples: ['68f0d2c201e202fefed83672'] }),
          ),
          source: v.pipe(
            v.object({
              type: v.pipe(
                v.string(),
                v.description(
                  'Enter the type of channel from which you want to block the contact.',
                ),
                v.metadata({ examples: ['widget'] }),
              ),
            }),
            v.description(
              "The source object contains the channels from which you want to block the contact. To get the room types, you can use the <a href='https://developer.rocket.chat/apidocs/view-omnichannel-room-sources' target='_blank'>View Omnichannel Room Sources</a> endpoint.",
            ),
          ),
        }),
        v.description(
          'The visitor object contains the details of the contact that you want to block.',
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OmnichannelContactsUnblock = os
  .route({
    method: 'POST',
    path: '/api/v1/omnichannel/contacts.unblock',
    tags: ['Omnichannel Contacts'],
    summary: 'Unblock Omnichannel Contact',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto"></div>\n\nUse this endpoint to unblock an Omnichannel on a specific channel. Permission required: `unblock-livechat-contact`',
  })
  .input(
    v.object({
      visitor: v.pipe(
        v.object({
          visitorId: v.pipe(
            v.string(),
            v.description('Enter the visitor ID of the contact that you want to unblock.'),
            v.metadata({ examples: ['68f0d2c201e202fefed83672'] }),
          ),
          source: v.pipe(
            v.object({
              type: v.pipe(
                v.string(),
                v.description(
                  'Enter the type of channel from which you want to unblock the contact.',
                ),
                v.metadata({ examples: ['widget'] }),
              ),
            }),
            v.description(
              'The source object contains the channels from which you want to unblock the contact.',
            ),
          ),
        }),
        v.description(
          'The visitor object contains the details of the contact that you want to unblock.',
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatAnalyticsAgentOverview = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/analytics/agent-overview',
    tags: ['Omnichannel Statistics'],
    summary: 'Get Agent Analytics Overview',
    description:
      'Get the analytics overview for the agents in your workspace.\nPermission required: `view-livechat-manager`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.4.0             | Added       |',
  })
  .input(
    v.object({
      name: v.string(),
      from: v.string(),
      to: v.string(),
      departmentId: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        head: v.array(v.partial(v.object({ name: v.string() }))),
        data: v.array(v.partial(v.object({ name: v.string(), value: v.string() }))),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatAnalyticsOverview = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/analytics/overview',
    tags: ['Omnichannel Statistics'],
    summary: 'Get Analytics Overview',
    description:
      'Get the overview of omnichannel analytics in your workspace.\nPermission required: `view-livechat-manager`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.4.0             | Added       |',
  })
  .input(
    v.object({
      name: v.string(),
      from: v.string(),
      to: v.string(),
      departmentId: v.optional(v.string()),
    }),
  )
  .output(
    v.array(
      v.partial(
        v.object({
          title: v.string(),
          value: v.union([v.string(), v.pipe(v.number(), v.integer())]),
        }),
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatConfig = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/config',
    tags: ['Livechat'],
    summary: 'Get Livechat Configurations',
    description:
      'Get Livechat widget configuration information and additional visitor data.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.70.0             | Added       |',
  })
  .input(v.object({ token: v.optional(v.string()), department: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        config: v.partial(
          v.object({
            enabled: v.boolean(),
            settings: v.partial(
              v.object({
                registrationForm: v.boolean(),
                allowSwitchingDepartments: v.boolean(),
                nameFieldRegistrationForm: v.boolean(),
                emailFieldRegistrationForm: v.boolean(),
                displayOfflineForm: v.boolean(),
                videoCall: v.boolean(),
                fileUpload: v.boolean(),
                language: v.string(),
                transcript: v.boolean(),
                historyMonitorType: v.string(),
                forceAcceptDataProcessingConsent: v.boolean(),
                showConnecting: v.boolean(),
                agentHiddenInfo: v.boolean(),
                clearLocalStorageWhenChatEnded: v.boolean(),
                limitTextLength: v.boolean(),
              }),
            ),
            theme: v.partial(
              v.object({
                title: v.string(),
                color: v.string(),
                offlineTitle: v.string(),
                offlineColor: v.string(),
                actionLinks: v.array(
                  v.partial(
                    v.object({
                      icon: v.string(),
                      i18nLabel: v.string(),
                      method_id: v.string(),
                      params: v.string(),
                    }),
                  ),
                ),
              }),
            ),
            messages: v.partial(
              v.object({
                offlineMessage: v.string(),
                offlineSuccessMessage: v.string(),
                offlineUnavailableMessage: v.string(),
                conversationFinishedMessage: v.string(),
                transcriptMessage: v.string(),
              }),
            ),
            survey: v.partial(
              v.object({ items: v.array(v.string()), values: v.array(v.string()) }),
            ),
            departments: v.array(
              v.partial(
                v.object({
                  _id: v.string(),
                  name: v.string(),
                  showOnRegistration: v.boolean(),
                  showOnOfflineForm: v.boolean(),
                  departmentsAllowedToForward: v.array(v.string()),
                }),
              ),
            ),
            online: v.boolean(),
            guest: v.partial(
              v.object({
                _id: v.string(),
                username: v.string(),
                token: v.string(),
                name: v.string(),
              }),
            ),
            room: v.partial(
              v.object({
                _id: v.string(),
                servedBy: v.partial(v.object({ _id: v.string(), username: v.string() })),
                open: v.boolean(),
              }),
            ),
            agent: v.partial(
              v.object({
                _id: v.string(),
                emails: v.array(
                  v.partial(v.object({ address: v.string(), verified: v.boolean() })),
                ),
                name: v.string(),
                username: v.string(),
              }),
            ),
          }),
        ),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatRooms = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/rooms',
    tags: ['Omnichannel Rooms'],
    summary: 'Get List of Omnichannel Rooms',
    description:
      "Retrieves a list of Omnichannel rooms. You can use the available query parameters to filter the response.\nAt least one of the following permissions is required:\n* `view-livechat-rooms`\n* `view-l-room`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n|7.0.0             | Remove support of filtering by agent's username |\n|2.4.0             | Added support to the parameter `roomName`|\n|2.0.0             | Added       |",
  })
  .input(
    v.object({
      agents: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      departmentId: v.optional(v.string()),
      open: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      createdAt: v.optional(v.string()),
      closedAt: v.optional(v.string()),
      tags: v.optional(v.string()),
      customFields: v.optional(v.string()),
      roomName: v.optional(v.string()),
      onhold: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      queued: v.optional(v.string()),
      units: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      sort: v.optional(v.any()),
    }),
  )
  .output(
    v.partial(
      v.object({
        rooms: v.array(
          v.partial(
            v.object({
              _id: v.string(),
              msgs: v.pipe(v.number(), v.integer()),
              usersCount: v.pipe(v.number(), v.integer()),
              lm: v.string(),
              fname: v.string(),
              t: v.string(),
              ts: v.string(),
              v: v.partial(
                v.object({
                  _id: v.string(),
                  username: v.string(),
                  token: v.string(),
                  status: v.string(),
                }),
              ),
              servedBy: v.partial(
                v.object({ _id: v.string(), username: v.string(), ts: v.string() }),
              ),
              cl: v.boolean(),
              open: v.boolean(),
              waitingResponse: v.boolean(),
              departmentId: v.string(),
              _updatedAt: v.string(),
              lastMessage: v.partial(
                v.object({
                  _id: v.string(),
                  rid: v.string(),
                  msg: v.string(),
                  token: v.string(),
                  alias: v.string(),
                  ts: v.string(),
                  u: v.partial(
                    v.object({ _id: v.string(), username: v.string(), name: v.string() }),
                  ),
                  _updatedAt: v.string(),
                  mentions: v.array(v.object({})),
                  channels: v.array(v.object({})),
                  newRoom: v.boolean(),
                  showConnecting: v.boolean(),
                }),
              ),
              metrics: v.partial(v.object({ v: v.partial(v.object({ lq: v.string() })) })),
              livechatData: v.partial(v.object({ docId: v.string() })),
              tags: v.array(v.string()),
              name: v.string(),
            }),
          ),
        ),
        count: v.pipe(v.number(), v.integer()),
        offset: v.pipe(v.number(), v.integer()),
        total: v.pipe(v.number(), v.integer()),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatRoom = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/room',
    tags: ['Omnichannel Rooms'],
    summary: 'Get or Create Omnichannel Rooms',
    description:
      "Get the data of an existing room of a visitor. If a room doesn't exist for the visitor, a new room is created.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Unknown query parameters return `400`. Validation error messages changed. |",
  })
  .input(
    v.object({ token: v.string(), rid: v.optional(v.string()), agentId: v.optional(v.string()) }),
  )
  .output(
    v.partial(
      v.object({
        room: v.partial(
          v.object({
            _id: v.string(),
            fname: v.string(),
            t: v.string(),
            v: v.partial(
              v.object({
                _id: v.string(),
                username: v.string(),
                token: v.string(),
                status: v.string(),
                lastMessageTs: v.string(),
              }),
            ),
            departmentId: v.string(),
            default: v.boolean(),
            ro: v.boolean(),
            sysMes: v.boolean(),
            open: v.boolean(),
            msgs: v.pipe(v.number(), v.integer()),
            ts: v.string(),
            _updatedAt: v.string(),
            lm: v.string(),
            customFields: v.partial(v.object({ salesforceCrmContactId: v.string() })),
            usersCount: v.pipe(v.number(), v.integer()),
            cl: v.boolean(),
            departmentAncestors: v.array(v.string()),
            lastMessage: v.partial(
              v.object({
                _id: v.string(),
                rid: v.string(),
                msg: v.string(),
                token: v.string(),
                alias: v.string(),
                ts: v.string(),
                u: v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
                _updatedAt: v.string(),
                urls: v.array(v.object({})),
                mentions: v.array(v.object({})),
                channels: v.array(v.object({})),
                md: v.array(
                  v.partial(
                    v.object({
                      type: v.string(),
                      value: v.array(v.partial(v.object({ type: v.string(), value: v.string() }))),
                    }),
                  ),
                ),
                newRoom: v.boolean(),
                showConnecting: v.boolean(),
              }),
            ),
            metrics: v.partial(
              v.object({
                reaction: v.partial(v.object({ fd: v.string(), ft: v.number(), tt: v.number() })),
                response: v.partial(
                  v.object({
                    avg: v.number(),
                    fd: v.string(),
                    ft: v.number(),
                    total: v.pipe(v.number(), v.integer()),
                    tt: v.number(),
                  }),
                ),
                v: v.partial(v.object({ lq: v.string() })),
                servedBy: v.partial(v.object({ lr: v.string() })),
              }),
            ),
            servedBy: v.partial(
              v.object({ _id: v.string(), username: v.string(), ts: v.string() }),
            ),
            waitingResponse: v.boolean(),
          }),
        ),
        newRoom: v.boolean(),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LivechatRoomClose = os
  .route({
    method: 'POST',
    path: '/api/v1/livechat/room.close',
    tags: ['Omnichannel Rooms'],
    summary: 'Close Omnichannel Room by Visitor',
    description: 'If you are a visitor, use this endpoint to close the room.',
  })
  .input(
    v.object({
      rid: v.pipe(
        v.string(),
        v.description('The room ID.'),
        v.metadata({ examples: ['XFzMqgn33DcsQkpJp'] }),
      ),
      token: v.pipe(
        v.string(),
        v.description('The visitor token.'),
        v.metadata({ examples: ['iNKE8a6k6cjbqWhWd'] }),
      ),
    }),
  )
  .output(v.partial(v.object({ rid: v.string(), comment: v.string(), success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LivechatRoomCloseByUser = os
  .route({
    method: 'POST',
    path: '/api/v1/livechat/room.closeByUser',
    tags: ['Omnichannel Rooms'],
    summary: 'Close Omnichannel Room',
    description:
      'If you are an Omnichannel user (agent, manager), use this endpoint to close the room.',
  })
  .input(
    v.object({
      rid: v.pipe(
        v.string(),
        v.description('Enter the room ID.'),
        v.metadata({ examples: ['8ceKgWvo5qT5TrCRN'] }),
      ),
      comment: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Add a description for closing the room. It is required when the [`Request comment when closing conversation`](https://docs.rocket.chat/docs/omnichannel-admins-guide) setting is enabled.',
          ),
        ),
      ),
      forceClose: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Use this parameter to forcefully close a room. Before using this parameter, make sure to enable the [`Force Close Conversation API`](https://docs.rocket.chat/v1/docs/omnichannel-admins-guide#api) setting in **Manage > Workspace > Settings > Omnichannel > API**. Exercise caution when using this parameter and reserve it for situations involving misconfigured rooms.',
          ),
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Add [tags](https://docs.rocket.chat/docs/tags).'),
        ),
      ),
      generateTranscriptPdf: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Enter whether you want to generate a conversation transcript PDF.'),
        ),
      ),
      transcriptEmail: v.optional(
        v.partial(
          v.object({
            sendToVisitor: v.pipe(
              v.boolean(),
              v.description('Enter whether you want to send the transcript to the visitor.'),
            ),
            requestData: v.partial(
              v.object({
                email: v.pipe(
                  v.string(),
                  v.description(
                    "Enter the visitor's email ID to whom you want to send the transcript.",
                  ),
                ),
                subject: v.pipe(v.string(), v.description('Enter a subject for the email.')),
              }),
            ),
          }),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatRoomJoin = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/room.join',
    tags: ['Omnichannel Rooms'],
    summary: 'Join Omnichannel Room',
    description:
      'Call this endpoint to join an Omnichannel room.\nPermission required: `view-l-room`',
  })
  .input(v.object({ roomId: v.string() }))
  .output(v.partial(v.object({ success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LivechatRoomSaveInfo = os
  .route({
    method: 'POST',
    path: '/api/v1/livechat/room.saveInfo',
    tags: ['Omnichannel Rooms'],
    summary: 'Update Omnichannel Room',
    description:
      'Edit an Omnichannel room. Update the topic, tags, and other details.\nPermission required: `view-l-room`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|5.3.0            | Added       |',
  })
  .input(
    v.partial(
      v.object({
        guestData: v.object({
          _id: v.pipe(v.string(), v.description('The guest ID.')),
          name: v.optional(v.pipe(v.string(), v.description('The name  of the guest.'))),
          email: v.optional(v.pipe(v.string(), v.description('The email of the guest.'))),
          phone: v.optional(v.pipe(v.string(), v.description('The contact of the guest. '))),
          livechatData: v.optional(
            v.pipe(v.object({}), v.description('Custom fields information.')),
          ),
        }),
        roomData: v.object({
          _id: v.pipe(v.string(), v.description('The room ID.')),
          topic: v.optional(v.pipe(v.string(), v.description('The topic of the room.'))),
          tags: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description('An array of tags to be associated with the room.'),
            ),
          ),
          priorityId: v.optional(v.pipe(v.string(), v.description('The priority ID of the room.'))),
          slaId: v.optional(v.pipe(v.string(), v.description('The SLA priority ID of the room.'))),
          livechatData: v.optional(
            v.pipe(v.object({}), v.description('Custom fields information.')),
          ),
        }),
      }),
    ),
  )
  .output(v.partial(v.object({ success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LivechatRoomForward = os
  .route({
    method: 'POST',
    path: '/api/v1/livechat/room.forward',
    tags: ['Omnichannel Rooms'],
    summary: 'Forward Omnichannel Room',
    description:
      'Use this endpoint to transfer  a chat to another department or agent. When transfering the chat to another department, you can also specify a default agent in that department to receive the chat if  an [auto-assignment routing algorithm](https://docs.rocket.chat/docs/queue-types-routing-algorithm) is enabled.\n\n### Changelog\n| Version | Description  |\n| ------- |--------------|\n| 7.10.0  | Added support for selecting a default agent when transferring chat to another department.         |',
  })
  .input(
    v.object({
      roomId: v.pipe(v.string(), v.description('The room ID.')),
      userId: v.optional(v.pipe(v.string(), v.description('The new agent ID.'))),
      departmentId: v.optional(v.pipe(v.string(), v.description('The new department ID.'))),
    }),
  )
  .output(v.partial(v.object({ success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatTransferHistoryRid = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/transfer.history/{rid}',
    tags: ['Omnichannel Rooms'],
    summary: 'Get Department Transfer History',
    description:
      'Retrieve the conversation transfer history from one department to another.\nPermission required: `view-livechat-rooms`',
  })
  .input(
    v.object({
      rid: v.string(),
      count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      sort: v.optional(v.any()),
    }),
  )
  .output(
    v.partial(
      v.object({
        history: v.array(v.object({})),
        count: v.pipe(v.number(), v.integer()),
        offset: v.pipe(v.number(), v.integer()),
        data: v.partial(
          v.object({
            history: v.array(
              v.partial(
                v.object({
                  transferredBy: v.partial(
                    v.object({
                      _id: v.string(),
                      username: v.string(),
                      name: v.string(),
                      type: v.string(),
                    }),
                  ),
                  ts: v.string(),
                  scope: v.string(),
                  previousDepartment: v.string(),
                  nextDepartment: v.partial(v.object({ _id: v.string(), name: v.string() })),
                }),
              ),
            ),
            count: v.pipe(v.number(), v.integer()),
            offset: v.pipe(v.number(), v.integer()),
            total: v.pipe(v.number(), v.integer()),
            success: v.boolean(),
          }),
        ),
        total: v.pipe(v.number(), v.integer()),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LivechatRoomSurvey = os
  .route({
    method: 'POST',
    path: '/api/v1/livechat/room.survey',
    tags: ['Omnichannel Rooms'],
    summary: 'Survey Omnichannel Room',
    description: 'Provide feedback on an Omnichannel room.',
  })
  .input(
    v.object({
      rid: v.pipe(v.string(), v.description('The room ID.')),
      token: v.pipe(v.string(), v.description('The visitor token.')),
      data: v.pipe(
        v.array(v.partial(v.object({ name: v.string(), value: v.string() }))),
        v.description('An array of object with `name` and `value` to provide feedback.'),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        rid: v.string(),
        data: v.partial(v.object({ additionalFeedback: v.string() })),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LivechatRoomOnHold = os
  .route({
    method: 'POST',
    path: '/api/v1/livechat/room.onHold',
    tags: ['Omnichannel Rooms'],
    summary: 'Put Omnichannel Room on Hold',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto"></div>\n\nPut an active conversation on hold.',
  })
  .input(v.object({ roomId: v.pipe(v.string(), v.description('Active Omnichannel room ID.')) }))
  .output(v.partial(v.object({ success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LivechatUploadRid = os
  .route({
    method: 'POST',
    path: '/api/v1/livechat/upload/{rid}',
    tags: ['Omnichannel Rooms'],
    summary: 'Upload Files to Room',
    description: 'Upload files to an Omnichannel room.',
  })
  .input(v.object({ rid: v.string() }))
  .output(
    v.partial(
      v.object({
        _id: v.string(),
        rid: v.string(),
        msg: v.string(),
        token: v.string(),
        file: v.partial(v.object({ _id: v.string(), name: v.string(), type: v.string() })),
        attachments: v.array(
          v.partial(
            v.object({
              ts: v.string(),
              title: v.string(),
              title_link: v.string(),
              title_link_download: v.boolean(),
              image_dimensions: v.partial(
                v.object({
                  width: v.pipe(v.number(), v.integer()),
                  height: v.pipe(v.number(), v.integer()),
                }),
              ),
              image_preview: v.string(),
              image_url: v.string(),
              image_type: v.string(),
              image_size: v.pipe(v.number(), v.integer()),
              type: v.string(),
              description: v.string(),
              descriptionMd: v.array(
                v.partial(
                  v.object({
                    type: v.string(),
                    value: v.array(v.partial(v.object({ type: v.string(), value: v.string() }))),
                  }),
                ),
              ),
            }),
          ),
        ),
        alias: v.string(),
        ts: v.string(),
        u: v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
        _updatedAt: v.string(),
        urls: v.array(v.object({})),
        mentions: v.array(v.object({})),
        channels: v.array(v.object({})),
        newRoom: v.boolean(),
        showConnecting: v.boolean(),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LivechatRoomRidPriority = os
  .route({
    method: 'POST',
    path: '/api/v1/livechat/room/{rid}/priority',
    tags: ['Omnichannel Rooms'],
    summary: 'Set Omnichannel Room Priority',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto"></div>\n\nSet the priority of an Omnichannel room.\n\nPermission required: `view-l-room`\n\n### Changelog\n| Version | Description  |\n| ------- |--------------|\n| 6.0.0  | Added         |',
  })
  .input(
    v.object({
      rid: v.string(),
      priorityId: v.pipe(v.string(), v.description('The ID of the priority to set.')),
    }),
  )
  .output(v.partial(v.object({ success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1LivechatRoomRidPriority = os
  .route({
    method: 'DELETE',
    path: '/api/v1/livechat/room/{rid}/priority',
    tags: ['Omnichannel Rooms'],
    summary: 'Remove Omnichannel Room Priority',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto"></div>\n\nRemove the priority set to an Omnichannel room.\n\nPermission required: `view-l-room`\n\n### Changelog\n| Version | Description  |\n| ------- |--------------|\n| 6.0.0  | Added         |',
  })
  .input(v.object({ rid: v.string() }))
  .output(v.partial(v.object({ success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LivechatRoomsRemoveAllClosedRooms = os
  .route({
    method: 'POST',
    path: '/api/v1/livechat/rooms.removeAllClosedRooms',
    tags: ['Omnichannel Rooms'],
    summary: 'Remove Closed Omnichannel Rooms',
    description:
      'Use this endpoint to remove closed Omnichannel rooms. \n\nPermission required: `remove-closed-livechat-rooms`. (On the workspace UI, go to **Manage** > **Workspace** > **Permissions**. Search for the `Remove All Closed Omnichannel Rooms` permission. By default, livechat managers and monitors have this permission.)\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | The `403` response returns `errorType: error-forbidden`.       |\n|7.11.0            | Added       |',
  })
  .output(
    v.partial(v.object({ removedRooms: v.pipe(v.number(), v.integer()), success: v.boolean() })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LivechatRoomsDelete = os
  .route({
    method: 'POST',
    path: '/api/v1/livechat/rooms.delete',
    tags: ['Omnichannel Rooms'],
    summary: 'Remove a Closed Omnichannel Room',
    description:
      'Use this endpoint to delete a specific closed Omnichannel room from the workspace. Permission required: `remove-closed-livechat-room`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|7.12.0            | Added       |',
  })
  .input(
    v.object({
      roomId: v.pipe(
        v.string(),
        v.description('Enter the ID of the closed livechat room that you want to delete.'),
        v.metadata({ examples: ['nXHYnNu38qKRRtZDi'] }),
      ),
    }),
  )
  .output(v.partial(v.object({ success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LivechatRoomResumeOnHold = os
  .route({
    method: 'POST',
    path: '/api/v1/livechat/room.resumeOnHold',
    tags: ['Omnichannel Rooms'],
    summary: 'Resume Room On-Hold',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto"></div>\n\nUse this endpoint to resume a room that was on-hold. Permission required: `view-l-room`',
  })
  .input(
    v.object({
      roomId: v.pipe(
        v.string(),
        v.description('Enter the Omnichannel room ID that you want to resume.'),
        v.metadata({ examples: ['dCBiZX3XPWyPsa6pt'] }),
      ),
    }),
  )
  .output(v.partial(v.object({ success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatRoomsFilters = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/rooms/filters',
    tags: ['Omnichannel Rooms'],
    summary: 'View Omnichannel Room Sources',
    description:
      'Use this endpoint to view the sources of the Omnichannel rooms, for example, an app or the Livechat widget. Permission required: `view-l-room`',
  })
  .output(
    v.partial(
      v.object({
        filters: v.array(
          v.partial(
            v.object({
              type: v.string(),
              id: v.string(),
              alias: v.string(),
              sidebarIcon: v.string(),
              defaultIcon: v.string(),
            }),
          ),
        ),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LivechatVisitorDepartmentTransfer = os
  .route({
    method: 'POST',
    path: '/api/v1/livechat/visitor/department.transfer',
    tags: ['Omnichannel Rooms'],
    summary: 'Visitor Transfer Room',
    description:
      'This endpoint can be used by visitors to transfer an ongoing chat to another department.',
  })
  .input(
    v.object({
      token: v.pipe(
        v.string(),
        v.description('Enter the visitor token.'),
        v.metadata({
          examples: ['2c9035b72dec31be7e9ccbb3cbd9952394ea41c1517b76c528d403c00a3fccf9'],
        }),
      ),
      rid: v.pipe(
        v.string(),
        v.description('Enter the room ID.'),
        v.metadata({ examples: ['dCBiZX3XPWyPsa6pt'] }),
      ),
      department: v.pipe(
        v.string(),
        v.description('Enter the department ID to which you want to transfer the chat.'),
        v.metadata({ examples: ['68304887113ac52640bc1ca6'] }),
      ),
    }),
  )
  .output(v.partial(v.object({ success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatDepartment = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/department',
    tags: ['Omnichannel Departments'],
    summary: 'Get List of Departments',
    description:
      'Get a list of the departments.\nAt least one of the following permissions is required:\n* `view-livechat-departments`\n* `view-l-room`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | Removed the `query` parameter.       |\n|2.2.0             | Added support to pagination    |\n|0.42.0            | Added       |',
  })
  .input(
    v.object({
      text: v.optional(v.string()),
      enabled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      showArchived: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      onlyMyDepartments: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      excludeDepartmentId: v.optional(v.string()),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      sort: v.optional(v.any()),
    }),
  )
  .output(
    v.partial(
      v.object({
        departments: v.array(
          v.partial(
            v.object({
              _id: v.string(),
              enabled: v.boolean(),
              name: v.string(),
              description: v.string(),
              showOnRegistration: v.boolean(),
              showOnOfflineForm: v.boolean(),
              requestTagBeforeClosingChat: v.boolean(),
              email: v.string(),
              chatClosingTags: v.array(v.object({})),
              offlineMessageChannelName: v.string(),
              abandonedRoomsCloseCustomMessage: v.string(),
              waitingQueueMessage: v.string(),
              departmentsAllowedToForward: v.array(v.object({})),
              fallbackForwardDepartment: v.string(),
              _updatedAt: v.string(),
              numAgents: v.pipe(v.number(), v.integer()),
              type: v.string(),
              businessHourId: v.string(),
            }),
          ),
        ),
        count: v.pipe(v.number(), v.integer()),
        offset: v.pipe(v.number(), v.integer()),
        total: v.pipe(v.number(), v.integer()),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LivechatDepartment = os
  .route({
    method: 'POST',
    path: '/api/v1/livechat/department',
    tags: ['Omnichannel Departments'],
    summary: 'Register New Department',
    description:
      'Permission required: `manage-livechat-departments`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|1.0.0           | New fields for department updated |\n|0.42.0          | Added       |',
  })
  .input(
    v.object({
      department: v.pipe(
        v.object({
          enabled: v.pipe(
            v.boolean(),
            v.description(
              'Whether you want to enable the department. The value can be boolean true or false.',
            ),
          ),
          showOnRegistration: v.pipe(
            v.boolean(),
            v.description(
              'You can let visitors choose the department they want to talk to. The option will appear to your customer in the Livechat widget. The value can be boolean true or false.',
            ),
          ),
          name: v.pipe(v.string(), v.description('The name of the department you are creating.')),
          email: v.pipe(v.string(), v.description('The email ID associated with the department.')),
          showOnOfflineForm: v.pipe(
            v.boolean(),
            v.description(
              'If you want your department to be displayed during off-business hours. The value can be boolean true or false.',
            ),
          ),
          description: v.optional(
            v.pipe(v.string(), v.description('A description of your department.')),
          ),
        }),
        v.description('The object which takes the department details.'),
      ),
      agents: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                agentId: v.pipe(
                  v.string(),
                  v.description('The agent ID that you want to assign to the department.'),
                ),
                order: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'Determines agent priority when multiple agents have the same chat count. Agents with lower order values are assigned chats before others.',
                  ),
                ),
              }),
            ),
          ),
          v.description(
            'The object with the agent details that you want to add to the department.',
          ),
        ),
      ),
      departmentUnit: v.optional(
        v.pipe(
          v.partial(
            v.object({
              _id: v.pipe(
                v.string(),
                v.description('The id of the unit to assign the department.'),
              ),
            }),
          ),
          v.description(
            'Assign the department to a [unit](https://docs.rocket.chat/docs/units).\n\n**Guidelines for assigning departments to a unit**\n- Permission required: `manage-livechat-departments`\n- If the user making the request is a [monitor](https://docs.rocket.chat/docs/monitors), they must be a supervisor of the specified unit.\n- If the user is not a monitor (such as an admin or [manager](https://docs.rocket.chat/docs/managers)), any unit can be associated to the department',
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        department: v.partial(
          v.object({
            enabled: v.boolean(),
            name: v.string(),
            numAgents: v.pipe(v.number(), v.integer()),
            showOnRegistration: v.boolean(),
            _updatedAt: v.string(),
            _id: v.string(),
          }),
        ),
        agents: v.array(
          v.partial(
            v.object({
              agentId: v.string(),
              count: v.pipe(v.number(), v.integer()),
              order: v.pipe(v.number(), v.integer()),
            }),
          ),
        ),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatDepartmentId = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/department/{_id}',
    tags: ['Omnichannel Departments'],
    summary: 'Get Department Information',
    description:
      'Get information about a specific department using the department ID.\nAt least one of the following permissions is required:\n* `view-livechat-departments`\n* `view-l-room`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|2.2.0             | Added `includeAgents` query parameter|\n|0.42.0            | Added       |',
  })
  .input(
    v.object({
      _id: v.string(),
      includeAgents: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        department: v.partial(
          v.object({
            _id: v.string(),
            enabled: v.boolean(),
            name: v.string(),
            description: v.string(),
            numAgents: v.pipe(v.number(), v.integer()),
            showOnRegistration: v.boolean(),
            _updatedAt: v.string(),
          }),
        ),
        agents: v.array(
          v.partial(
            v.object({
              _id: v.string(),
              agentId: v.string(),
              departmentId: v.string(),
              username: v.string(),
              count: v.pipe(v.number(), v.integer()),
              order: v.pipe(v.number(), v.integer()),
              _updatedAt: v.string(),
            }),
          ),
        ),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1LivechatDepartmentId = os
  .route({
    method: 'PUT',
    path: '/api/v1/livechat/department/{_id}',
    tags: ['Omnichannel Departments'],
    summary: 'Update Department',
    description:
      'Update the details of a specific department.\nPermissions required:\n* `manage-livechat-departments`\n* To add agents: `add-livechat-department-agents`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.42.0            | Added       |',
  })
  .input(
    v.object({
      _id: v.string(),
      department: v.pipe(
        v.object({
          enabled: v.pipe(
            v.boolean(),
            v.description(
              'Whether you want to enable the department. The value can be boolean true or false.',
            ),
          ),
          showOnRegistration: v.pipe(
            v.boolean(),
            v.description(
              'You can let visitors choose the department they want to talk to. The option will appear to your customer in the Livechat widget.\nThe value can be boolean true or false.',
            ),
          ),
          name: v.pipe(v.string(), v.description('The name of the department you are creating.')),
          email: v.pipe(v.string(), v.description('The email ID associated with the department.')),
          showOnOfflineForm: v.pipe(
            v.boolean(),
            v.description(
              'If you want your department to be displayed during off-business hours. The value can be boolean true or false.',
            ),
          ),
          description: v.optional(
            v.pipe(v.string(), v.description('A description of your department.')),
          ),
        }),
        v.description('The object which takes the department details.'),
      ),
      agents: v.optional(
        v.array(
          v.partial(
            v.object({
              agentId: v.pipe(
                v.string(),
                v.description('The agent ID that you want to assign to the department.'),
              ),
              count: v.string(),
              order: v.string(),
            }),
          ),
        ),
      ),
      departmentUnit: v.optional(
        v.pipe(
          v.partial(
            v.object({
              _id: v.pipe(
                v.string(),
                v.description('The id of the unit to assign the department.'),
              ),
            }),
          ),
          v.description(
            'Assign the department to a [unit](https://docs.rocket.chat/docs/units).\n\n**Guidelines for assigning departments to a unit**\n- Permission required: `manage-livechat-departments`\n- If the user making the request is a [monitor](https://docs.rocket.chat/docs/monitors), they must be a supervisor of the specified unit.\n- If the user is not a monitor (such as an admin or [manager](https://docs.rocket.chat/docs/managers)), any unit can be associated to the department.\n- Providing an empty object `({})`, undefined `({ _id: undefined})`, or null `({ _id: null})` for this parameter removes the department from the associated unit.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        department: v.partial(
          v.object({
            _id: v.string(),
            enabled: v.boolean(),
            name: v.string(),
            description: v.string(),
            numAgents: v.pipe(v.number(), v.integer()),
            showOnRegistration: v.boolean(),
            _updatedAt: v.string(),
          }),
        ),
        agents: v.array(
          v.partial(
            v.object({
              _id: v.string(),
              agentId: v.string(),
              departmentId: v.string(),
              username: v.string(),
              count: v.pipe(v.number(), v.integer()),
              order: v.pipe(v.number(), v.integer()),
              _updatedAt: v.string(),
            }),
          ),
        ),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1LivechatDepartmentId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/livechat/department/{_id}',
    tags: ['Omnichannel Departments'],
    summary: 'Remove Department',
    description:
      'At least one of the following permissions is required:\n* `manage-livechat-departments`\n* `remove-livechat-department`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.42.0            | Added       |',
  })
  .input(v.object({ _id: v.string() }))
  .output(v.partial(v.object({ success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatDepartmentAutocomplete = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/department.autocomplete',
    tags: ['Omnichannel Departments'],
    summary: 'Autocomplete Department',
    description:
      'Search for departments by name.\n\nAt least one of the following permissions is required:\n  * `view-livechat-departments`\n  * `view-l-room`\n\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Removed the `conditions` field from the `selector` parameter.       |\n| 8.8.0   | Deprecated the `conditions` field in the `selector` parameter. |',
  })
  .input(
    v.object({
      selector: v.string(),
      onlyMyDepartments: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      showArchived: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        items: v.array(v.partial(v.object({ _id: v.string(), name: v.string() }))),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatDepartmentIdAgents = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/department/{_id}/agents',
    tags: ['Omnichannel Departments'],
    summary: 'Get Agents of Department',
    description:
      'Get the agents of a specific department. At least one of the following permissions is required:\n  * `view-livechat-departments`\n  * `view-l-room`',
  })
  .input(
    v.object({
      _id: v.string(),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      sort: v.optional(v.any()),
    }),
  )
  .output(
    v.partial(
      v.object({
        agents: v.array(
          v.partial(
            v.object({
              _id: v.string(),
              agentId: v.string(),
              departmentId: v.string(),
              _updatedAt: v.string(),
              count: v.pipe(v.number(), v.integer()),
              departmentEnabled: v.boolean(),
              order: v.pipe(v.number(), v.integer()),
              username: v.string(),
            }),
          ),
        ),
        count: v.pipe(v.number(), v.integer()),
        offset: v.pipe(v.number(), v.integer()),
        total: v.pipe(v.number(), v.integer()),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LivechatDepartmentIdAgents = os
  .route({
    method: 'POST',
    path: '/api/v1/livechat/department/{_id}/agents',
    tags: ['Omnichannel Departments'],
    summary: 'Update Agents of Department',
    description:
      'Update the agents of a specific department. At least one of the following permissions is required:\n  * `add-livechat-department-agents`\n  * `manage-livechat-departments`',
  })
  .input(
    v.object({
      _id: v.string(),
      upsert: v.pipe(
        v.array(
          v.object({
            agentId: v.pipe(v.string(), v.description('The agent ID.')),
            username: v.pipe(v.string(), v.description('The user name of the agent.')),
          }),
        ),
        v.description('The object that contains the agent details.'),
      ),
      remove: v.pipe(
        v.array(v.object({})),
        v.description('The object containing the details of the agent that you want to remove.'),
      ),
    }),
  )
  .output(v.partial(v.object({ success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatDepartmentListByIds = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/department.listByIds',
    tags: ['Omnichannel Departments'],
    summary: 'Get Departments by ID',
    description:
      'Get a list of departments by department IDs. At least one of the following permissions is required:\n  * `view-livechat-departments`\n  * `view-l-room`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | Removed the `fields` parameter.       |',
  })
  .input(v.object({ ids: v.string() }))
  .output(
    v.partial(
      v.object({
        departments: v.array(
          v.partial(
            v.object({
              _id: v.string(),
              enabled: v.boolean(),
              name: v.string(),
              description: v.string(),
              showOnRegistration: v.boolean(),
              showOnOfflineForm: v.boolean(),
              requestTagBeforeClosingChat: v.boolean(),
              email: v.string(),
              chatClosingTags: v.array(v.object({})),
              offlineMessageChannelName: v.string(),
              abandonedRoomsCloseCustomMessage: v.string(),
              waitingQueueMessage: v.string(),
              departmentsAllowedToForward: v.string(),
              _updatedAt: v.string(),
              numAgents: v.pipe(v.number(), v.integer()),
              ancestors: v.array(v.string()),
              maxNumberSimultaneousChat: v.string(),
              type: v.string(),
              visitorInactivityTimeoutInSeconds: v.string(),
              parentId: v.string(),
            }),
          ),
        ),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatAnalyticsDepartmentsAmountOfChats = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/analytics/departments/amount-of-chats',
    tags: ['Omnichannel Departments'],
    summary: 'Get Number of Chats',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGives the number of chat rooms by department. Permission required: `view-livechat-manager`',
  })
  .input(
    v.object({
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      start: v.string(),
      end: v.string(),
      answered: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      departmentId: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['64181a0728384134ed600dcc'] })),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        departments: v.array(
          v.partial(v.object({ rooms: v.pipe(v.number(), v.integer()), _id: v.string() })),
        ),
        count: v.pipe(v.number(), v.integer()),
        offset: v.pipe(v.number(), v.integer()),
        total: v.pipe(v.number(), v.integer()),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatAnalyticsDepartmentsAverageServiceTime = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/analytics/departments/average-service-time',
    tags: ['Omnichannel Departments'],
    summary: 'Get Average Service Time',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nReturns average service time (in seconds) for chats by department. Permission required: `view-livechat-manager`',
  })
  .input(
    v.object({
      start: v.string(),
      end: v.string(),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      departmentId: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        departments: v.array(
          v.partial(
            v.object({
              _id: v.string(),
              averageServiceTimeInSeconds: v.pipe(v.number(), v.integer()),
            }),
          ),
        ),
        count: v.pipe(v.number(), v.integer()),
        offset: v.pipe(v.number(), v.integer()),
        total: v.pipe(v.number(), v.integer()),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatAnalyticsDepartmentsAverageChatDurationTime = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/analytics/departments/average-chat-duration-time',
    tags: ['Omnichannel Departments'],
    summary: 'Get Average Chat Duration',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nReturns the average chat duration of each department. Permission required: `view-livechat-manager`',
  })
  .input(
    v.object({
      start: v.string(),
      end: v.string(),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      departmentId: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        departments: v.array(
          v.partial(
            v.object({
              _id: v.string(),
              averageChatDurationTimeInSeconds: v.pipe(v.number(), v.integer()),
            }),
          ),
        ),
        count: v.pipe(v.number(), v.integer()),
        offset: v.pipe(v.number(), v.integer()),
        total: v.pipe(v.number(), v.integer()),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatAnalyticsDepartmentsTotalServiceTime = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/analytics/departments/total-service-time',
    tags: ['Omnichannel Departments'],
    summary: 'Get Total Service Time',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGives the total service time (in seconds) by department. Permission required: `view-livechat-manager`',
    successStatus: 206,
  })
  .input(
    v.object({
      start: v.string(),
      end: v.string(),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      departmentId: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        departments: v.array(
          v.partial(
            v.object({
              _id: v.string(),
              chats: v.pipe(v.number(), v.integer()),
              serviceTimeDuration: v.pipe(v.number(), v.integer()),
            }),
          ),
        ),
        count: v.pipe(v.number(), v.integer()),
        offset: v.pipe(v.number(), v.integer()),
        total: v.pipe(v.number(), v.integer()),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatAnalyticsDepartmentsAverageWaitingTime = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/analytics/departments/average-waiting-time',
    tags: ['Omnichannel Departments'],
    summary: 'Get Average Waiting Time',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGives the average visitor waiting time (in seconds) by department. Permission required: `view-livechat-manager`',
  })
  .input(
    v.object({
      start: v.string(),
      end: v.string(),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      departmentId: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        departments: v.array(
          v.partial(
            v.object({
              _id: v.string(),
              averageWaitingTimeInSeconds: v.pipe(v.number(), v.integer()),
            }),
          ),
        ),
        count: v.pipe(v.number(), v.integer()),
        offset: v.pipe(v.number(), v.integer()),
        total: v.pipe(v.number(), v.integer()),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatAnalyticsDepartmentsTotalTransferredChats = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/analytics/departments/total-transferred-chats',
    tags: ['Omnichannel Departments'],
    summary: 'Get Total Transferred Chats',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGives the total number of transferred chats by department. Permission required: `view-livechat-manager`',
    successStatus: 206,
  })
  .input(
    v.object({
      start: v.string(),
      end: v.string(),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      departmentId: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        departments: v.array(
          v.partial(
            v.object({
              numberOfTransferredRooms: v.pipe(v.number(), v.integer()),
              _id: v.string(),
            }),
          ),
        ),
        count: v.pipe(v.number(), v.integer()),
        offset: v.pipe(v.number(), v.integer()),
        total: v.pipe(v.number(), v.integer()),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatAnalyticsDepartmentsTotalAbandonedChats = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/analytics/departments/total-abandoned-chats',
    tags: ['Omnichannel Departments'],
    summary: 'Get Total Abandoned Chats',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGives the total number of abandoned chats (rooms) by department. Permission required: `view-livechat-manager`',
  })
  .input(
    v.object({
      start: v.string(),
      end: v.string(),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      departmentId: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        departments: v.array(
          v.partial(v.object({ abandonedRooms: v.pipe(v.number(), v.integer()), _id: v.string() })),
        ),
        count: v.pipe(v.number(), v.integer()),
        offset: v.pipe(v.number(), v.integer()),
        total: v.pipe(v.number(), v.integer()),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatAnalyticsDepartmentsPercentageAbandonedChats = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/analytics/departments/percentage-abandoned-chats',
    tags: ['Omnichannel Departments'],
    summary: 'Get Percentage of Abandoned Chats',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGives the percentage of abandoned chats per department. Permission required: `view-livechat-manager`',
  })
  .input(
    v.object({
      start: v.string(),
      end: v.string(),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      departmentId: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        departments: v.array(
          v.partial(
            v.object({
              _id: v.string(),
              percentageOfAbandonedChats: v.pipe(v.number(), v.integer()),
            }),
          ),
        ),
        count: v.pipe(v.number(), v.integer()),
        offset: v.pipe(v.number(), v.integer()),
        total: v.pipe(v.number(), v.integer()),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatDepartmentsArchived = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/departments/archived',
    tags: ['Omnichannel Departments'],
    summary: 'Get Archived Departments',
    description:
      'Get the list of archived departments in the workspace. Any of the following permissions is required: \n * `view-livechat-departments`\n * `view-l-room`',
  })
  .output(
    v.partial(
      v.object({
        departments: v.array(
          v.partial(
            v.object({
              _id: v.string(),
              enabled: v.boolean(),
              showOnRegistration: v.boolean(),
              name: v.string(),
              email: v.string(),
              showOnOfflineForm: v.boolean(),
              type: v.string(),
              _updatedAt: v.string(),
              abandonedRoomsCloseCustomMessage: v.string(),
              allowReceiveForwardOffline: v.boolean(),
              chatClosingTags: v.array(v.partial(v.object({}))),
              departmentsAllowedToForward: v.array(v.partial(v.object({}))),
              description: v.string(),
              fallbackForwardDepartment: v.string(),
              offlineMessageChannelName: v.string(),
              requestTagBeforeClosingChat: v.boolean(),
              waitingQueueMessage: v.string(),
              numAgents: v.pipe(v.number(), v.integer()),
              ancestors: v.array(v.string()),
              parentId: v.string(),
              archived: v.boolean(),
            }),
          ),
        ),
        count: v.pipe(v.number(), v.integer()),
        offset: v.pipe(v.number(), v.integer()),
        total: v.pipe(v.number(), v.integer()),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LivechatDepartmentIdArchive = os
  .route({
    method: 'POST',
    path: '/api/v1/livechat/department/{_id}/archive',
    tags: ['Omnichannel Departments'],
    summary: 'Archive a Department',
    description:
      "Use this endpoint to archive a department. If a department is no longer needed but you want to retain it for future use, you can archive it.\n\nArchiving a department also disables it and removes it from the list of departments. To view archived departments, use the <a href='https://developer.rocket.chat/apidocs/get-archived-departments' target='_blank'>Get Archived Departments</a> endpoint.\n\nPermission required: `manage-livechat-departments`",
  })
  .input(
    v.object({ _id: v.pipe(v.string(), v.metadata({ examples: ['693fc4b0ddfe6ceaf280f7f6'] })) }),
  )
  .output(v.partial(v.object({ success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LivechatDepartmentIdUnarchive = os
  .route({
    method: 'POST',
    path: '/api/v1/livechat/department/{_id}/unarchive',
    tags: ['Omnichannel Departments'],
    summary: 'Unarchive a Department',
    description:
      "Use this endpoint to unarchive a department. The department returns to the list of departments, but it stays disabled because archiving a department also disables it. To enable the department again, use the <a href='https://developer.rocket.chat/apidocs/update-department' target='_blank'>Update Department</a> endpoint and set `enabled` to `true`.\n\nPermission required: `manage-livechat-departments`",
  })
  .input(
    v.object({ _id: v.pipe(v.string(), v.metadata({ examples: ['693fc4b0ddfe6ceaf280f7f6'] })) }),
  )
  .output(v.partial(v.object({ success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatDepartmentIsDepartmentCreationAvailable = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/department/isDepartmentCreationAvailable',
    tags: ['Omnichannel Departments'],
    summary: 'Check Department Creation',
    description:
      'Use this endpoint to check whether departments can be created on the workspace. Workspaces on the Premium plans have no limit to the number of departments that can be created. On Community workspaces, only one department can be created.\n\nAny of the following permissions is required:\n * `view-livechat-departments`\n * `manage-livechat-departments`',
  })
  .output(v.partial(v.object({ isDepartmentCreationAvailable: v.boolean(), success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LivechatCustomFieldsSave = os
  .route({
    method: 'POST',
    path: '/api/v1/livechat/custom-fields.save',
    tags: ['Omnichannel Custom Fields'],
    summary: 'Create Omnichannel Custom Field',
    description:
      "Create a new Omnichannel custom field or update an existing custom field. You can refer to the <a href='https://docs.rocket.chat/docs/omnichannel-custom-fields' target='_blank'>Omnichannel Custom Fields</a> user guide for details.\n\nPermission required: `view-livechat-manager`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | The `403` response returns `errorType: error-forbidden`.       |\n|7.11.0            | Added       |",
  })
  .input(
    v.object({
      customFieldId: v.optional(
        v.pipe(
          v.string(),
          v.description('If you want to update an existing custom field, enter the `field` value.'),
          v.metadata({ examples: ['address'] }),
        ),
      ),
      customFieldData: v.pipe(
        v.partial(
          v.object({
            field: v.pipe(
              v.string(),
              v.description('Enter a value for the field.'),
              v.metadata({ examples: ['address'] }),
            ),
            label: v.pipe(
              v.string(),
              v.description('Enter a label for the field.'),
              v.metadata({ examples: ['address-line'] }),
            ),
            visibility: v.pipe(
              v.string(),
              v.description(
                'The only options are `hidden` or `visible`. When visible, the custom field is displayed in the contact or room info for agents.',
              ),
            ),
            scope: v.pipe(
              v.string(),
              v.description(
                'Set the scope of the custom field. The options are: `visitor` and `room`.\r\nRefer to the user guide for details.',
              ),
              v.metadata({ examples: ['visitor'] }),
            ),
            type: v.pipe(
              v.string(),
              v.description(
                'Set the input type of this field. The options are: `input` and `select`.',
              ),
              v.metadata({ examples: ['input'] }),
            ),
            searchable: v.pipe(
              v.boolean(),
              v.description(
                'Set whether or not searching in the Omnichannel Contact Center can be done with the custom field.',
              ),
            ),
            regexp: v.pipe(
              v.string(),
              v.description(
                'Validate the values entered for the custom field using regular expressions. For example, [a-z]. This means that the custom field only accepts lowercase letters. Any other characters will display an error message.',
              ),
              v.metadata({ examples: ['[a-z]'] }),
            ),
            required: v.pipe(
              v.boolean(),
              v.description('Set whether or not this field should be mandatory.'),
            ),
            defaultValue: v.pipe(
              v.string(),
              v.description('Enter a default value for the field.'),
              v.metadata({ examples: ['default'] }),
            ),
            options: v.pipe(
              v.string(),
              v.description(
                'If the field `type` is `select`, enter the options that users can select. The values must be comma-separated.',
              ),
              v.metadata({ examples: ['optionA, optionB'] }),
            ),
            public: v.pipe(
              v.boolean(),
              v.description(
                'If enabled, the custom field will be displayed in external applications, such as Livechat.',
              ),
            ),
          }),
        ),
        v.description('In this object, provide the custom field data.'),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        customField: v.partial(
          v.object({
            label: v.string(),
            scope: v.string(),
            visibility: v.string(),
            type: v.string(),
            searchable: v.boolean(),
            regexp: v.string(),
            required: v.boolean(),
            defaultValue: v.string(),
            options: v.string(),
            public: v.boolean(),
            _updatedAt: v.string(),
          }),
        ),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LivechatCustomField = os
  .route({
    method: 'POST',
    path: '/api/v1/livechat/custom.field',
    tags: ['Omnichannel Custom Fields'],
    summary: 'Send Custom Field Value',
    description:
      'Send the value for a custom field.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.70.0            | Added       |',
  })
  .input(
    v.object({
      token: v.pipe(v.string(), v.description('The visitor token.')),
      key: v.pipe(v.string(), v.description('The custom field.')),
      value: v.pipe(v.string(), v.description('The value you want to set for the custom field.')),
      overwrite: v.pipe(v.boolean(), v.description('Overwrite the value of the custom field.')),
    }),
  )
  .output(
    v.partial(
      v.object({
        field: v.partial(v.object({ key: v.string(), value: v.string(), overwrite: v.boolean() })),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LivechatCustomFields = os
  .route({
    method: 'POST',
    path: '/api/v1/livechat/custom.fields',
    tags: ['Omnichannel Custom Fields'],
    summary: 'Send Array of Custom Field Values',
    description:
      'Send an array of values for different custom fields.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.70.0            | Added       |',
  })
  .input(
    v.object({
      token: v.pipe(v.string(), v.description('The visitor token.')),
      customFields: v.pipe(
        v.array(
          v.object({
            key: v.pipe(v.string(), v.description('The custom field.')),
            value: v.pipe(
              v.string(),
              v.description('The value you want to set for the custom field.'),
            ),
            overwrite: v.pipe(
              v.boolean(),
              v.description('Overwrite the value of the custom field.'),
            ),
          }),
        ),
        v.description('The object in which you must enter the custom field information.'),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        fields: v.array(
          v.partial(v.object({ Key: v.string(), value: v.string(), overwrite: v.boolean() })),
        ),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatCustomFields = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/custom-fields',
    tags: ['Omnichannel Custom Fields'],
    summary: 'Get Omnichannel Custom Fields',
    description:
      'Get a list of the Omnichannel custom fields.\nPermission required: `view-l-room`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|2.2.0             | Added       |',
  })
  .input(
    v.object({
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      sort: v.optional(v.any()),
      text: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        customFields: v.array(
          v.partial(
            v.object({
              _id: v.string(),
              label: v.string(),
              scope: v.string(),
              visibility: v.string(),
              regexp: v.string(),
              searchable: v.boolean(),
              type: v.string(),
              required: v.boolean(),
              defaultValue: v.string(),
              options: v.string(),
              public: v.boolean(),
              _updatedAt: v.string(),
              id: v.string(),
            }),
          ),
        ),
        count: v.pipe(v.number(), v.integer()),
        offset: v.pipe(v.number(), v.integer()),
        total: v.pipe(v.number(), v.integer()),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatCustomFieldsId = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/custom-fields/{_id}',
    tags: ['Omnichannel Custom Fields'],
    summary: 'Get Custom Field Information',
    description:
      'Get details about a specific custom field.\nPermission required: `view-l-room`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|2.4.0             | Added       |',
  })
  .input(v.object({ _id: v.string() }))
  .output(
    v.partial(
      v.object({
        customField: v.partial(
          v.object({
            _id: v.string(),
            label: v.string(),
            scope: v.string(),
            visibility: v.string(),
            regexp: v.string(),
            searchable: v.boolean(),
            type: v.string(),
            required: v.boolean(),
            defaultValue: v.string(),
            options: v.string(),
            public: v.boolean(),
            _updatedAt: v.string(),
            id: v.string(),
          }),
        ),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LivechatCustomFieldsDelete = os
  .route({
    method: 'POST',
    path: '/api/v1/livechat/custom-fields.delete',
    tags: ['Omnichannel Custom Fields'],
    summary: 'Delete Omnichannel Custom Field',
    description:
      'Delete an Omnichannel custom field entry. Permission required: `view-livechat-manager`. (On the workspace UI, go to **Manage** > **Workspace** > **Permissions**. Search for the `View Omnichannel Manager` permission. By default, livechat managers and agents have this permission.)\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | The `403` response returns `errorType: error-forbidden`.       |\n|7.11.0            | Added       |',
  })
  .input(
    v.object({
      customFieldId: v.pipe(
        v.string(),
        v.description('Enter the custom field name that you want to delete.'),
        v.metadata({ examples: ['class'] }),
      ),
    }),
  )
  .output(v.partial(v.object({ success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LivechatPageVisited = os
  .route({
    method: 'POST',
    path: '/api/v1/livechat/page.visited',
    tags: ['Livechat Page Visited'],
    summary: 'Send Visitor Navigation History',
    description: 'Retrieves the pages your visitor navigated on your website.',
  })
  .input(
    v.object({
      token: v.pipe(v.string(), v.description('Enter the visitor token.')),
      rid: v.optional(v.pipe(v.string(), v.description('Enter the room ID.'))),
      pageInfo: v.pipe(
        v.object({
          change: v.string(),
          title: v.string(),
          location: v.object({ href: v.string() }),
        }),
        v.description('Enter the page information'),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        page: v.partial(
          v.object({
            msg: v.string(),
            navigation: v.partial(
              v.object({
                page: v.partial(
                  v.object({
                    change: v.string(),
                    title: v.string(),
                    location: v.partial(v.object({ href: v.string() })),
                  }),
                ),
                token: v.string(),
              }),
            ),
          }),
        ),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LivechatTranscript = os
  .route({
    method: 'POST',
    path: '/api/v1/livechat/transcript',
    tags: ['Omnichannel Transcript'],
    summary: 'Request Omnichannel Transcript',
    description:
      'The endpoint is used by visitors to request a transcript of their chat to be sent to their email once the conversation ends. The room must be closed before you can send a transcript.\n\nYou can also request transcripts for older conversations given that you know the older token and room ID.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.70.0             | Added       |',
  })
  .input(
    v.object({
      rid: v.pipe(v.string(), v.description('The room ID.')),
      token: v.pipe(v.string(), v.description('The visitor token.')),
      email: v.pipe(
        v.string(),
        v.description("The visitor's email ID where the transcript should be sent."),
      ),
    }),
  )
  .output(v.partial(v.object({ message: v.string(), success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LivechatTranscriptRid = os
  .route({
    method: 'POST',
    path: '/api/v1/livechat/transcript/{rid}',
    tags: ['Omnichannel Transcript'],
    summary: 'Send Omnichannel Transcript',
    description:
      'This endpoint is used by agents and managers to schedule an email transcript to be sent once the chat is closed.\nPermission required: `send-omnichannel-chat-transcript`\nThe room must be opened.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.4.0            | Added       |',
  })
  .input(
    v.object({
      rid: v.string(),
      email: v.pipe(
        v.string(),
        v.description('The email address where the transcript should be sent.'),
      ),
      subject: v.pipe(v.string(), v.description('The subject of the email.')),
    }),
  )
  .output(v.partial(v.object({ success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1LivechatTranscriptRid = os
  .route({
    method: 'DELETE',
    path: '/api/v1/livechat/transcript/{rid}',
    tags: ['Omnichannel Transcript'],
    summary: 'Delete Omnichannel Transcript',
    description:
      "This endpoint is used to cancel any transcript requests for an open room, meaning that the chat transcript won't be sent after the chat is closed. You can not use Send Omnichannel Transcript endpoint twice at a time. You must delete the previous request with this endpoint before requesting again.\nPermission required: `send-omnichannel-chat-transcript`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.4.0            | Added       |",
  })
  .input(v.object({ rid: v.string() }))
  .output(v.partial(v.object({ success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OmnichannelRidRequestTranscript = os
  .route({
    method: 'POST',
    path: '/api/v1/omnichannel/{rid}/request-transcript',
    tags: ['Omnichannel Transcript'],
    summary: 'Request PDF Transcript',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\n<a href="https://docs.rocket.chat/docs/omnichannel-conversations#conversation-transcript" target="_blank">Request a PDF transcript</a> for an Omnichannel conversation. The conversation must be closed before it can be exported.\n\nPermission required: `request-pdf-transcript`.\nOmnichannel <a href="https://docs.rocket.chat/docs/managers" target="_blank">managers</a> and <a href="https://docs.rocket.chat/docs/agents" target="_blank">agents</a> have this permission by default.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.0.0            | Added       |',
  })
  .input(v.object({ rid: v.string() }))
  .output(v.partial(v.object({ success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatAgentsAgentIdDepartments = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/agents/{agentId}/departments',
    tags: ['Omnichannel Agent Stats'],
    summary: 'Get Agent Departments',
    description:
      'Returns the departments associated with an agent.\nPermission required: `view-l-room`',
  })
  .input(v.object({ agentId: v.string() }))
  .output(
    v.partial(
      v.object({
        departments: v.array(
          v.partial(
            v.object({
              _id: v.string(),
              agentId: v.string(),
              departmentId: v.string(),
              _updatedAt: v.string(),
              count: v.pipe(v.number(), v.integer()),
              departmentEnabled: v.boolean(),
              order: v.pipe(v.number(), v.integer()),
              username: v.string(),
            }),
          ),
        ),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatAnalyticsAgentsAverageServiceTime = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/analytics/agents/average-service-time',
    tags: ['Omnichannel Agent Stats'],
    summary: 'Get Agent Average Service Time',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGives the average service time (in seconds) for each agent.\nPermission required: `view-livechat-manager`',
  })
  .input(
    v.object({
      start: v.string(),
      end: v.string(),
      count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        agents: v.array(
          v.partial(
            v.object({
              _id: v.string(),
              username: v.string(),
              averageServiceTimeInSeconds: v.pipe(v.number(), v.integer()),
            }),
          ),
        ),
        count: v.pipe(v.number(), v.integer()),
        offset: v.pipe(v.number(), v.integer()),
        total: v.pipe(v.number(), v.integer()),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatAnalyticsAgentsTotalServiceTime = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/analytics/agents/total-service-time',
    tags: ['Omnichannel Agent Stats'],
    summary: 'Get Agent Total Service Time',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGives the total service time sorted by agent.\nPermission required: `view-livechat-manager`\n\n**Service time** means how long time the agent is online and available. It does not mean how long time the agent was busy answering chats.',
  })
  .input(
    v.object({
      start: v.string(),
      end: v.string(),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        agents: v.array(
          v.partial(
            v.object({
              chats: v.pipe(v.number(), v.integer()),
              _id: v.string(),
              username: v.string(),
              serviceTimeDuration: v.pipe(v.number(), v.integer()),
            }),
          ),
        ),
        count: v.pipe(v.number(), v.integer()),
        offset: v.pipe(v.number(), v.integer()),
        total: v.pipe(v.number(), v.integer()),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatAnalyticsAgentsAvailableForServiceHistory = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/analytics/agents/available-for-service-history',
    tags: ['Omnichannel Agent Stats'],
    summary: 'Get History of Agents Available for Service',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nReturn the list of agents and their available time for the provided time frame.\nPermission required: `view-livechat-manager`',
  })
  .input(
    v.object({
      start: v.string(),
      end: v.string(),
      fullReport: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        agents: v.array(
          v.partial(
            v.object({
              serviceHistory: v.array(
                v.partial(v.object({ startedAt: v.string(), stoppedAt: v.string() })),
              ),
              availableTimeInSeconds: v.pipe(v.number(), v.integer()),
              username: v.string(),
            }),
          ),
        ),
        count: v.pipe(v.number(), v.integer()),
        offset: v.pipe(v.number(), v.integer()),
        total: v.pipe(v.number(), v.integer()),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatAppearance = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/appearance',
    tags: ['Livechat Appearance'],
    summary: 'Get Livechat Appearance',
    description:
      'Get the settings about the widget appearance.\nPermission required: `view-livechat-manager`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.4.0             | Added       |',
  })
  .output(
    v.partial(
      v.object({
        appearance: v.array(
          v.partial(
            v.object({
              _id: v.string(),
              type: v.string(),
              group: v.string(),
              public: v.boolean(),
              i18nLabel: v.string(),
              packageValue: v.boolean(),
              valueSource: v.string(),
              hidden: v.boolean(),
              blocked: v.boolean(),
              sorter: v.pipe(v.number(), v.integer()),
              i18nDescription: v.string(),
              autocomplete: v.boolean(),
              ts: v.string(),
              _updatedAt: v.string(),
              createdAt: v.string(),
              value: v.boolean(),
              secret: v.boolean(),
              section: v.string(),
              enterprise: v.boolean(),
              requiredOnWizard: v.boolean(),
              env: v.boolean(),
              enableQuery: v.string(),
              editor: v.string(),
              packageEditor: v.string(),
            }),
          ),
        ),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LivechatAppearance = os
  .route({
    method: 'POST',
    path: '/api/v1/livechat/appearance',
    tags: ['Livechat Appearance'],
    summary: 'Set Livechat Appearance',
    description:
      'Update the <a href="https://docs.rocket.chat/docs/livechat-widget-appearance" target="_blank">livechat widget appearance</a> settings.\nPermission required: `view-livechat-manager`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.4.0           | Added       |',
  })
  .input(v.array(v.object({ _id: v.string(), value: v.boolean() })))
  .output(v.partial(v.object({ success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatBusinessHours = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/business-hours',
    tags: ['Omnichannel Business Hours'],
    summary: 'Get Business Hours',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nRetrieves all the <a href=\'https://docs.rocket.chat/docs/business-hours\' target=\'_blank\'>business hours</a> attached to a workspace.\nPermission required: `view-livechat-business-hours`',
  })
  .input(
    v.object({
      name: v.optional(v.string()),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      sort: v.optional(v.any()),
    }),
  )
  .output(
    v.partial(
      v.object({
        businessHours: v.array(
          v.partial(
            v.object({
              _id: v.string(),
              name: v.string(),
              active: v.boolean(),
              type: v.string(),
              ts: v.string(),
              workHours: v.array(
                v.partial(
                  v.object({
                    day: v.string(),
                    start: v.partial(
                      v.object({
                        time: v.string(),
                        utc: v.partial(v.object({ dayOfWeek: v.string(), time: v.string() })),
                        cron: v.partial(v.object({ dayOfWeek: v.string(), time: v.string() })),
                      }),
                    ),
                    finish: v.partial(
                      v.object({
                        time: v.string(),
                        utc: v.partial(v.object({ dayOfWeek: v.string(), time: v.string() })),
                        cron: v.partial(v.object({ dayOfWeek: v.string(), time: v.string() })),
                      }),
                    ),
                    open: v.boolean(),
                  }),
                ),
              ),
              timezone: v.partial(v.object({ name: v.string(), utc: v.string() })),
              _updatedAt: v.string(),
              departmentsToApplyBusinessHour: v.string(),
            }),
          ),
        ),
        count: v.pipe(v.number(), v.integer()),
        offset: v.pipe(v.number(), v.integer()),
        total: v.pipe(v.number(), v.integer()),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatBusinessHour = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/business-hour',
    tags: ['Omnichannel Business Hours'],
    summary: 'Get Default Business Hour',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nFetches the default business hours of a workspace.\nPermission required: `view-livechat-business-hours`',
  })
  .output(
    v.partial(
      v.object({
        businessHour: v.partial(
          v.object({
            _id: v.string(),
            name: v.string(),
            active: v.boolean(),
            type: v.string(),
            ts: v.string(),
            workHours: v.array(
              v.partial(
                v.object({
                  day: v.string(),
                  start: v.partial(
                    v.object({
                      time: v.string(),
                      utc: v.partial(v.object({ dayOfWeek: v.string(), time: v.string() })),
                      cron: v.partial(v.object({ dayOfWeek: v.string(), time: v.string() })),
                    }),
                  ),
                  finish: v.partial(
                    v.object({
                      time: v.string(),
                      utc: v.partial(v.object({ dayOfWeek: v.string(), time: v.string() })),
                      cron: v.partial(v.object({ dayOfWeek: v.string(), time: v.string() })),
                    }),
                  ),
                  code: v.pipe(v.number(), v.integer()),
                  open: v.boolean(),
                }),
              ),
            ),
            timezone: v.partial(v.object({ name: v.string(), utc: v.string() })),
            _updatedAt: v.string(),
          }),
        ),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LivechatBusinessHoursRemove = os
  .route({
    method: 'POST',
    path: '/api/v1/livechat/business-hours.remove',
    tags: ['Omnichannel Business Hours'],
    summary: 'Remove Business Hour',
    description: 'Remove an Omnichannel business hour. ',
  })
  .input(
    v.object({
      _id: v.pipe(
        v.string(),
        v.description('Enter the business hour ID that you want to delete.'),
        v.metadata({ examples: ['6953aca46ff48667974be88c'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description('Enter the type of the business hour. It can be `default` or `custom`.'),
        v.metadata({ examples: ['default'] }),
      ),
    }),
  )
  .output(v.partial(v.object({ success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LivechatBusinessHoursSave = os
  .route({
    method: 'POST',
    path: '/api/v1/livechat/business-hours.save',
    tags: ['Omnichannel Business Hours'],
    summary: 'Create a Business Hour',
    description: 'Use this endpoint to create a new Omnichannel business hour.',
  })
  .input(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Enter a name for the business hour.'),
        v.metadata({ examples: ['Support Business Hour'] }),
      ),
      timezoneName: v.pipe(
        v.string(),
        v.description(
          'Enter the timezone for the business hour. You can view the list of time zones from the Business Hours settings in the workspace.',
        ),
        v.metadata({ examples: ['Asia/Bangkok'] }),
      ),
      daysOpen: v.pipe(
        v.array(
          v.pipe(v.string(), v.metadata({ examples: ['["Monday", "Tuesday", "Wednesday"]'] })),
        ),
        v.description('Enter the days of the week that the business hour will apply to.'),
      ),
      departmentsToApplyBusinessHour: v.pipe(
        v.string(),
        v.description('Enter the department ID to which the business hour must be applied.'),
        v.metadata({ examples: ['68304887113ac52640bc1ca6'] }),
      ),
      active: v.pipe(
        v.boolean(),
        v.description(
          'Enter whether or not the business hour must be active as soon as it is created.',
        ),
      ),
      type: v.pipe(
        v.string(),
        v.description('Enter the type of the business hour. It can be `default` or `custom`.'),
      ),
      workHours: v.pipe(
        v.array(
          v.object({
            day: v.pipe(
              v.string(),
              v.description('Enter the day of the week.'),
              v.metadata({ examples: ['Monday'] }),
            ),
            start: v.pipe(
              v.string(),
              v.description('Enter the start time of the business hour.'),
              v.metadata({ examples: ['08:00:00'] }),
            ),
            finish: v.pipe(
              v.string(),
              v.description('Enter the end time of the business hour.'),
              v.metadata({ examples: ['16:00:00'] }),
            ),
            open: v.pipe(
              v.optional(v.boolean(), true),
              v.description(
                'Enter whether or not this work hour is active. If you set this as `false`, the work hour will not be included in the business hour.',
              ),
            ),
          }),
        ),
        v.description(
          'Enter the work hours for each open day. Make sure to include the day you have added to the `daysOpen` parameter. Otherwise, it will not be included in the business hour.',
        ),
      ),
      _id: v.optional(
        v.pipe(
          v.string(),
          v.description('Use this parameter to update an existing business hour.'),
          v.metadata({ examples: ['668c72e86dfe572b40b90e30'] }),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatAnalyticsDashboardsConversationTotalizers = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/analytics/dashboards/conversation-totalizers',
    tags: ['Omnichannel Dashboards'],
    summary: 'Get Conversation Metrics',
    description:
      'Retrieves metrics about all conversations.\nPermission required: `view-livechat-manager`',
  })
  .input(v.object({ start: v.string(), end: v.string(), departmentId: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        totalizers: v.array(
          v.partial(v.object({ title: v.string(), value: v.pipe(v.number(), v.integer()) })),
        ),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatAnalyticsDashboardsAgentsProductivityTotalizers = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/analytics/dashboards/agents-productivity-totalizers',
    tags: ['Omnichannel Dashboards'],
    summary: 'Get Agent Service Time Metrics',
    description: 'Permission required: `view-livechat-manager`',
  })
  .input(v.object({ start: v.string(), end: v.string(), departmentId: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        totalizers: v.array(v.partial(v.object({ title: v.string(), value: v.string() }))),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatAnalyticsDashboardsChatsTotalizers = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/analytics/dashboards/chats-totalizers',
    tags: ['Omnichannel Dashboards'],
    summary: 'Get Chat Metrics',
    description:
      'Retrieves information about the chats.\nPermission required: `view-livechat-manager`',
  })
  .input(v.object({ start: v.string(), end: v.string(), departmentId: v.optional(v.string()) }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatAnalyticsDashboardsProductivityTotalizers = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/analytics/dashboards/productivity-totalizers',
    tags: ['Omnichannel Dashboards'],
    summary: 'Get Chat Metrics by Time',
    description:
      'Retrieves the average time for Livechat conversations.\nPermission required: `view-livechat-manager`',
  })
  .input(v.object({ start: v.string(), end: v.string(), departmentId: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        totalizers: v.array(v.partial(v.object({ title: v.string(), value: v.string() }))),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatAnalyticsDashboardsChartsChats = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/analytics/dashboards/charts/chats',
    tags: ['Omnichannel Dashboards'],
    summary: 'Get Chats Status',
    description:
      'Retrieves the status of chats for a specific time duration.\nPermission required: `view-livechat-manager`',
  })
  .input(v.object({ start: v.string(), end: v.string(), departmentId: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        open: v.pipe(v.number(), v.integer()),
        closed: v.pipe(v.number(), v.integer()),
        queued: v.pipe(v.number(), v.integer()),
        onhold: v.pipe(v.number(), v.integer()),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatAnalyticsDashboardsChartsChatsPerAgent = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/analytics/dashboards/charts/chats-per-agent',
    tags: ['Omnichannel Dashboards'],
    summary: 'Get Chat Status of Agents',
    description:
      'Retrieves the status of chats per agent for a specific time duration.\nPermission required: `view-livechat-manager`',
  })
  .input(v.object({ start: v.string(), end: v.string(), departmentId: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        'test.cat': v.partial(
          v.object({
            open: v.pipe(v.number(), v.integer()),
            closed: v.pipe(v.number(), v.integer()),
          }),
        ),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatAnalyticsDashboardsChartsAgentsStatus = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/analytics/dashboards/charts/agents-status',
    tags: ['Omnichannel Dashboards'],
    summary: 'Get Status of Agents',
    description:
      'Retrieves the number of agents for each status.\nPermission required: `view-livechat-manager`',
  })
  .input(v.object({ departmentId: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        _id: v.string(),
        offline: v.pipe(v.number(), v.integer()),
        away: v.pipe(v.number(), v.integer()),
        busy: v.pipe(v.number(), v.integer()),
        available: v.pipe(v.number(), v.integer()),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatAnalyticsDashboardsChartsChatsPerDepartment = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/analytics/dashboards/charts/chats-per-department',
    tags: ['Omnichannel Dashboards'],
    summary: 'Get Chats Status for Departments',
    description:
      'Retrieves the status of chats for each department.\nPermission required: `view-livechat-manager`',
  })
  .input(v.object({ start: v.string(), end: v.string(), departmentId: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        Test: v.partial(
          v.object({
            open: v.pipe(v.number(), v.integer()),
            closed: v.pipe(v.number(), v.integer()),
          }),
        ),
        Sales: v.partial(
          v.object({
            open: v.pipe(v.number(), v.integer()),
            closed: v.pipe(v.number(), v.integer()),
          }),
        ),
        Finance: v.partial(
          v.object({
            open: v.pipe(v.number(), v.integer()),
            closed: v.pipe(v.number(), v.integer()),
          }),
        ),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatAnalyticsDashboardsChartsTimings = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/analytics/dashboards/charts/timings',
    tags: ['Omnichannel Dashboards'],
    summary: 'Get Chat Times',
    description: 'Permission required: `view-livechat-manager`',
  })
  .input(v.object({ start: v.string(), end: v.string(), departmentId: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        response: v.partial(
          v.object({
            avg: v.pipe(v.number(), v.integer()),
            longest: v.pipe(v.number(), v.integer()),
          }),
        ),
        reaction: v.partial(
          v.object({
            avg: v.pipe(v.number(), v.integer()),
            longest: v.pipe(v.number(), v.integer()),
          }),
        ),
        chatDuration: v.partial(
          v.object({
            avg: v.pipe(v.number(), v.integer()),
            longest: v.pipe(v.number(), v.integer()),
          }),
        ),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatLivechatAnalyticsDashboardsChartsData = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/livechat/analytics/dashboards/charts-data',
    tags: ['Omnichannel Dashboards'],
    summary: 'Get Analytics Chart Data',
    description:
      'View the Omnichannel analytics chart data by chart name within a specific duration. On the workspace UI, you can access this feature by going to `Manage` > `Omnichannel` > `Analytics`.\n\nPermission required: `view-livechat-manager`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | The `403` response returns `errorType: error-forbidden`.       |\n|7.11.0            | Added       |',
    successDescription:
      'OK\r\nIn the response, the `dataLabels` array is a list of dates within the specified date range. The `dataPoints` array refers to the chart analytics for the corresponding dates and the chart label.',
  })
  .input(
    v.object({
      start: v.pipe(v.string(), v.metadata({ examples: ['2025-01-01'] })),
      end: v.pipe(v.string(), v.metadata({ examples: ['2025-10-01'] })),
      chartName: v.pipe(v.string(), v.metadata({ examples: ['Total_conversations'] })),
      departmentId: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['64181a0728384134ed600dcc'] })),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        chartLabel: v.string(),
        dataLabels: v.array(v.string()),
        dataPoints: v.array(v.pipe(v.number(), v.integer())),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatInquiriesList = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/inquiries.list',
    tags: ['Omnichannel Inquiries'],
    summary: 'Get Inquiries List',
    description:
      "Lists all open inquiries. An incoming chat that has not yet been taken by the agent is called an inquiry. After it's been taken by the agent it is referred to as room.\nPermission required: `view-livechat-manager`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|1.2.0            | Added       |",
  })
  .input(
    v.object({
      department: v.optional(v.string()),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      sort: v.optional(v.any()),
    }),
  )
  .output(
    v.partial(
      v.object({
        inquiries: v.array(
          v.partial(
            v.object({
              _id: v.string(),
              rid: v.string(),
              name: v.string(),
              ts: v.string(),
              status: v.string(),
            }),
          ),
        ),
        offset: v.pipe(v.number(), v.integer()),
        count: v.pipe(v.number(), v.integer()),
        total: v.pipe(v.number(), v.integer()),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LivechatInquiriesTake = os
  .route({
    method: 'POST',
    path: '/api/v1/livechat/inquiries.take',
    tags: ['Omnichannel Inquiries'],
    summary: 'Take Inquiry',
    description:
      'Join an open inquiry.\nPermission required: `view-l-room`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|1.2.0            | Added       |',
  })
  .input(
    v.object({
      inquiryId: v.pipe(v.string(), v.description('The inquiry ID.')),
      userId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The user's (agent) ID who is taking the inquiry. The user must have `view-l-room` permission.",
          ),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatInquiriesQueuedForUser = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/inquiries.queuedForUser',
    tags: ['Omnichannel Inquiries'],
    summary: 'List Queued User Inquiries',
    description:
      'Permission required: `view-l-room`\nThe `livechat/inquiries.queued` endpoint has been removed from 7.0. Use this endpoint instead.',
  })
  .input(
    v.object({
      department: v.optional(v.string()),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      sort: v.optional(v.any()),
    }),
  )
  .output(
    v.partial(
      v.object({
        inquiries: v.array(
          v.partial(
            v.object({
              _id: v.string(),
              rid: v.string(),
              name: v.string(),
              ts: v.string(),
              department: v.string(),
              message: v.string(),
              status: v.string(),
              v: v.partial(
                v.object({
                  _id: v.string(),
                  username: v.string(),
                  token: v.string(),
                  status: v.string(),
                }),
              ),
              t: v.string(),
              queueOrder: v.pipe(v.number(), v.integer()),
              estimatedWaitingTimeQueue: v.pipe(v.number(), v.integer()),
              estimatedServiceTimeAt: v.string(),
              _updatedAt: v.string(),
            }),
          ),
        ),
        count: v.pipe(v.number(), v.integer()),
        offset: v.pipe(v.number(), v.integer()),
        total: v.pipe(v.number(), v.integer()),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatInquiriesGetOne = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/inquiries.getOne',
    tags: ['Omnichannel Inquiries'],
    summary: 'Get Inquiry by Room',
    description:
      'Permission required: `view-l-room`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|2.4.0            | Added       |',
  })
  .input(v.object({ roomId: v.string() }))
  .output(
    v.partial(
      v.object({
        inquiry: v.partial(
          v.object({
            _id: v.string(),
            rid: v.string(),
            name: v.string(),
            ts: v.string(),
            message: v.string(),
            status: v.string(),
            v: v.partial(
              v.object({
                _id: v.string(),
                username: v.string(),
                token: v.string(),
                status: v.string(),
                activity: v.array(v.string()),
              }),
            ),
            t: v.string(),
            priorityWeight: v.pipe(v.number(), v.integer()),
            estimatedWaitingTimeQueue: v.pipe(v.number(), v.integer()),
            source: v.partial(v.object({ type: v.string() })),
            _updatedAt: v.string(),
            lastMessage: v.partial(
              v.object({
                _id: v.string(),
                rid: v.string(),
                msg: v.string(),
                ts: v.string(),
                u: v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
                _updatedAt: v.string(),
                urls: v.array(v.object({})),
                mentions: v.array(v.object({})),
                channels: v.array(v.object({})),
                md: v.array(
                  v.partial(
                    v.object({
                      type: v.string(),
                      value: v.array(v.partial(v.object({ type: v.string(), value: v.string() }))),
                    }),
                  ),
                ),
              }),
            ),
            takenAt: v.string(),
          }),
        ),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1LivechatInquirySetSLA = os
  .route({
    method: 'PUT',
    path: '/api/v1/livechat/inquiry.setSLA',
    tags: ['Omnichannel Inquiries'],
    summary: 'Set SLA Policy to Inquiry',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nSet <a href="https://docs.rocket.chat/docs/sla-policies" target="_blank">SLA policy</a> to an inquiry. You can only set the policy for an inquiry that has not been taken by an agent.\n\nAt least one of the following permissions is required:\n* `view-l-room`\n* `manage-livechat-sla`\n\n### Changelog\n| Version | Description  |\n| ------- |--------------|\n| 5.0.0  | Added         |',
  })
  .input(
    v.object({
      roomId: v.pipe(v.string(), v.description('The room ID.')),
      sla: v.pipe(v.string(), v.description('Name or ID of the SLA policy.')),
    }),
  )
  .output(v.partial(v.object({ success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LivechatInquiriesReturnAsInquiry = os
  .route({
    method: 'POST',
    path: '/api/v1/livechat/inquiries.returnAsInquiry',
    tags: ['Omnichannel Inquiries'],
    summary: 'Move Chat to Inquiry',
    description:
      'This endpoint is used to move an open chat to the queue. Permission required: `view-l-room`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|7.12.0            | Added       |',
  })
  .input(
    v.object({
      roomId: v.pipe(
        v.string(),
        v.description('Enter the room ID that you want to return to the queue.'),
      ),
      departmentId: v.optional(
        v.pipe(v.string(), v.description('Enter the department ID that the chat is part of.')),
      ),
    }),
  )
  .output(v.partial(v.object({ result: v.boolean(), success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatIntegrationsSettings = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/integrations.settings',
    tags: ['Livechat'],
    summary: 'Get Livechat Integrations',
    description:
      'Retrieves a list of integration settings.\nPermission required: `view-livechat-manager`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|2.2.0             | Added       |',
  })
  .output(
    v.partial(
      v.object({
        settings: v.array(
          v.partial(
            v.object({
              _id: v.string(),
              _updatedAt: v.string(),
              autocomplete: v.boolean(),
              blocked: v.boolean(),
              createdAt: v.string(),
              group: v.string(),
              hidden: v.boolean(),
              i18nDescription: v.string(),
              i18nLabel: v.string(),
              packageValue: v.string(),
              secret: v.boolean(),
              section: v.string(),
              sorter: v.pipe(v.number(), v.integer()),
              ts: v.string(),
              type: v.string(),
              value: v.string(),
              valueSource: v.string(),
              meteorSettingsValue: v.string(),
            }),
          ),
        ),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatQueue = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/queue',
    tags: ['Livechat'],
    summary: 'Get Livechat Queue',
    description:
      'Permission required: `view-l-room`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|2.4.0             | Added       |',
  })
  .input(
    v.object({
      departmentId: v.optional(v.string()),
      agentId: v.optional(v.string()),
      includeOfflineAgents: v.optional(v.string()),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      sort: v.optional(v.any()),
    }),
  )
  .output(
    v.partial(
      v.object({
        queue: v.array(
          v.partial(
            v.object({
              chats: v.pipe(v.number(), v.integer()),
              user: v.partial(
                v.object({ _id: v.string(), username: v.string(), status: v.string() }),
              ),
              department: v.partial(v.object({ _id: v.string(), name: v.string() })),
            }),
          ),
        ),
        count: v.pipe(v.number(), v.integer()),
        offset: v.pipe(v.number(), v.integer()),
        total: v.pipe(v.number(), v.integer()),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LivechatSmsIncomingService = os
  .route({
    method: 'POST',
    path: '/api/v1/livechat/sms-incoming/{service}',
    tags: ['Livechat'],
    summary: 'Livechat SMS Incoming (Twilio)',
    description:
      'Receive SMS.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.42.0            | Added      |',
  })
  .input(
    v.object({
      service: v.string(),
      From: v.optional(v.string()),
      To: v.optional(v.string()),
      Body: v.optional(v.string()),
      ToCountry: v.optional(v.string()),
      ToState: v.optional(v.string()),
      ToCity: v.optional(v.string()),
      ToZip: v.optional(v.string()),
      FromCountry: v.optional(v.string()),
      FromState: v.optional(v.string()),
      FromCity: v.optional(v.string()),
      FromZip: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatConfigRouting = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/config/routing',
    tags: ['Livechat'],
    summary: 'Get Livechat Routing Configuration',
    description:
      'This endpoint returns the livechat routing configuration. It is called automatically when logging into the application to make the Omnichannel/livechat features available in the client.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|7.11.0            | Added       |\n           ',
    successDescription:
      'OK\r\nThe parameters in the response indicate whether the specific livechat setting in the workspace is enabled or not.',
  })
  .output(
    v.partial(
      v.object({
        config: v.partial(
          v.object({
            previewRoom: v.boolean(),
            showConnecting: v.boolean(),
            showQueue: v.boolean(),
            showQueueLink: v.boolean(),
            returnQueue: v.boolean(),
            enableTriggerAction: v.boolean(),
            autoAssignAgent: v.boolean(),
          }),
        ),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatTriggers = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/triggers',
    tags: ['Livechat Triggers'],
    summary: 'Get List of Livechat Triggers',
    description:
      'Permission required: `view-livechat-manager`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|2.2.0             | Added       |',
  })
  .input(
    v.object({
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      sort: v.optional(v.any()),
    }),
  )
  .output(
    v.partial(
      v.object({
        triggers: v.array(
          v.partial(
            v.object({
              _id: v.string(),
              name: v.string(),
              description: v.string(),
              enabled: v.boolean(),
              runOnce: v.boolean(),
              conditions: v.array(v.partial(v.object({ name: v.string(), value: v.string() }))),
              actions: v.array(
                v.partial(
                  v.object({
                    name: v.string(),
                    params: v.partial(v.object({ sender: v.string(), msg: v.string() })),
                  }),
                ),
              ),
              _updatedAt: v.string(),
            }),
          ),
        ),
        count: v.pipe(v.number(), v.integer()),
        offset: v.pipe(v.number(), v.integer()),
        total: v.pipe(v.number(), v.integer()),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LivechatTriggers = os
  .route({
    method: 'POST',
    path: '/api/v1/livechat/triggers',
    tags: ['Livechat Triggers'],
    summary: 'Create or Update Livechat Triggers',
    description:
      'Permission required: `view-livechat-manager`\n\nSee the <a href="https://docs.rocket.chat/docs/livechat-triggers" target="_blank">Livechat Triggers</a> guide for more information.',
  })
  .input(
    v.object({
      _id: v.optional(
        v.pipe(
          v.string(),
          v.description('If you want to update a trigger, enter the trigger ID.'),
          v.metadata({ examples: ['65fa8f42482d68e364'] }),
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('Enter a name for the trigger.'),
        v.metadata({ examples: ['test-trigger'] }),
      ),
      description: v.pipe(
        v.string(),
        v.description('Enter a description for the trigger.'),
        v.metadata({ examples: ['Test trigger with the endpoint.'] }),
      ),
      enabled: v.pipe(
        v.optional(v.boolean(), true),
        v.description('Whether the trigger is enabled for use or not.'),
      ),
      runOnce: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Whether the trigger will be run only once for each visitor.'),
      ),
      conditions: v.pipe(
        v.array(
          v.partial(
            v.object({
              name: v.pipe(
                v.string(),
                v.description(
                  'The condition that should take place for the trigger to execute. The possible values are:\n* `time-on-site`: The amount of time a visitor is on the site.\n* `page-url`: The site URL that a visitor visits.\n* `chat-opened-by-visitor`: The chat is opened by the visitor.\n* `after-guest-registration`: The guest is registered to the chat.',
                ),
              ),
              value: v.pipe(
                v.union([v.number(), v.string()]),
                v.description(
                  'Enter the value of the `page-url` (string) or the `time-on-site`, in seconds (number). Otherwise, you can enter `null`.',
                ),
              ),
            }),
          ),
        ),
        v.description('Enter the conditions for the trigger to execute.'),
      ),
      actions: v.pipe(
        v.array(
          v.partial(
            v.object({
              name: v.pipe(
                v.string(),
                v.description(
                  'The name of the trigger action that takes place. The possible values are:\r\n* `send-message`: A message is sent to the visitor.\r\n* `use-external-service`: An external service is used for the trigger action.',
                ),
              ),
              params: v.pipe(
                v.partial(
                  v.object({
                    sender: v.pipe(
                      v.string(),
                      v.description(
                        'The sender of the trigger action. The possible values are:\r\n* `queue`: Impersonate the next available agent in the queue.\r\n* `custom`: Use a specific agent or bot.',
                      ),
                    ),
                    name: v.pipe(
                      v.string(),
                      v.description(
                        'Enter the name of the agent or bot that you want to use, if the `sender` is `custom`.',
                      ),
                    ),
                    msg: v.pipe(
                      v.string(),
                      v.description(
                        'Enter a message for the visitor, if the action `name` is `send-message`.',
                      ),
                    ),
                    serviceUrl: v.pipe(
                      v.string(),
                      v.description(
                        'Enter the external service URL you want to use, if the action `name` is `use-external-service`.',
                      ),
                      v.metadata({ examples: ['http://localhost:3000/api/vX'] }),
                    ),
                    serviceTimeout: v.pipe(
                      v.number(),
                      v.description(
                        'Enter the service timeout value, in seconds, if the action `name` is `use-external-service`.',
                      ),
                      v.metadata({ examples: [5000] }),
                    ),
                    serviceFallbackMessage: v.pipe(
                      v.string(),
                      v.description(
                        'Enter a message when the service is not accessible, if the action `name` is `use-external-service`.',
                      ),
                      v.metadata({ examples: ['Were sorry, we cannot complete your request'] }),
                    ),
                  }),
                ),
                v.description('Enter the parameter values for the trigger action.'),
              ),
            }),
          ),
        ),
        v.description('The actions that take place once the trigger is executed.'),
      ),
    }),
  )
  .output(v.partial(v.object({ success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatTriggersId = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/triggers/{_id}',
    tags: ['Livechat Triggers'],
    summary: 'Get Livechat Trigger',
    description:
      'Get the details about a specific trigger.\nPermission required: `view-livechat-manager`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|2.2.0             | Added       |',
  })
  .input(v.object({ _id: v.string() }))
  .output(
    v.partial(
      v.object({
        trigger: v.partial(
          v.object({
            _id: v.string(),
            name: v.string(),
            description: v.string(),
            enabled: v.boolean(),
            runOnce: v.boolean(),
            conditions: v.array(v.partial(v.object({ name: v.string(), value: v.string() }))),
            actions: v.array(
              v.partial(
                v.object({
                  name: v.string(),
                  params: v.partial(v.object({ sender: v.string(), msg: v.string() })),
                }),
              ),
            ),
            _updatedAt: v.string(),
          }),
        ),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1LivechatTriggersId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/livechat/triggers/{_id}',
    tags: ['Livechat Triggers'],
    summary: 'Delete a trigger',
    description: 'Permission required: `view-livechat-manager`',
  })
  .input(v.object({ _id: v.string() }))
  .output(v.partial(v.object({ success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LivechatTriggersExternalServiceTest = os
  .route({
    method: 'POST',
    path: '/api/v1/livechat/triggers/external-service/test',
    tags: ['Livechat Triggers'],
    summary: 'Test Trigger with External Service',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nTest your Livechat trigger setup with external service using this endpoint. Make sure that you have created the <a href=\'https://docs.rocket.chat/docs/livechat-triggers\' target=\'_blank\'>trigger</a>. Permission required: `view-livechat-manager`. Rate limit applies: 15 requests per 60000 milliseconds.',
    successDescription:
      'OK\n\nRocket.Chat sends a request to the webhook containing a payload of the visitor metadata. The webhook returns the response as demonstrated in this example.',
  })
  .input(
    v.object({
      webhookUrl: v.pipe(
        v.string(),
        v.description('Enter the external webhook URL.'),
        v.metadata({ examples: ['https://webhook.site/2f5df6a1-592c-4d9f-8f36-ab15ca3caf23'] }),
      ),
      timeout: v.pipe(
        v.string(),
        v.description(
          'Enter the time in milliseconds to wait for the external service to respond before cancelling the request.',
        ),
        v.metadata({ examples: ['10000'] }),
      ),
      fallbackMessage: v.pipe(
        v.optional(v.string(), 'Request timeout'),
        v.description('Enter the message to send after the timeout ends.'),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        triggerId: v.string(),
        response: v.partial(
          v.object({
            statusCode: v.pipe(v.number(), v.integer()),
            contents: v.array(
              v.partial(v.object({ msg: v.string(), order: v.pipe(v.number(), v.integer()) })),
            ),
          }),
        ),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatMonitors = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/monitors',
    tags: ['Omnichannel Monitors'],
    summary: 'Get List of Monitors',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nRetrieves a list of <a href=\'https://docs.rocket.chat/docs/monitors\' target=\'_blank\'>monitors</a>.\nPermission required: `manage-livechat-monitors`',
  })
  .input(
    v.object({
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      sort: v.optional(v.any()),
      text: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        monitors: v.array(
          v.partial(
            v.object({
              _id: v.string(),
              username: v.string(),
              emails: v.array(v.partial(v.object({ address: v.string(), verified: v.boolean() }))),
              status: v.string(),
              name: v.string(),
              statusLivechat: v.string(),
            }),
          ),
        ),
        count: v.pipe(v.number(), v.integer()),
        offset: v.pipe(v.number(), v.integer()),
        total: v.pipe(v.number(), v.integer()),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatMonitorsUsername = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/monitors/{username}',
    tags: ['Omnichannel Monitors'],
    summary: 'Get a Monitor',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGet details of a specific monitor.\nPermission required: `manage-livechat-monitors`',
  })
  .input(v.object({ username: v.string() }))
  .output(
    v.partial(
      v.object({
        _id: v.string(),
        username: v.string(),
        emails: v.array(v.partial(v.object({ address: v.string(), verified: v.boolean() }))),
        status: v.string(),
        name: v.string(),
        statusLivechat: v.string(),
        livechat: v.partial(v.object({ maxNumberSimultaneousChat: v.string() })),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LivechatMonitorsDelete = os
  .route({
    method: 'POST',
    path: '/api/v1/livechat/monitors.delete',
    tags: ['Omnichannel Monitors'],
    summary: 'Delete a Monitor',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nDelete an Omnichannel monitor. Permission required: `manage-livechat-monitors`',
  })
  .input(
    v.object({
      username: v.pipe(
        v.string(),
        v.description('Enter the username that you want to remove as the monitor.'),
        v.metadata({ examples: ['test.user'] }),
      ),
    }),
  )
  .output(v.partial(v.object({ success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LivechatMonitorsCreate = os
  .route({
    method: 'POST',
    path: '/api/v1/livechat/monitors.create',
    tags: ['Omnichannel Monitors'],
    summary: 'Create a Monitor',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nAdd a user as monitor. Permission required: `manage-livechat-monitors`',
  })
  .input(
    v.object({
      username: v.pipe(
        v.string(),
        v.description('Enter the username that you want to add as monitor.'),
        v.metadata({ examples: ['test.user'] }),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        _id: v.string(),
        username: v.string(),
        roles: v.array(v.string()),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatPriorities = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/priorities',
    tags: ['Omnichannel Priorities'],
    summary: 'Get List of Priorities',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nRetrieves list of existing <a href=\'https://docs.rocket.chat/docs/priorities\' target=\'_blank\'>priorities</a>. At least one of the following permissions is required:\n  * `manage-livechat-priorities`\n  * `view-l-room`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|6.0.0         | Added       |',
  })
  .input(
    v.object({
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      sort: v.optional(v.any()),
      text: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        priorities: v.array(
          v.partial(
            v.object({
              _id: v.string(),
              i18n: v.string(),
              sortItem: v.pipe(v.number(), v.integer()),
              dirty: v.boolean(),
            }),
          ),
        ),
        count: v.pipe(v.number(), v.integer()),
        offset: v.pipe(v.number(), v.integer()),
        total: v.pipe(v.number(), v.integer()),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatPrioritiesPriorityId = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/priorities/{priorityId}',
    tags: ['Omnichannel Priorities'],
    summary: 'Get a Priority',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGet details of a specific priority.\nAt least one of the following permissions is required:\n  * `manage-livechat-priorities`\n  * `view-l-room`\n\n### Changelog\n| Version | Description  |\n| ------- |--------------|\n| 6.0.0  | Added         |',
  })
  .input(v.object({ priorityId: v.string() }))
  .output(
    v.partial(
      v.object({
        _id: v.string(),
        i18n: v.string(),
        sortItem: v.pipe(v.number(), v.integer()),
        dirty: v.boolean(),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1LivechatPrioritiesPriorityId = os
  .route({
    method: 'PUT',
    path: '/api/v1/livechat/priorities/{priorityId}',
    tags: ['Omnichannel Priorities'],
    summary: 'Update Priority',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nUpdate an existing priority.\nPermission required: `manage-livechat-priorities`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|6.0.0         | Added       |',
  })
  .input(
    v.object({
      priorityId: v.string(),
      name: v.pipe(v.string(), v.description('The name of the priority.')),
    }),
  )
  .output(v.partial(v.object({ success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatPrioritiesReset = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/priorities.reset',
    tags: ['Omnichannel Priorities'],
    summary: 'Check Priority Reset',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nUse this endpoint to check whether or not you can reset the priorities or not. You cannot reset priorities if the values are already in the default state. Once you edit the priorities, you get the option to reset them. Permission required: `manage-livechat-priorities`',
  })
  .output(v.partial(v.object({ reset: v.boolean(), success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LivechatPrioritiesReset = os
  .route({
    method: 'POST',
    path: '/api/v1/livechat/priorities.reset',
    tags: ['Omnichannel Priorities'],
    summary: 'Reset Priorities',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nThis endpoint resets all priorities back to default.\nPermission required: `manage-livechat-priorities`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|6.0.0         | Added       |',
  })
  .output(v.partial(v.object({ success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatTags = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/tags',
    tags: ['Omnichannel Tags'],
    summary: 'Get List of Tags',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nRetrieves list of <a href=\'https://docs.rocket.chat/docs/tags\' target=\'_blank\'>tags</a>. Here are some important details to note when retrieving tags:\n- By default, only tags not linked to any department are returned.\n- To retrieve all tags in the workspace, set the `viewAll` parameter to `true`.\n- If a `department` is specified, the response includes both the tags associated with that department and those not linked to any department.\n\nAt least one of the following permissions is required:\n  * `view-l-room`\n  * `manage-livechat-tags`',
  })
  .input(
    v.object({
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      text: v.optional(v.string()),
      department: v.optional(v.string()),
      viewAll: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      sort: v.optional(v.any()),
    }),
  )
  .output(
    v.partial(
      v.object({
        tags: v.array(
          v.partial(
            v.object({
              _id: v.string(),
              name: v.string(),
              numDepartments: v.pipe(v.number(), v.integer()),
              departments: v.array(v.string()),
              _updatedAt: v.string(),
              description: v.string(),
            }),
          ),
        ),
        count: v.pipe(v.number(), v.integer()),
        offset: v.pipe(v.number(), v.integer()),
        total: v.pipe(v.number(), v.integer()),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatTagsTagId = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/tags/{tagId}',
    tags: ['Omnichannel Tags'],
    summary: 'Get a Tag',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nAt least one of the following permissions is required:\n  * `view-l-room`\n  * `manage-livechat-tags`',
  })
  .input(v.object({ tagId: v.string() }))
  .output(
    v.partial(
      v.object({
        _id: v.string(),
        name: v.string(),
        numDepartments: v.pipe(v.number(), v.integer()),
        departments: v.array(v.string()),
        _updatedAt: v.string(),
        description: v.string(),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LivechatTagsDelete = os
  .route({
    method: 'POST',
    path: '/api/v1/livechat/tags.delete',
    tags: ['Omnichannel Tags'],
    summary: 'Delete a tag',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nThis endpoint is used to delete an Omnichannel tag from the workspace. Permission required: `manage-livechat-tags`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|7.12.0         | Added       |',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('Enter the tag ID that you want to delete.'),
        v.metadata({ examples: ['682223ba30c9c71254e46012'] }),
      ),
    }),
  )
  .output(v.partial(v.object({ success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LivechatTagsSave = os
  .route({
    method: 'POST',
    path: '/api/v1/livechat/tags.save',
    tags: ['Omnichannel Tags'],
    summary: 'Create a Tag',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto"></div>\n\nUse this endpoint to create an Omnichannel tag. Permission required: `manage-livechat-tags`',
  })
  .input(
    v.object({
      tagData: v.partial(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('Enter a name for the tag.'),
            v.metadata({ examples: ['Support'] }),
          ),
          description: v.pipe(
            v.string(),
            v.description("Enter the tag's description."),
            v.metadata({ examples: ['Tag for support team'] }),
          ),
        }),
      ),
      tagDepartments: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['["68304887113ac52640bc1ca6"]'] }))),
          v.description('Enter the department IDs that can use this tag.'),
        ),
      ),
      _id: v.optional(
        v.pipe(
          v.string(),
          v.description('Use this parameter to update an existing tag.'),
          v.metadata({ examples: ['69536b596ff48667974be868'] }),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        name: v.string(),
        description: v.string(),
        numDepartments: v.pipe(v.number(), v.integer()),
        departments: v.array(v.string()),
        _id: v.string(),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatUnits = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/units',
    tags: ['Omnichannel Units'],
    summary: 'Get List of Units',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nPermission required: `manage-livechat-units`',
  })
  .input(
    v.object({
      text: v.optional(v.string()),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      sort: v.optional(v.any()),
    }),
  )
  .output(
    v.partial(
      v.object({
        units: v.array(
          v.partial(
            v.object({
              _id: v.string(),
              name: v.string(),
              visibility: v.string(),
              type: v.string(),
              numMonitors: v.pipe(v.number(), v.integer()),
              numDepartments: v.pipe(v.number(), v.integer()),
              _updatedAt: v.string(),
            }),
          ),
        ),
        count: v.pipe(v.number(), v.integer()),
        offset: v.pipe(v.number(), v.integer()),
        total: v.pipe(v.number(), v.integer()),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LivechatUnits = os
  .route({
    method: 'POST',
    path: '/api/v1/livechat/units',
    tags: ['Omnichannel Units'],
    summary: 'Create Unit',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nCreate a <a href=\'https://docs.rocket.chat/docs/units\' target=\'_blank\'>unit</a> to group departments. Permission required: `manage-livechat-units`\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|9.1.0         | Unknown top-level and `unitData` fields return `400`. Validation error messages changed. |\n|4.2.0         | Added       |',
  })
  .input(
    v.object({
      unitData: v.pipe(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('The name of the unit that you are creating.'),
            v.metadata({ examples: ['unitxx2'] }),
          ),
          visibility: v.pipe(
            v.string(),
            v.description('The visibility of the unit. For example, `public` or `private`.'),
          ),
        }),
        v.description('The object containing the unit information.'),
      ),
      unitMonitors: v.pipe(
        v.array(
          v.object({
            monitorId: v.pipe(
              v.string(),
              v.description('The monitor ID that you want to add to the unit.'),
              v.metadata({ examples: ['GT67Tv6x5p5y5xZWN'] }),
            ),
            username: v.pipe(
              v.string(),
              v.description('The user name of the monitor.'),
              v.metadata({ examples: ['testerio'] }),
            ),
          }),
        ),
        v.description('The object containing the unit monitors information.'),
      ),
      unitDepartments: v.pipe(
        v.array(
          v.object({
            departmentId: v.pipe(
              v.string(),
              v.description('The department ID that you want to add to the unit.'),
              v.metadata({ examples: ['CgM4vfNNtj8t4QEMd'] }),
            ),
          }),
        ),
        v.description('The object containing the department information.'),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        name: v.string(),
        visibility: v.string(),
        type: v.string(),
        numMonitors: v.pipe(v.number(), v.integer()),
        numDepartments: v.pipe(v.number(), v.integer()),
        _updatedAt: v.string(),
        _id: v.string(),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatUnitsId = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/units/{id}',
    tags: ['Omnichannel Units'],
    summary: 'Get a Unit',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGet details of a specific unit.\n\nPermission required: `manage-livechat-units`',
  })
  .input(v.object({ id: v.string() }))
  .output(
    v.partial(
      v.object({
        _id: v.string(),
        name: v.string(),
        visibility: v.string(),
        type: v.string(),
        numMonitors: v.pipe(v.number(), v.integer()),
        numDepartments: v.pipe(v.number(), v.integer()),
        _updatedAt: v.string(),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LivechatUnitsId = os
  .route({
    method: 'POST',
    path: '/api/v1/livechat/units/{id}',
    tags: ['Omnichannel Units'],
    summary: 'Update Unit',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nPermission required: `manage-livechat-units`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|9.1.0         | Unknown top-level body fields return `400`. Validation error messages changed. |\n|4.2.0         | Added       |',
  })
  .input(
    v.object({
      id: v.string(),
      unitData: v.pipe(
        v.object({
          name: v.pipe(v.string(), v.description('The name of the unit that you are creating.')),
          visibility: v.pipe(
            v.string(),
            v.description('The visibility of the unit. For example, `public` or `private`.'),
          ),
        }),
        v.description('The object containing the unit data.'),
      ),
      unitMonitors: v.pipe(
        v.array(
          v.object({
            monitorId: v.pipe(
              v.string(),
              v.description('The monitor ID that you want to add to the unit.'),
            ),
            username: v.pipe(v.string(), v.description('The user name of the monitor.')),
          }),
        ),
        v.description('The object containing the unit monitors information.'),
      ),
      unitDepartments: v.pipe(
        v.array(
          v.object({
            departmentId: v.pipe(
              v.string(),
              v.description('The department ID that you want to add to the unit.'),
            ),
          }),
        ),
        v.description('The object containing the department information.'),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        name: v.string(),
        visibility: v.string(),
        type: v.string(),
        numMonitors: v.pipe(v.number(), v.integer()),
        numDepartments: v.pipe(v.number(), v.integer()),
        _updatedAt: v.string(),
        _id: v.string(),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1LivechatUnitsId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/livechat/units/{id}',
    tags: ['Omnichannel Units'],
    summary: 'Delete a Unit',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nPermission required: `manage-livechat-units`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|4.2.0         | Added       |',
  })
  .input(v.object({ id: v.string() }))
  .output(v.partial(v.object({ success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatUnitsUnitIdMonitors = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/units/{unitId}/monitors',
    tags: ['Omnichannel Units'],
    summary: 'Get List of Unit Monitors',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGet the list of monitors associated with a specific unit.\n\nPermission required: `manage-livechat-units`',
  })
  .input(v.object({ unitId: v.string() }))
  .output(
    v.partial(
      v.object({
        monitors: v.array(
          v.partial(
            v.object({
              _id: v.string(),
              monitorId: v.string(),
              unitId: v.string(),
              _updatedAt: v.string(),
              username: v.string(),
            }),
          ),
        ),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatUnitsUnitIdDepartmentsAvailable = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/units/{unitId}/departments/available',
    tags: ['Omnichannel Units'],
    summary: 'Get Available Departments by Unit Id',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nPermission required: `manage-livechat-units`',
  })
  .input(
    v.object({
      unitId: v.string(),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      text: v.optional(v.string()),
      onlyMyDepartments: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        departments: v.array(
          v.partial(
            v.object({
              _id: v.string(),
              enabled: v.boolean(),
              name: v.string(),
              description: v.string(),
              showOnRegistration: v.boolean(),
              showOnOfflineForm: v.boolean(),
              requestTagBeforeClosingChat: v.boolean(),
              email: v.string(),
              chatClosingTags: v.array(v.partial(v.object({}))),
              offlineMessageChannelName: v.string(),
              abandonedRoomsCloseCustomMessage: v.string(),
              waitingQueueMessage: v.string(),
              departmentsAllowedToForward: v.array(v.partial(v.object({}))),
              fallbackForwardDepartment: v.string(),
              _updatedAt: v.string(),
              numAgents: v.pipe(v.number(), v.integer()),
              type: v.string(),
              ancestors: v.array(v.string()),
              parentId: v.string(),
            }),
          ),
        ),
        count: v.pipe(v.number(), v.integer()),
        offset: v.pipe(v.number(), v.integer()),
        total: v.pipe(v.number(), v.integer()),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatUnitsUnitIdDepartments = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/units/{unitId}/departments',
    tags: ['Omnichannel Units'],
    summary: 'Get Departments by Unit ID',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nPermission required: `manage-livechat-units`',
  })
  .input(
    v.object({
      unitId: v.string(),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        departments: v.array(
          v.partial(
            v.object({
              _id: v.string(),
              enabled: v.boolean(),
              name: v.string(),
              description: v.string(),
              showOnRegistration: v.boolean(),
              showOnOfflineForm: v.boolean(),
              requestTagBeforeClosingChat: v.boolean(),
              email: v.string(),
              chatClosingTags: v.array(v.string()),
              offlineMessageChannelName: v.string(),
              maxNumberSimultaneousChat: v.string(),
              visitorInactivityTimeoutInSeconds: v.string(),
              abandonedRoomsCloseCustomMessage: v.string(),
              waitingQueueMessage: v.string(),
              departmentsAllowedToForward: v.string(),
              _updatedAt: v.string(),
              numAgents: v.pipe(v.number(), v.integer()),
              ancestors: v.array(v.string()),
              parentId: v.string(),
              fallbackForwardDepartment: v.string(),
            }),
          ),
        ),
        count: v.pipe(v.number(), v.integer()),
        offset: v.pipe(v.number(), v.integer()),
        total: v.pipe(v.number(), v.integer()),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatAnalyticsDashboardsConversationsByStatus = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/analytics/dashboards/conversations-by-status',
    tags: ['Reports'],
    summary: 'Get Conversations by Status',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nView the metrics of omnichannel conversations in your workspace during a selected time range based on their status: **Open**, **Queued**, **On Hold**, or **Closed**.\n\nPermission required: `view-livechat-reports`\n\n### Changelog\n| Version      | Description |\n| -----------  | ------------|\n|6.4.0         | Added       |',
  })
  .input(v.object({ start: v.string(), end: v.string() }))
  .output(
    v.partial(
      v.object({
        total: v.pipe(v.number(), v.integer()),
        data: v.array(
          v.partial(v.object({ label: v.string(), value: v.pipe(v.number(), v.integer()) })),
        ),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatAnalyticsDashboardsConversationsByDepartment = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/analytics/dashboards/conversations-by-department',
    tags: ['Reports'],
    summary: 'Get Conversations by Departments',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\n\nView the metrics of omnichannel conversations in your workspace during a selected time range based on their departments.\n\nPermission required: `view-livechat-reports`\n\n### Changelog\n| Version      | Description |\n| -----------  | ------------|\n|6.4.0         | Added       |',
  })
  .input(v.object({ start: v.string(), end: v.string(), sort: v.optional(v.any()) }))
  .output(
    v.partial(
      v.object({
        total: v.pipe(v.number(), v.integer()),
        data: v.array(
          v.partial(v.object({ label: v.string(), value: v.pipe(v.number(), v.integer()) })),
        ),
        unspecified: v.pipe(v.number(), v.integer()),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatAnalyticsDashboardsConversationsByTags = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/analytics/dashboards/conversations-by-tags',
    tags: ['Reports'],
    summary: 'Get Conversations by Tags',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nView the metrics of omnichannel conversations in your workspace during a selected time range based on their tags.\n\nPermission required: `view-livechat-reports`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|6.4.0         | Added       |',
  })
  .input(v.object({ start: v.string(), end: v.string() }))
  .output(
    v.partial(
      v.object({
        total: v.pipe(v.number(), v.integer()),
        data: v.array(
          v.partial(v.object({ label: v.string(), value: v.pipe(v.number(), v.integer()) })),
        ),
        unspecified: v.pipe(v.number(), v.integer()),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatAnalyticsDashboardsConversationsByAgent = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/analytics/dashboards/conversations-by-agent',
    tags: ['Reports'],
    summary: 'Get Conversation by Agents',
    description:
      '\n<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nView the metrics of omnichannel conversations in your workspace during a selected time range based on the agents in your workspace.\n\nPermission required: `view-livechat-reports`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|6.4.0         | Added       |',
  })
  .input(v.object({ start: v.string(), end: v.string() }))
  .output(
    v.partial(
      v.object({
        total: v.pipe(v.number(), v.integer()),
        data: v.array(
          v.partial(v.object({ label: v.string(), value: v.pipe(v.number(), v.integer()) })),
        ),
        unspecified: v.pipe(v.number(), v.integer()),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatAnalyticsDashboardsConversationsBySource = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/analytics/dashboards/conversations-by-source',
    tags: ['Reports'],
    summary: 'Get Conversations By Source',
    description:
      '\n<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nUse this endpoint to view the list of sources of Omnichannel conversation during the specified time range. Permission required: `view-livechat-reports`\'',
  })
  .input(
    v.object({
      start: v.pipe(v.string(), v.metadata({ examples: ['2025-06-01'] })),
      end: v.pipe(v.string(), v.metadata({ examples: ['2025-12-01'] })),
    }),
  )
  .output(
    v.partial(
      v.object({
        total: v.pipe(v.number(), v.integer()),
        data: v.array(
          v.partial(v.object({ label: v.string(), value: v.pipe(v.number(), v.integer()) })),
        ),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatSla = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/sla',
    tags: ['SLA Policies'],
    summary: 'Get List of SLA Policies',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|6.0.0         | Added       |',
  })
  .input(
    v.object({
      text: v.optional(v.string()),
      count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      sort: v.optional(v.any()),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        sla: v.array(
          v.partial(
            v.object({
              _id: v.string(),
              name: v.string(),
              description: v.string(),
              dueTimeInMinutes: v.pipe(v.number(), v.integer()),
              _updatedAt: v.string(),
            }),
          ),
        ),
        count: v.pipe(v.number(), v.integer()),
        offset: v.pipe(v.number(), v.integer()),
        total: v.pipe(v.number(), v.integer()),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LivechatSla = os
  .route({
    method: 'POST',
    path: '/api/v1/livechat/sla',
    tags: ['SLA Policies'],
    summary: 'Create SLA Policy',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nPermission required: `manage-livechat-sla`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|6.0.0         | Added       |',
  })
  .input(
    v.object({
      name: v.pipe(v.string(), v.description('The name of the SLA policy.')),
      description: v.pipe(v.string(), v.description('The SLA description.')),
      dueTimeInMinutes: v.pipe(v.pipe(v.number(), v.integer()), v.description('The SLA due time.')),
    }),
  )
  .output(
    v.partial(
      v.object({
        sla: v.partial(
          v.object({
            name: v.string(),
            description: v.string(),
            dueTimeInMinutes: v.pipe(v.number(), v.integer()),
            _id: v.string(),
          }),
        ),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatSlaSlaId = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/sla/{slaId}',
    tags: ['SLA Policies'],
    summary: 'Get an SLA',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGet details of a specific SLA policy.\n\nAt least one of the following permissions is required:\n  * `manage-livechat-sla`\n  * `view-l-room`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|6.0.0         | Added       |',
  })
  .input(v.object({ slaId: v.string() }))
  .output(
    v.partial(
      v.object({
        _id: v.string(),
        name: v.string(),
        description: v.string(),
        dueTimeInMinutes: v.pipe(v.number(), v.integer()),
        _updatedAt: v.string(),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1LivechatSlaSlaId = os
  .route({
    method: 'PUT',
    path: '/api/v1/livechat/sla/{slaId}',
    tags: ['SLA Policies'],
    summary: 'Update an SLA',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\n\nUpdate an existing SLA policy.\n\nPermission required: `manage-livechat-sla`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|6.0.0         | Added       |',
  })
  .input(v.object({ slaId: v.string() }))
  .output(
    v.partial(
      v.object({
        sla: v.partial(
          v.object({
            name: v.string(),
            description: v.string(),
            dueTimeInMinutes: v.pipe(v.number(), v.integer()),
            _updatedAt: v.string(),
            _id: v.string(),
          }),
        ),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1LivechatSlaSlaId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/livechat/sla/{slaId}',
    tags: ['SLA Policies'],
    summary: 'Delete an SLA',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nPermission required: `manage-livechat-sla`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|6.0.0         | Added       |',
  })
  .input(v.object({ slaId: v.string() }))
  .output(v.partial(v.object({ success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LivechatVisitor = os
  .route({
    method: 'POST',
    path: '/api/v1/livechat/visitor',
    tags: ['Omnichannel Visitors'],
    summary: 'Register Livechat Visitor',
    description:
      "Register a visitor's information before creating a new Omnichannel room. You can set basic information such as name, phone, custom fields, and the initial department.\n\nThe response may include `externalIds` when the visitor has been linked to an external system by an omnichannel app. This field cannot be set through this endpoint's request body.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Unknown top-level body fields return `400`. Validation error messages changed. |\n| 8.4.0   | Added `externalIds` field to the visitor response. |",
  })
  .input(
    v.object({
      visitor: v.pipe(
        v.object({
          name: v.optional(v.pipe(v.string(), v.description("The visitor's name."))),
          email: v.optional(v.pipe(v.string(), v.description("The visitor's email."))),
          department: v.optional(
            v.pipe(
              v.string(),
              v.description('The department that the visitor wants to register to.'),
            ),
          ),
          token: v.pipe(
            v.string(),
            v.description('Enter a random unique string as the visitor token.'),
          ),
          phone: v.optional(v.pipe(v.string(), v.description("The visitor's phone number."))),
          username: v.optional(v.pipe(v.string(), v.description("The agent's username."))),
          customFields: v.optional(
            v.pipe(
              v.array(
                v.partial(
                  v.object({
                    key: v.pipe(v.string(), v.metadata({ examples: ['address'] })),
                    value: v.pipe(v.string(), v.metadata({ examples: ['Rocket.Chat street'] })),
                    overwrite: v.boolean(),
                  }),
                ),
              ),
              v.description(
                'Enter the custom field key, value, and whether you want to overwrite this information.',
              ),
            ),
          ),
        }),
        v.description('Enter the body parameters in the `visitor` object.'),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        visitor: v.partial(
          v.object({
            _id: v.string(),
            username: v.string(),
            status: v.string(),
            ts: v.string(),
            _updatedAt: v.string(),
            name: v.string(),
            phone: v.array(v.partial(v.object({ phoneNumber: v.string() }))),
            token: v.string(),
            visitorEmails: v.array(v.partial(v.object({ address: v.string() }))),
            department: v.string(),
            externalIds: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    appId: v.pipe(
                      v.string(),
                      v.description('ID of the omnichannel app that registered this identifier.'),
                    ),
                    entityId: v.pipe(
                      v.string(),
                      v.description('External identifier value (e.g. Meta BSUID).'),
                    ),
                    metadata: v.pipe(
                      v.any(),
                      v.description('Optional app-specific metadata (e.g. WhatsApp username).'),
                    ),
                  }),
                ),
              ),
              v.description(
                "Channel-specific external identifiers (e.g. WhatsApp BSUID). Set by omnichannel apps via apps-engine, not through this REST endpoint's request body.",
              ),
            ),
          }),
        ),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatVisitorToken = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/visitor/{token}',
    tags: ['Omnichannel Visitors'],
    summary: 'Get Visitor Information',
    description:
      'Get the details of a specific visitor.\n\nThe response may include `externalIds` when the visitor has been linked to an external system by an omnichannel app.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.4.0   | Added `externalIds` field to the visitor response. |',
  })
  .input(v.object({ token: v.string() }))
  .output(
    v.partial(
      v.object({
        visitor: v.partial(
          v.object({
            _id: v.string(),
            username: v.string(),
            _updatedAt: v.string(),
            token: v.string(),
            phone: v.array(v.partial(v.object({ phoneNumber: v.string() }))),
            visitorEmails: v.array(v.partial(v.object({ address: v.string() }))),
            name: v.string(),
            livechatData: v.partial(v.object({ address: v.string() })),
            externalIds: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    appId: v.pipe(
                      v.string(),
                      v.description('ID of the omnichannel app that registered this identifier.'),
                    ),
                    entityId: v.pipe(
                      v.string(),
                      v.description('External identifier value (e.g. Meta BSUID).'),
                    ),
                    metadata: v.pipe(
                      v.any(),
                      v.description('Optional app-specific metadata (e.g. WhatsApp username).'),
                    ),
                  }),
                ),
              ),
              v.description(
                "Channel-specific external identifiers (e.g. WhatsApp BSUID). Set by omnichannel apps via apps-engine, not through this REST endpoint's request body.",
              ),
            ),
          }),
        ),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1LivechatVisitorToken = os
  .route({
    method: 'DELETE',
    path: '/api/v1/livechat/visitor/{token}',
    tags: ['Omnichannel Visitors'],
    summary: 'Delete Visitor',
  })
  .input(v.object({ token: v.string() }))
  .output(
    v.partial(
      v.object({
        visitor: v.partial(v.object({ _id: v.string(), ts: v.string() })),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatVisitorsInfo = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/visitors.info',
    tags: ['Omnichannel Visitors'],
    summary: 'Get Visitor Information by ID',
    description:
      "Retrieve information for a Livechat visitor by ID.\n\nPermission required: `view-l-room`\n\nThe response does not include the visitor `token`. To obtain a token, register or update the visitor using <a href='https://developer.rocket.chat/apidocs/register-a-new-livechat-visitor' target='_blank'>Register a New Livechat Visitor</a>, which returns the token in the response.\n\nThe response may include `externalIds` when the visitor has been linked to an external system by an omnichannel app (e.g. WhatsApp BSUID). This field cannot be set through REST registration endpoints.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.5.0   | The `token` field is no longer returned in the response. Retrieve the token from the visitor registration endpoint instead. |\n| 8.4.0   | Added `externalIds` field to the visitor response. |",
  })
  .input(v.object({ visitorId: v.string() }))
  .output(
    v.partial(
      v.object({
        visitor: v.partial(
          v.object({
            _id: v.string(),
            username: v.string(),
            status: v.string(),
            ts: v.string(),
            _updatedAt: v.string(),
            name: v.string(),
            phone: v.array(v.partial(v.object({ phoneNumber: v.string() }))),
            visitorEmails: v.array(v.partial(v.object({ address: v.string() }))),
            department: v.string(),
            externalIds: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    appId: v.pipe(
                      v.string(),
                      v.description('ID of the omnichannel app that registered this identifier.'),
                    ),
                    entityId: v.pipe(
                      v.string(),
                      v.description('External identifier value (e.g. Meta BSUID).'),
                    ),
                    metadata: v.pipe(
                      v.any(),
                      v.description('Optional app-specific metadata (e.g. WhatsApp username).'),
                    ),
                  }),
                ),
              ),
              v.description(
                "Channel-specific external identifiers (e.g. WhatsApp BSUID). Set by omnichannel apps via apps-engine, not through this REST endpoint's request body.",
              ),
            ),
          }),
        ),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatVisitorTokenRoom = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/visitor/{token}/room',
    tags: ['Omnichannel Visitors'],
    summary: 'Get Open Conversation of a Visitor',
    description: 'Retrieve open conversations associated with a particular visitor.',
  })
  .input(v.object({ token: v.string() }))
  .output(
    v.partial(
      v.object({
        rooms: v.array(
          v.partial(
            v.object({
              _id: v.string(),
              t: v.string(),
              cl: v.boolean(),
              servedBy: v.partial(
                v.object({ _id: v.string(), username: v.string(), ts: v.string() }),
              ),
            }),
          ),
        ),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatVisitorsSearch = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/visitors.search',
    tags: ['Omnichannel Visitors'],
    summary: 'Search Visitors by Term',
    description: 'Search Livechat visitors using a specific term.',
  })
  .input(
    v.object({
      term: v.string(),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      sort: v.optional(v.any()),
    }),
  )
  .output(
    v.partial(
      v.object({
        visitors: v.array(
          v.partial(
            v.object({
              _id: v.string(),
              username: v.string(),
              name: v.string(),
              visitorEmails: v.array(v.partial(v.object({ address: v.string() }))),
              lastChat: v.partial(v.object({ _id: v.string(), ts: v.string() })),
            }),
          ),
        ),
        count: v.pipe(v.number(), v.integer()),
        offset: v.pipe(v.number(), v.integer()),
        total: v.pipe(v.number(), v.integer()),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatVisitorsPagesVisitedRoomId = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/visitors.pagesVisited/{roomId}',
    tags: ['Omnichannel Visitors'],
    summary: 'Get Pages Visited by Livechat Visitor',
  })
  .input(v.object({ roomId: v.string() }))
  .output(
    v.partial(
      v.object({
        pages: v.array(
          v.partial(
            v.object({
              _id: v.string(),
              t: v.string(),
              ts: v.string(),
              msg: v.string(),
              u: v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
              groupable: v.boolean(),
              navigation: v.partial(
                v.object({
                  page: v.partial(
                    v.object({
                      change: v.string(),
                      title: v.string(),
                      location: v.partial(v.object({ href: v.string() })),
                    }),
                  ),
                  token: v.string(),
                }),
              ),
              expireAt: v.pipe(v.number(), v.integer()),
              _updatedAt: v.string(),
              rid: v.string(),
            }),
          ),
        ),
        count: v.pipe(v.number(), v.integer()),
        offset: v.pipe(v.number(), v.integer()),
        total: v.pipe(v.number(), v.integer()),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatVisitorsChatHistoryRoomRoomIdVisitorVisitorId = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/visitors.chatHistory/room/{roomId}/visitor/{visitorId}',
    tags: ['Omnichannel Visitors'],
    summary: 'Get Livechat Visitor Chat History',
    description:
      'Get the chat history of a Livechat visitor. The response does not include the visitor `token` in the `v` and `lastMessage` objects.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Removed the visitor `token` from `v` and `lastMessage`. |',
  })
  .input(
    v.object({
      roomId: v.string(),
      visitorId: v.string(),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      sort: v.optional(v.any()),
    }),
  )
  .output(
    v.partial(
      v.object({
        history: v.array(
          v.partial(
            v.object({
              _id: v.string(),
              msgs: v.pipe(v.number(), v.integer()),
              usersCount: v.pipe(v.number(), v.integer()),
              lm: v.string(),
              fname: v.string(),
              t: v.string(),
              ts: v.string(),
              departmentId: v.string(),
              v: v.partial(
                v.object({
                  _id: v.string(),
                  username: v.string(),
                  status: v.string(),
                  lastMessageTs: v.string(),
                }),
              ),
              cl: v.boolean(),
              open: v.boolean(),
              _updatedAt: v.string(),
              departmentAncestors: v.array(v.string()),
              lastMessage: v.partial(
                v.object({
                  _id: v.string(),
                  rid: v.string(),
                  msg: v.string(),
                  alias: v.string(),
                  ts: v.string(),
                  u: v.partial(
                    v.object({ _id: v.string(), username: v.string(), name: v.string() }),
                  ),
                  unread: v.boolean(),
                  _updatedAt: v.string(),
                  urls: v.array(v.partial(v.object({}))),
                  mentions: v.array(v.partial(v.object({}))),
                  channels: v.array(v.partial(v.object({}))),
                  md: v.array(
                    v.partial(
                      v.object({
                        type: v.string(),
                        value: v.array(
                          v.partial(v.object({ type: v.string(), value: v.string() })),
                        ),
                      }),
                    ),
                  ),
                  newRoom: v.boolean(),
                  showConnecting: v.boolean(),
                }),
              ),
              metrics: v.partial(
                v.object({
                  reaction: v.partial(v.object({ fd: v.string(), ft: v.number(), tt: v.number() })),
                  response: v.partial(
                    v.object({
                      avg: v.number(),
                      fd: v.string(),
                      ft: v.number(),
                      total: v.pipe(v.number(), v.integer()),
                      tt: v.number(),
                    }),
                  ),
                  v: v.partial(v.object({ lq: v.string() })),
                }),
              ),
              waitingResponse: v.boolean(),
            }),
          ),
        ),
        count: v.pipe(v.number(), v.integer()),
        offset: v.pipe(v.number(), v.integer()),
        total: v.pipe(v.number(), v.integer()),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatVisitorsSearchChatsRoomRoomIdVisitorVisitorId = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/visitors.searchChats/room/{roomId}/visitor/{visitorId}',
    tags: ['Omnichannel Visitors'],
    summary: 'Search Visitor Chat',
    description:
      'Get the Livechat chats for a visitor. Set `closedChatsOnly` to `true` to return closed chats, and `servedChatsOnly` to `true` to return chats joined by an agent.\n\nThe response omits the visitor `token` from `v` and from `closingMessage`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Removed the visitor `token` from `v` and `closingMessage`. |',
  })
  .input(
    v.object({
      roomId: v.string(),
      visitorId: v.string(),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      sort: v.optional(v.any()),
      searchText: v.optional(v.string()),
      closedChatsOnly: v.optional(v.string()),
      servedChatsOnly: v.optional(v.string()),
      source: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        history: v.array(
          v.partial(
            v.object({
              _id: v.string(),
              msgs: v.pipe(v.number(), v.integer()),
              fname: v.string(),
              ts: v.string(),
              v: v.partial(
                v.object({
                  _id: v.string(),
                  username: v.string(),
                  status: v.string(),
                  lastMessageTs: v.string(),
                }),
              ),
            }),
          ),
        ),
        count: v.pipe(v.number(), v.integer()),
        offset: v.pipe(v.number(), v.integer()),
        total: v.pipe(v.number(), v.integer()),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatVisitorsAutocomplete = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/visitors.autocomplete',
    tags: ['Omnichannel Visitors'],
    summary: 'Autocomplete Visitors',
    description:
      'Search for visitors by name.\n\nPermission required: `view-l-room`\n\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Removed the `conditions` field from the `selector` parameter.       |\n| 8.8.0   | Deprecated the `conditions` field in the `selector` parameter. |',
  })
  .input(v.object({ selector: v.string() }))
  .output(
    v.partial(
      v.object({
        items: v.array(
          v.partial(
            v.object({
              _id: v.string(),
              username: v.string(),
              name: v.string(),
              custom_name: v.string(),
            }),
          ),
        ),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LivechatVisitorStatus = os
  .route({
    method: 'POST',
    path: '/api/v1/livechat/visitor.status',
    tags: ['Omnichannel Visitors'],
    summary: "Set Visitor's Status",
    description:
      "Update an Omnichannel visitor's status in their conversations. The new status appears on all of the visitor's conversations, including conversations waiting in the queue. The status saved on the visitor's record doesn't change.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Unknown top-level body fields return `400`. Validation error messages changed. |\n| 0.74.0  | Added       |",
  })
  .input(
    v.object({
      token: v.pipe(
        v.string(),
        v.description('The visitor token.'),
        v.metadata({ examples: ['54fc5544030bcecda0533'] }),
      ),
      status: v.pipe(
        v.string(),
        v.description("The visitor's new status. Use `online`, `away`, `busy`, or `offline`."),
        v.metadata({ examples: ['busy'] }),
      ),
    }),
  )
  .output(v.partial(v.object({ token: v.string(), status: v.string(), success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CannedResponses = os
  .route({
    method: 'GET',
    path: '/api/v1/canned-responses',
    tags: ['Canned Responses'],
    summary: 'List All Canned Responses',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGet a list of all canned responses in the workspace.\n\nPermissions required:\n- `view-canned-responses`\n- `view-all-canned-responses`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | Removed the `fields` parameter.       |\n|1.0.0            | Added       |',
  })
  .input(
    v.object({
      shortcut: v.optional(v.string()),
      text: v.optional(v.string()),
      scope: v.optional(v.string()),
      tags: v.optional(v.string()),
      departmentId: v.optional(v.string()),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      sort: v.optional(v.any()),
      createdBy: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        cannedResponses: v.array(
          v.partial(
            v.object({
              _id: v.string(),
              shortcut: v.string(),
              text: v.string(),
              scope: v.string(),
              createdBy: v.partial(v.object({ _id: v.string(), username: v.string() })),
              _createdAt: v.string(),
              _updatedAt: v.string(),
              tags: v.array(v.string()),
            }),
          ),
        ),
        count: v.pipe(v.number(), v.integer()),
        offset: v.pipe(v.number(), v.integer()),
        total: v.pipe(v.number(), v.integer()),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1CannedResponses = os
  .route({
    method: 'POST',
    path: '/api/v1/canned-responses',
    tags: ['Canned Responses'],
    summary: 'Create or Update a Canned Response',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nTo create and update <a href=\'https://docs.rocket.chat/docs/canned-responses\' target=\'_blank\'>canned responses</a>, the following permissions are required:\n* `save-canned-responses`\n* `save-all-canned-responses`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|1.0.0         | Added       |',
  })
  .input(
    v.object({
      shortcut: v.pipe(v.string(), v.description('The shortcut to trigger the message snippet.')),
      text: v.pipe(v.string(), v.description('The message snippet.')),
      scope: v.pipe(
        v.string(),
        v.description(
          'The scope of the canned response. It can either be global, user or department.',
        ),
      ),
      tags: v.optional(
        v.pipe(v.array(v.string()), v.description('The tags for your canned response.')),
      ),
      departmentId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The departmentId where the canned response belongs to. It is required if the scope is department.',
          ),
        ),
      ),
      _id: v.optional(v.pipe(v.string(), v.description("The canned response's ID."))),
    }),
  )
  .output(v.partial(v.object({ success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CannedResponsesGet = os
  .route({
    method: 'GET',
    path: '/api/v1/canned-responses.get',
    tags: ['Canned Responses'],
    summary: 'Get User Canned Responses',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGet a list of all canned responses in the workspace that belong to the current user scope.\n\nPermission required: `view-canned-responses`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|1.0.0         | Added       |',
  })
  .output(
    v.partial(
      v.object({
        responses: v.array(
          v.partial(
            v.object({
              _id: v.string(),
              shortcut: v.string(),
              text: v.string(),
              scope: v.string(),
              departmentId: v.string(),
              createdBy: v.partial(v.object({ _id: v.string(), username: v.string() })),
              _createdAt: v.string(),
              _updatedAt: v.string(),
            }),
          ),
        ),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CannedResponsesId = os
  .route({
    method: 'GET',
    path: '/api/v1/canned-responses/{_id}',
    tags: ['Canned Responses'],
    summary: 'Get a Canned Response',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGet a specific canned response.\n\nPermission required: `view-canned-responses`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|1.0.0            | Added       |',
  })
  .input(v.object({ _id: v.string() }))
  .output(
    v.partial(
      v.object({
        cannedResponse: v.partial(
          v.object({
            _id: v.string(),
            shortcut: v.string(),
            text: v.string(),
            scope: v.string(),
            userId: v.string(),
            createdBy: v.partial(v.object({ _id: v.string(), username: v.string() })),
            _createdAt: v.string(),
            _updatedAt: v.string(),
          }),
        ),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1CannedResponsesId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/canned-responses/{_id}',
    tags: ['Canned Responses'],
    summary: 'Delete a Canned Response',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nUse this endpoint to delete a canned response. Permission required: `remove-canned-responses`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|7.12.0            | Added       |',
  })
  .input(v.object({ _id: v.string() }))
  .output(v.partial(v.object({ success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LivechatMessage = os
  .route({
    method: 'POST',
    path: '/api/v1/livechat/message',
    tags: ['Livechat Messages'],
    summary: 'Send New Livechat Message',
    description: 'Send a new message in a Livechat room.',
  })
  .input(
    v.object({
      token: v.pipe(
        v.string(),
        v.description('The visitor token.'),
        v.metadata({ examples: ['iNKE8a6k6cjbqWhWd'] }),
      ),
      rid: v.pipe(
        v.string(),
        v.description('The room ID.'),
        v.metadata({ examples: ['zRAeTszXor8CCPceB'] }),
      ),
      msg: v.pipe(
        v.string(),
        v.description('The message to send to the visitor.'),
        v.metadata({ examples: ['Hello World!'] }),
      ),
      _id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'If you do not enter any value, a message ID is automatically generated. If you want to override the message ID in the database with your own, enter a random unique string.',
          ),
          v.metadata({ examples: ['abcdje928390'] }),
        ),
      ),
      agent: v.optional(
        v.pipe(
          v.partial(v.object({ agentId: v.string(), username: v.string() })),
          v.description(
            'Enter the ID and the username of the agent to whom you want to send the message.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        message: v.partial(
          v.object({
            _id: v.string(),
            rid: v.string(),
            msg: v.string(),
            token: v.string(),
            alias: v.string(),
            ts: v.string(),
            u: v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
            _updatedAt: v.string(),
            urls: v.array(v.partial(v.object({}))),
            mentions: v.array(v.partial(v.object({}))),
            channels: v.array(v.partial(v.object({}))),
            md: v.array(
              v.partial(
                v.object({
                  type: v.string(),
                  value: v.array(v.partial(v.object({ type: v.string(), value: v.string() }))),
                }),
              ),
            ),
          }),
        ),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LivechatMessages = os
  .route({
    method: 'POST',
    path: '/api/v1/livechat/messages',
    tags: ['Livechat Messages'],
    summary: 'Send Array of Messages',
    description: 'Send an array of messsages in a Livechat room.',
  })
  .input(
    v.object({
      visitor: v.pipe(
        v.partial(v.object({ token: v.string() })),
        v.description('The vistor token.'),
      ),
      messages: v.pipe(
        v.array(v.partial(v.object({ msg: v.string() }))),
        v.description('The array of messages.'),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        messages: v.array(
          v.partial(v.object({ username: v.string(), msg: v.string(), ts: v.string() })),
        ),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatMessageId = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/message/{_id}',
    tags: ['Livechat Messages'],
    summary: 'Get a Livechat Message',
    description: 'Retrieve specific livechat message information.',
  })
  .input(v.object({ _id: v.string(), token: v.string(), rid: v.string() }))
  .output(
    v.partial(
      v.object({
        message: v.partial(
          v.object({
            _id: v.string(),
            rid: v.string(),
            msg: v.string(),
            token: v.string(),
            alias: v.string(),
            ts: v.string(),
            u: v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
            unread: v.boolean(),
            _updatedAt: v.string(),
            urls: v.array(v.partial(v.object({}))),
            mentions: v.array(v.partial(v.object({}))),
            channels: v.array(v.partial(v.object({}))),
            md: v.array(
              v.partial(
                v.object({
                  type: v.string(),
                  value: v.array(v.partial(v.object({ type: v.string(), value: v.string() }))),
                }),
              ),
            ),
          }),
        ),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1LivechatMessageId = os
  .route({
    method: 'PUT',
    path: '/api/v1/livechat/message/{_id}',
    tags: ['Livechat Messages'],
    summary: 'Update Livechat Message',
    description: 'Update a specific livechat message.',
  })
  .input(
    v.object({
      _id: v.string(),
      token: v.optional(
        v.pipe(
          v.string(),
          v.description('The visitor token.'),
          v.metadata({ examples: ['iNKE8a6k6cjbqWhWd'] }),
        ),
      ),
      rid: v.optional(
        v.pipe(
          v.string(),
          v.description('The room ID.'),
          v.metadata({ examples: ['zRAeTszXor8CCPceB'] }),
        ),
      ),
      msg: v.optional(
        v.pipe(
          v.string(),
          v.description('The updated message that you want to send.'),
          v.metadata({ examples: ['editing a livechat message...'] }),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        message: v.partial(
          v.object({
            _id: v.string(),
            msg: v.string(),
            u: v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
            ls: v.string(),
          }),
        ),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1LivechatMessageId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/livechat/message/{_id}',
    tags: ['Livechat Messages'],
    summary: 'Delete Livechat Message',
    description:
      'Remove a specific livechat message. You can only delete your messages if the **Allow Message Deleting** setting is enabled in the Rocket.Chat workspace.\n',
  })
  .input(
    v.object({
      _id: v.string(),
      token: v.pipe(v.string(), v.description('The visitor token.')),
      rid: v.pipe(v.string(), v.description('The room ID.')),
    }),
  )
  .output(
    v.partial(
      v.object({
        message: v.partial(v.object({ _id: v.string(), ls: v.string() })),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatMessagesHistoryRid = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/messages.history/{rid}',
    tags: ['Livechat Messages'],
    summary: 'Get Livechat Message History',
    description: 'Get the entire message history of a conversation.',
  })
  .input(
    v.object({
      rid: v.string(),
      token: v.string(),
      ls: v.optional(v.any()),
      end: v.optional(v.any()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        messages: v.array(
          v.partial(
            v.object({
              _id: v.string(),
              rid: v.string(),
              msg: v.string(),
              token: v.string(),
              alias: v.string(),
              ls: v.string(),
              u: v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
              mentions: v.array(v.partial(v.object({}))),
              channels: v.array(v.partial(v.object({}))),
              _updatedAt: v.string(),
              editedAt: v.string(),
              editedBy: v.partial(v.object({ _id: v.string(), username: v.string() })),
              urls: v.array(v.partial(v.object({}))),
            }),
          ),
        ),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LivechatOfflineMessage = os
  .route({
    method: 'POST',
    path: '/api/v1/livechat/offline.message',
    tags: ['Livechat Messages'],
    summary: 'Send Offline Livechat Message',
    description:
      'Send the offline message when no agent is available to attend the omnichannel conversation.',
  })
  .input(
    v.object({
      name: v.pipe(v.string(), v.description('Message name.')),
      email: v.pipe(v.string(), v.description('The visitor email.')),
      message: v.pipe(v.string(), v.description('Message text.')),
      department: v.pipe(v.string(), v.description('The department name.')),
      host: v.pipe(v.string(), v.description('The username of the agent.')),
    }),
  )
  .output(v.partial(v.object({ message: v.string(), success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatRidMessages = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/{rid}/messages',
    tags: ['Livechat Messages'],
    summary: 'Get Livechat Messages',
    description:
      'View the messages of a specific Livechat room.\n\nPermission required: `view-l-room`',
  })
  .input(
    v.object({
      rid: v.string(),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      sort: v.optional(v.any()),
      searchTerm: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        messages: v.array(
          v.partial(
            v.object({
              _id: v.string(),
              rid: v.string(),
              ts: v.string(),
              msg: v.string(),
              groupable: v.boolean(),
              file: v.partial(
                v.object({
                  _id: v.string(),
                  name: v.string(),
                  type: v.string(),
                  size: v.pipe(v.number(), v.integer()),
                  format: v.string(),
                }),
              ),
              files: v.array(
                v.partial(
                  v.object({
                    _id: v.string(),
                    name: v.string(),
                    type: v.string(),
                    size: v.pipe(v.number(), v.integer()),
                    format: v.string(),
                  }),
                ),
              ),
              attachments: v.array(
                v.partial(
                  v.object({
                    title: v.string(),
                    title_link: v.string(),
                    title_link_download: v.boolean(),
                    image_dimensions: v.partial(
                      v.object({
                        width: v.pipe(v.number(), v.integer()),
                        height: v.pipe(v.number(), v.integer()),
                      }),
                    ),
                    image_preview: v.string(),
                    image_url: v.string(),
                    image_type: v.string(),
                    image_size: v.pipe(v.number(), v.integer()),
                    type: v.string(),
                    description: v.string(),
                  }),
                ),
              ),
              u: v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
              _updatedAt: v.string(),
              urls: v.array(v.partial(v.object({}))),
              mentions: v.array(v.partial(v.object({}))),
              channels: v.array(v.partial(v.object({}))),
              md: v.array(
                v.partial(
                  v.object({
                    type: v.string(),
                    value: v.array(v.partial(v.object({ type: v.string(), value: v.string() }))),
                  }),
                ),
              ),
              token: v.string(),
              alias: v.string(),
            }),
          ),
        ),
        offset: v.pipe(v.number(), v.integer()),
        count: v.pipe(v.number(), v.integer()),
        total: v.pipe(v.number(), v.integer()),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OmnichannelIntegrations = os
  .route({
    method: 'POST',
    path: '/api/v1/omnichannel/integrations',
    tags: ['Omnichannel Webhooks'],
    summary: 'Set up Omnichannel webhook',
    description:
      'Set up a [webhook](https://docs.rocket.chat/docs/webhooks) to easily integrate Omnichannel with your CRM. Permission required: `view-livechat-manager`.',
  })
  .input(
    v.partial(
      v.object({
        LivechatWebhookUrl: v.pipe(
          v.string(),
          v.description('The destination webhook URL where the data will be sent.'),
        ),
        LivechatSecretToken: v.pipe(
          v.string(),
          v.description('A secret token that can be used to verify the webhook.'),
        ),
        LivechatHttpTimeout: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The request timeout value'),
        ),
        LivechatWebhookOnStart: v.pipe(
          v.boolean(),
          v.description(
            'When set to true, data is sent to the configured webhook URL each time a new chat starts.',
          ),
        ),
        LivechatWebhookOnClose: v.pipe(
          v.boolean(),
          v.description(
            'When set to true, data is sent to the configured webhook URL each time a chat is closed.',
          ),
        ),
        LivechatWebhookOnChatTaken: v.pipe(
          v.boolean(),
          v.description(
            'When set to true, data is sent to the configured webhook URL each time a chat is taken.',
          ),
        ),
        LivechatWebhookOnChatQueued: v.pipe(
          v.boolean(),
          v.description(
            'When set to true, data is sent to the configured webhook URL each time a chat is queued.',
          ),
        ),
        LivechatWebhookOnForward: v.pipe(
          v.boolean(),
          v.description(
            'When set to true, data is sent to the configured webhook URL each time a chat is forwarded.',
          ),
        ),
        LivechatWebhookOnOfflineMsg: v.pipe(
          v.boolean(),
          v.description(
            'When set to true, data is sent to the configured webhook URL each time offline messages are sent.',
          ),
        ),
        LivechatWebhookOnVisitorMessage: v.pipe(
          v.boolean(),
          v.description(
            'When set to true, data is sent to the configured webhook URL each time a visitor sends a message.',
          ),
        ),
        LivechatWebhookOnAgentMessage: v.pipe(
          v.boolean(),
          v.description(
            'When set to true, data is sent to the configured webhook URL each time an agent sends a message.',
          ),
        ),
      }),
    ),
  )
  .output(v.partial(v.object({ success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LivechatWebhookTest = os
  .route({
    method: 'POST',
    path: '/api/v1/livechat/webhook.test',
    tags: ['Omnichannel Webhooks'],
    summary: 'Test the Webhook Integration',
    description:
      'This endpoint sends sample data to test whether the [configured webhook URL](https://docs.rocket.chat/docs/webhooks) is functioning correctly. Permission required: `view-livechat-webhooks`.\n\nThe data you can expect on your webhook for this test follows this format:\n```\n{\n  "type": "LivechatSession",\n  "_id": "fasd6f5a4sd6f8a4sdf",\n  "label": "title",\n  "topic": "asiodojf",\n  "createdAt": "2024-09-18T12:22:02.975Z",\n  "lastMessageAt": "2024-09-18T12:22:02.975Z",\n  "tags": [\n    "tag1",\n    "tag2",\n    "tag3"\n  ],\n  "customFields": {\n    "productId": "123456"\n  },\n  "visitor": {\n    "_id": "",\n    "name": "visitor name",\n    "username": "visitor-username",\n    "department": "department",\n    "email": "email@address.com",\n    "phone": "192873192873",\n    "ip": "123.456.7.89",\n    "browser": "Chrome",\n    "os": "Linux",\n    "customFields": {\n      "customerId": "123456"\n    }\n  },\n  "agent": {\n    "_id": "asdf89as6df8",\n    "username": "agent.username",\n    "name": "Agent Name",\n    "email": "agent@email.com"\n  },\n  "messages": [\n    {\n      "username": "visitor-username",\n      "msg": "message content",\n      "ts": "2024-09-18T12:22:02.975Z"\n    },\n    {\n      "username": "agent.username",\n      "agentId": "asdf89as6df8",\n      "msg": "message content from agent",\n      "ts": "2024-09-18T12:22:02.975Z"\n    }\n  ]\n}\n```',
  })
  .output(v.partial(v.object({ success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
