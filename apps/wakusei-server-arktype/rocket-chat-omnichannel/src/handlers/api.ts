import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      type: type('string'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown'),
      'onlyAvailable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'showIdleAgents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'excludeId?': type('string'),
      'text?': type('string'),
    }),
  )
  .output(
    type({
      'users?': type(
        type({
          '_id?': 'string',
          'username?': 'string',
          'status?': 'string',
          'statusLivechat?': 'string',
          'name?': 'string',
          'emails?': type(type({ 'address?': 'string', 'verified?': 'boolean' })).array(),
          'livechat?': 'string',
          'departments?': 'string[]',
        }),
      ).array(),
    }),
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
    type({
      type: type('string'),
      username: type('string').describe('The user name that you want to register.'),
    }),
  )
  .output(
    type({ 'user?': type({ '_id?': 'string', 'username?': 'string' }), 'success?': 'boolean' }),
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
  .input(type({ type: type('string'), _id: type('string') }))
  .output(
    type({
      'user?': type({
        '_id?': 'string',
        'username?': 'string',
        'name?': 'string',
        'status?': 'string',
        'statusLivechat?': 'string',
        'emails?': type(type({ 'address?': 'string', 'verified?': 'string' })).array(),
        'livechat?': type({ 'maxNumberSimultaneousChat?': 'string' }),
      }),
      'success?': 'boolean',
    }),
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
  .input(type({ type: type('string'), _id: type('string') }))
  .output(type({ 'success?': 'boolean' }))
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
  .input(type({ rid: type('string'), token: type('string') }))
  .output(
    type({
      'agent?': type({
        '_id?': 'string',
        'emails?': type(type({ 'address?': 'string', 'verified?': 'boolean' })).array(),
        'status?': 'string',
        'name?': 'string',
        'username?': 'string',
        'livechat?': type({ 'maxNumberSimultaneousChat?': 'string' }),
      }),
      'success?': 'boolean',
    }),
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
  .input(type({ token: type('string') }))
  .output(
    type({
      'agent?': type({
        '_id?': 'string',
        'emails?': type(type({ 'address?': 'string', 'verified?': 'boolean' })).array(),
        'name?': 'string',
        'username?': 'string',
      }),
      'success?': 'boolean',
    }),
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
    type({
      agentId: type('string').describe("Enter the agent's ID."),
      agentData: type({}).describe('Enter the agent data that you want to update.'),
      agentDepartments: type('string[]').describe(
        "Enter the agent's departments. You can leave it as an empty string if you don't want to add any departments.",
      ),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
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
    type({
      'agentId?': type('string').describe(
        'Enter this parameter if you want to update the livechat status of another agent. If this parameter is not provided, the agent that is calling the endpoint will be updated.',
      ),
    }),
  )
  .output(type({ 'status?': 'string', 'success?': 'boolean' }))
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
  .input(type({ contactId: type('string') }))
  .output(
    type({
      'contact?': type(
        type({
          '_id?': 'string',
          'username?': 'string',
          'status?': 'string',
          'ts?': 'string',
          '_updatedAt?': 'string',
          'department?': 'string',
          'name?': 'string',
          'visitorEmails?': type(type({ 'address?': 'string' })).array(),
          'phone?': type(type({ 'phoneNumber?': 'string' })).array(),
          'livechatData?': type({}),
        }),
      ).or('null'),
      'success?': 'boolean',
    }),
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
    type({
      token: type('string').describe(
        'The contact token. Enter a random unique string as the value. Use this same token to update the contact.',
      ),
      name: type('string').describe('The contact name.'),
      'email?': type('string').describe('The contact email.'),
      'phone?': type('string').describe('The contact phone number.'),
      'contactManager?': type({ 'username?': 'string' }).describe(
        "The contact manager's user name.",
      ),
    }),
  )
  .output(type({ 'contact?': 'string', 'success?': 'boolean' }))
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
  .input(type({ 'email?': type('string'), 'phone?': type('string'), 'custom?': type('string') }))
  .output(
    type({
      'contact?': type({
        '_id?': 'string',
        'username?': 'string',
        'status?': 'string',
        'ts?': 'string',
        '_updatedAt?': 'string',
        'department?': 'string',
        'name?': 'string',
        'visitorEmails?': type(type({ 'address?': 'string' })).array(),
        'lastChat?': type({ '_id?': 'string', 'ts?': 'string' }),
        'livechatData?': type({ 'hobby?': 'string' }),
      }),
      'success?': 'boolean',
    }),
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
    type({
      name: type('string').describe("The contact's name."),
      phones: type('string[]').describe("An array of the contact's phone number(s)."),
      emails: type('string[]').describe("An array of the contact's email address(es)."),
      'customFields?': type({}).describe('The custom fields.'),
      'contactManager?': type('string').describe("The contact manager's ID."),
    }),
  )
  .output(type({ 'contactId?': 'string', 'success?': 'boolean' }))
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
  .input(type({}))
  .output(
    type({
      'contact?': type({
        '_id?': 'string',
        'createdAt?': 'string',
        'name?': 'string',
        'emails?': type(type({ 'address?': 'string' })).array(),
        'phones?': type(type({ 'phoneNumber?': 'string' })).array(),
        'channels?': type(
          type({
            'name?': 'string',
            'visitor?': type({ 'visitorId?': 'string', 'source?': type({ 'type?': 'string' }) }),
            'blocked?': 'boolean',
            'verified?': 'boolean',
            'details?': type({ 'type?': 'string', 'destination?': 'string' }),
            'lastChat?': type({ '_id?': 'string', 'ts?': 'string' }),
          }),
        ).array(),
        'customFields?': type({}),
        'unknown?': 'boolean',
        'preRegistration?': 'boolean',
        '_updatedAt?': 'string',
        'conflictingFields?': type(type({})).array(),
        'lastChat?': type({ '_id?': 'string', 'ts?': 'string' }),
        'contactManager?': 'string',
      }),
      'success?': 'boolean',
    }),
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
    type({
      contactId: type('string').describe("The contact's ID."),
      'name?': type('string').describe("The contact's name."),
      'customFields?': type({ 'field1?': 'string', 'field2?': 'string' }).describe(
        'You can enter custom fields if you have created any.',
      ),
      'contactManager?': type('string').describe("The contact's assigned agent or manager."),
      'wipeConflicts?': type('boolean').describe(
        'To overwrite the old data with the new details, enter `true`.',
      ),
    }),
  )
  .output(
    type({
      'result?': type({
        '_id?': 'string',
        'createdAt?': 'string',
        'name?': 'string',
        'channels?': type(
          type({
            'name?': 'string',
            'visitor?': type({ 'visitorId?': 'string', 'source?': type({ 'type?': 'string' }) }),
            'blocked?': 'boolean',
            'verified?': 'boolean',
            'details?': type({ 'type?': 'string', 'destination?': 'string' }),
            'lastChat?': type({ '_id?': 'string', 'ts?': 'string' }),
            'field?': 'string',
            'value?': 'string',
            'verifiedAt?': 'string',
          }),
        ).array(),
        'customFields?': type({ 'field1?': 'string', 'field2?': 'string' }),
        'unknown?': 'boolean',
        'preRegistration?': 'boolean',
        '_updatedAt?': 'string',
        'lastChat?': type({ '_id?': 'string', 'ts?': 'string' }),
        'activity?': 'string[]',
        'emails?': type(type({ 'address?': 'string' })).array(),
        'phones?': type(type({})).array(),
        'conflictingFields?': type(type({})).array(),
      }),
      'success?': 'boolean',
    }),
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
  .input(type({ contactId: type('string') }))
  .output(
    type({
      'contact?': type({
        '_id?': 'string',
        'createdAt?': 'string',
        'name?': 'string',
        'channels?': type(
          type({
            'name?': 'string',
            'visitor?': type({ 'visitorId?': 'string', 'source?': type({ 'type?': 'string' }) }),
            'blocked?': 'boolean',
            'verified?': 'boolean',
            'details?': type({ 'type?': 'string', 'destination?': 'string' }),
            'lastChat?': type({ '_id?': 'string', 'ts?': 'string' }),
            'field?': 'string',
            'value?': 'string',
            'verifiedAt?': 'string',
          }),
        ).array(),
        'customFields?': type({
          'social-number?': 'string',
          'address?': 'string',
          'zip-code?': 'string',
        }),
        'unknown?': 'boolean',
        '_updatedAt?': 'string',
        'lastChat?': type({ '_id?': 'string', 'ts?': 'string' }),
        'conflictingFields?': type(type({})).array(),
        'emails?': type(type({ 'address?': 'string' })).array(),
        'contactManager?': 'string',
        'phones?': type(type({})).array(),
      }),
      'success?': 'boolean',
    }),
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
    type({
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown'),
      'searchText?': type('string'),
      'unknown?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type({
      'contacts?': type(
        type({
          '_id?': 'string',
          'createdAt?': 'string',
          'name?': 'string',
          'emails?': type(type({ 'address?': 'string' })).array(),
          'phones?': type(type({})).array(),
          'channels?': type(
            type({
              'name?': 'string',
              'visitor?': type({ 'visitorId?': 'string', 'source?': type({ 'type?': 'string' }) }),
              'blocked?': 'boolean',
              'verified?': 'boolean',
              'details?': type({ 'type?': 'string', 'destination?': 'string' }),
              'lastChat?': type({ '_id?': 'string', 'ts?': 'string' }),
            }),
          ).array(),
          'customFields?': type({ 'social-number?': 'string' }),
          'unknown?': 'boolean',
          '_updatedAt?': 'string',
          'conflictingFields?': type(type({})).array(),
          'lastChat?': type({ '_id?': 'string', 'ts?': 'string' }),
          'contactManager?': type({ '_id?': 'string', 'name?': 'string', 'username?': 'string' }),
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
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
  .input(type({ contactId: type('string') }))
  .output(
    type({
      'channels?': type(
        type({
          'name?': 'string',
          'visitor?': type({ 'visitorId?': 'string', 'source?': type({ 'type?': 'string' }) }),
          'blocked?': 'boolean',
          'verified?': 'boolean',
          'details?': type({ 'type?': 'string', 'destination?': 'string' }),
          'lastChat?': type({ '_id?': 'string', 'ts?': 'string' }),
          'field?': 'string',
          'value?': 'string',
          'verifiedAt?': 'string',
        }),
      ).array(),
      'success?': 'boolean',
    }),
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
    type({
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown'),
      contactId: type('string'),
      'source?': type('string'),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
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
  .input(type({ 'contactId?': type('string'), 'email?': type('string'), 'phone?': type('string') }))
  .output(type({ 'exists?': 'boolean', 'success?': 'boolean' }))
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
    type({
      visitor: type({
        visitorId: type('string').describe(
          "Enter the visitor ID of the contact that you want to block. To get the visitor ID, you can use the <a href='https://developer.rocket.chat/apidocs/search-omnichannel-contacts' target='_blank'>Search Omnichannel Contacts</a> endpoint.",
        ),
        source: type({
          type: type('string').describe(
            'Enter the type of channel from which you want to block the contact.',
          ),
        }).describe(
          "The source object contains the channels from which you want to block the contact. To get the room types, you can use the <a href='https://developer.rocket.chat/apidocs/view-omnichannel-room-sources' target='_blank'>View Omnichannel Room Sources</a> endpoint.",
        ),
      }).describe('The visitor object contains the details of the contact that you want to block.'),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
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
    type({
      visitor: type({
        visitorId: type('string').describe(
          'Enter the visitor ID of the contact that you want to unblock.',
        ),
        source: type({
          type: type('string').describe(
            'Enter the type of channel from which you want to unblock the contact.',
          ),
        }).describe(
          'The source object contains the channels from which you want to unblock the contact.',
        ),
      }).describe(
        'The visitor object contains the details of the contact that you want to unblock.',
      ),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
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
    type({
      name: type('string'),
      from: type('string'),
      to: type('string'),
      'departmentId?': type('string'),
    }),
  )
  .output(
    type({
      'head?': type(type({ 'name?': 'string' })).array(),
      'data?': type(type({ 'name?': 'string', 'value?': 'string' })).array(),
      'success?': 'boolean',
    }),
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
    type({
      name: type('string'),
      from: type('string'),
      to: type('string'),
      'departmentId?': type('string'),
    }),
  )
  .output(type(type({ 'title?': 'string', 'value?': 'string | number.integer' })).array())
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
  .input(type({ 'token?': type('string'), 'department?': type('string') }))
  .output(
    type({
      'config?': type({
        'enabled?': 'boolean',
        'settings?': type({
          'registrationForm?': 'boolean',
          'allowSwitchingDepartments?': 'boolean',
          'nameFieldRegistrationForm?': 'boolean',
          'emailFieldRegistrationForm?': 'boolean',
          'displayOfflineForm?': 'boolean',
          'videoCall?': 'boolean',
          'fileUpload?': 'boolean',
          'language?': 'string',
          'transcript?': 'boolean',
          'historyMonitorType?': 'string',
          'forceAcceptDataProcessingConsent?': 'boolean',
          'showConnecting?': 'boolean',
          'agentHiddenInfo?': 'boolean',
          'clearLocalStorageWhenChatEnded?': 'boolean',
          'limitTextLength?': 'boolean',
        }),
        'theme?': type({
          'title?': 'string',
          'color?': 'string',
          'offlineTitle?': 'string',
          'offlineColor?': 'string',
          'actionLinks?': type(
            type({
              'icon?': 'string',
              'i18nLabel?': 'string',
              'method_id?': 'string',
              'params?': 'string',
            }),
          ).array(),
        }),
        'messages?': type({
          'offlineMessage?': 'string',
          'offlineSuccessMessage?': 'string',
          'offlineUnavailableMessage?': 'string',
          'conversationFinishedMessage?': 'string',
          'transcriptMessage?': 'string',
        }),
        'survey?': type({ 'items?': 'string[]', 'values?': 'string[]' }),
        'departments?': type(
          type({
            '_id?': 'string',
            'name?': 'string',
            'showOnRegistration?': 'boolean',
            'showOnOfflineForm?': 'boolean',
            'departmentsAllowedToForward?': 'string[]',
          }),
        ).array(),
        'online?': 'boolean',
        'guest?': type({
          '_id?': 'string',
          'username?': 'string',
          'token?': 'string',
          'name?': 'string',
        }),
        'room?': type({
          '_id?': 'string',
          'servedBy?': type({ '_id?': 'string', 'username?': 'string' }),
          'open?': 'boolean',
        }),
        'agent?': type({
          '_id?': 'string',
          'emails?': type(type({ 'address?': 'string', 'verified?': 'boolean' })).array(),
          'name?': 'string',
          'username?': 'string',
        }),
      }),
      'success?': 'boolean',
    }),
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
    type({
      'agents?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'departmentId?': type('string'),
      'open?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'createdAt?': type('string'),
      'closedAt?': type('string'),
      'tags?': type('string'),
      'customFields?': type('string'),
      'roomName?': type('string'),
      'onhold?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'queued?': type('string'),
      'units?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown'),
    }),
  )
  .output(
    type({
      'rooms?': type(
        type({
          '_id?': 'string',
          'msgs?': 'number.integer',
          'usersCount?': 'number.integer',
          'lm?': 'string',
          'fname?': 'string',
          't?': 'string',
          'ts?': 'string',
          'v?': type({
            '_id?': 'string',
            'username?': 'string',
            'token?': 'string',
            'status?': 'string',
          }),
          'servedBy?': type({ '_id?': 'string', 'username?': 'string', 'ts?': 'string' }),
          'cl?': 'boolean',
          'open?': 'boolean',
          'waitingResponse?': 'boolean',
          'departmentId?': 'string',
          '_updatedAt?': 'string',
          'lastMessage?': type({
            '_id?': 'string',
            'rid?': 'string',
            'msg?': 'string',
            'token?': 'string',
            'alias?': 'string',
            'ts?': 'string',
            'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
            '_updatedAt?': 'string',
            'mentions?': type(type({})).array(),
            'channels?': type(type({})).array(),
            'newRoom?': 'boolean',
            'showConnecting?': 'boolean',
          }),
          'metrics?': type({ 'v?': type({ 'lq?': 'string' }) }),
          'livechatData?': type({ 'docId?': 'string' }),
          'tags?': 'string[]',
          'name?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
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
  .input(type({ token: type('string'), 'rid?': type('string'), 'agentId?': type('string') }))
  .output(
    type({
      'room?': type({
        '_id?': 'string',
        'fname?': 'string',
        't?': 'string',
        'v?': type({
          '_id?': 'string',
          'username?': 'string',
          'token?': 'string',
          'status?': 'string',
          'lastMessageTs?': 'string',
        }),
        'departmentId?': 'string',
        'default?': 'boolean',
        'ro?': 'boolean',
        'sysMes?': 'boolean',
        'open?': 'boolean',
        'msgs?': 'number.integer',
        'ts?': 'string',
        '_updatedAt?': 'string',
        'lm?': 'string',
        'customFields?': type({ 'salesforceCrmContactId?': 'string' }),
        'usersCount?': 'number.integer',
        'cl?': 'boolean',
        'departmentAncestors?': 'string[]',
        'lastMessage?': type({
          '_id?': 'string',
          'rid?': 'string',
          'msg?': 'string',
          'token?': 'string',
          'alias?': 'string',
          'ts?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          '_updatedAt?': 'string',
          'urls?': type(type({})).array(),
          'mentions?': type(type({})).array(),
          'channels?': type(type({})).array(),
          'md?': type(
            type({
              'type?': 'string',
              'value?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
            }),
          ).array(),
          'newRoom?': 'boolean',
          'showConnecting?': 'boolean',
        }),
        'metrics?': type({
          'reaction?': type({ 'fd?': 'string', 'ft?': 'number', 'tt?': 'number' }),
          'response?': type({
            'avg?': 'number',
            'fd?': 'string',
            'ft?': 'number',
            'total?': 'number.integer',
            'tt?': 'number',
          }),
          'v?': type({ 'lq?': 'string' }),
          'servedBy?': type({ 'lr?': 'string' }),
        }),
        'servedBy?': type({ '_id?': 'string', 'username?': 'string', 'ts?': 'string' }),
        'waitingResponse?': 'boolean',
      }),
      'newRoom?': 'boolean',
      'success?': 'boolean',
    }),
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
    type({
      rid: type('string').describe('The room ID.'),
      token: type('string').describe('The visitor token.'),
    }),
  )
  .output(type({ 'rid?': 'string', 'comment?': 'string', 'success?': 'boolean' }))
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
    type({
      rid: type('string').describe('Enter the room ID.'),
      'comment?': type('string').describe(
        'Add a description for closing the room. It is required when the [`Request comment when closing conversation`](https://docs.rocket.chat/docs/omnichannel-admins-guide) setting is enabled.',
      ),
      'forceClose?': type('boolean').describe(
        'Use this parameter to forcefully close a room. Before using this parameter, make sure to enable the [`Force Close Conversation API`](https://docs.rocket.chat/v1/docs/omnichannel-admins-guide#api) setting in **Manage > Workspace > Settings > Omnichannel > API**. Exercise caution when using this parameter and reserve it for situations involving misconfigured rooms.',
      ),
      'tags?': type('string[]').describe('Add [tags](https://docs.rocket.chat/docs/tags).'),
      'generateTranscriptPdf?': type('boolean').describe(
        'Enter whether you want to generate a conversation transcript PDF.',
      ),
      'transcriptEmail?': type({
        'sendToVisitor?': type('boolean').describe(
          'Enter whether you want to send the transcript to the visitor.',
        ),
        'requestData?': type({
          'email?': type('string').describe(
            "Enter the visitor's email ID to whom you want to send the transcript.",
          ),
          'subject?': type('string').describe('Enter a subject for the email.'),
        }),
      }),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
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
  .input(type({ roomId: type('string') }))
  .output(type({ 'success?': 'boolean' }))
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
    type({
      'guestData?': type({
        _id: type('string').describe('The guest ID.'),
        'name?': type('string').describe('The name  of the guest.'),
        'email?': type('string').describe('The email of the guest.'),
        'phone?': type('string').describe('The contact of the guest. '),
        'livechatData?': type({}).describe('Custom fields information.'),
      }),
      'roomData?': type({
        _id: type('string').describe('The room ID.'),
        'topic?': type('string').describe('The topic of the room.'),
        'tags?': type('string[]').describe('An array of tags to be associated with the room.'),
        'priorityId?': type('string').describe('The priority ID of the room.'),
        'slaId?': type('string').describe('The SLA priority ID of the room.'),
        'livechatData?': type({}).describe('Custom fields information.'),
      }),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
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
    type({
      roomId: type('string').describe('The room ID.'),
      'userId?': type('string').describe('The new agent ID.'),
      'departmentId?': type('string').describe('The new department ID.'),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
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
    type({
      rid: type('string'),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown'),
    }),
  )
  .output(
    type({
      'history?': type(type({})).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'data?': type({
        'history?': type(
          type({
            'transferredBy?': type({
              '_id?': 'string',
              'username?': 'string',
              'name?': 'string',
              'type?': 'string',
            }),
            'ts?': 'string',
            'scope?': 'string',
            'previousDepartment?': 'string',
            'nextDepartment?': type({ '_id?': 'string', 'name?': 'string' }),
          }),
        ).array(),
        'count?': 'number.integer',
        'offset?': 'number.integer',
        'total?': 'number.integer',
        'success?': 'boolean',
      }),
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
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
    type({
      rid: type('string').describe('The room ID.'),
      token: type('string').describe('The visitor token.'),
      data: type(type({ 'name?': 'string', 'value?': 'string' }))
        .array()
        .describe('An array of object with `name` and `value` to provide feedback.'),
    }),
  )
  .output(
    type({
      'rid?': 'string',
      'data?': type({ 'additionalFeedback?': 'string' }),
      'success?': 'boolean',
    }),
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
  .input(type({ roomId: type('string').describe('Active Omnichannel room ID.') }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LivechatUploadRid = os
  .route({
    method: 'POST',
    path: '/api/v1/livechat/upload/{rid}',
    tags: ['Omnichannel Rooms'],
    summary: 'Upload Files to Room',
    description: 'Upload files to an Omnichannel room.',
  })
  .input(type({ rid: type('string') }))
  .output(
    type({
      '_id?': 'string',
      'rid?': 'string',
      'msg?': 'string',
      'token?': 'string',
      'file?': type({ '_id?': 'string', 'name?': 'string', 'type?': 'string' }),
      'attachments?': type(
        type({
          'ts?': 'string',
          'title?': 'string',
          'title_link?': 'string',
          'title_link_download?': 'boolean',
          'image_dimensions?': type({ 'width?': 'number.integer', 'height?': 'number.integer' }),
          'image_preview?': 'string',
          'image_url?': 'string',
          'image_type?': 'string',
          'image_size?': 'number.integer',
          'type?': 'string',
          'description?': 'string',
          'descriptionMd?': type(
            type({
              'type?': 'string',
              'value?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
            }),
          ).array(),
        }),
      ).array(),
      'alias?': 'string',
      'ts?': 'string',
      'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
      '_updatedAt?': 'string',
      'urls?': type(type({})).array(),
      'mentions?': type(type({})).array(),
      'channels?': type(type({})).array(),
      'newRoom?': 'boolean',
      'showConnecting?': 'boolean',
      'success?': 'boolean',
    }),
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
    type({
      rid: type('string'),
      priorityId: type('string').describe('The ID of the priority to set.'),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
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
  .input(type({ rid: type('string') }))
  .output(type({ 'success?': 'boolean' }))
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
  .output(type({ 'removedRooms?': 'number.integer', 'success?': 'boolean' }))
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
    type({
      roomId: type('string').describe(
        'Enter the ID of the closed livechat room that you want to delete.',
      ),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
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
    type({
      roomId: type('string').describe('Enter the Omnichannel room ID that you want to resume.'),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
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
    type({
      'filters?': type(
        type({
          'type?': 'string',
          'id?': 'string',
          'alias?': 'string',
          'sidebarIcon?': 'string',
          'defaultIcon?': 'string',
        }),
      ).array(),
      'success?': 'boolean',
    }),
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
    type({
      token: type('string').describe('Enter the visitor token.'),
      rid: type('string').describe('Enter the room ID.'),
      department: type('string').describe(
        'Enter the department ID to which you want to transfer the chat.',
      ),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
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
    type({
      'text?': type('string'),
      'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'showArchived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'onlyMyDepartments?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'excludeDepartmentId?': type('string'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown'),
    }),
  )
  .output(
    type({
      'departments?': type(
        type({
          '_id?': 'string',
          'enabled?': 'boolean',
          'name?': 'string',
          'description?': 'string',
          'showOnRegistration?': 'boolean',
          'showOnOfflineForm?': 'boolean',
          'requestTagBeforeClosingChat?': 'boolean',
          'email?': 'string',
          'chatClosingTags?': type(type({})).array(),
          'offlineMessageChannelName?': 'string',
          'abandonedRoomsCloseCustomMessage?': 'string',
          'waitingQueueMessage?': 'string',
          'departmentsAllowedToForward?': type(type({})).array(),
          'fallbackForwardDepartment?': 'string',
          '_updatedAt?': 'string',
          'numAgents?': 'number.integer',
          'type?': 'string',
          'businessHourId?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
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
    type({
      department: type({
        enabled: type('boolean').describe(
          'Whether you want to enable the department. The value can be boolean true or false.',
        ),
        showOnRegistration: type('boolean').describe(
          'You can let visitors choose the department they want to talk to. The option will appear to your customer in the Livechat widget. The value can be boolean true or false.',
        ),
        name: type('string').describe('The name of the department you are creating.'),
        email: type('string').describe('The email ID associated with the department.'),
        showOnOfflineForm: type('boolean').describe(
          'If you want your department to be displayed during off-business hours. The value can be boolean true or false.',
        ),
        'description?': type('string').describe('A description of your department.'),
      }).describe('The object which takes the department details.'),
      'agents?': type(
        type({
          'agentId?': type('string').describe(
            'The agent ID that you want to assign to the department.',
          ),
          'order?': type('number.integer').describe(
            'Determines agent priority when multiple agents have the same chat count. Agents with lower order values are assigned chats before others.',
          ),
        }),
      )
        .array()
        .describe('The object with the agent details that you want to add to the department.'),
      'departmentUnit?': type({
        '_id?': type('string').describe('The id of the unit to assign the department.'),
      }).describe(
        'Assign the department to a [unit](https://docs.rocket.chat/docs/units).\n\n**Guidelines for assigning departments to a unit**\n- Permission required: `manage-livechat-departments`\n- If the user making the request is a [monitor](https://docs.rocket.chat/docs/monitors), they must be a supervisor of the specified unit.\n- If the user is not a monitor (such as an admin or [manager](https://docs.rocket.chat/docs/managers)), any unit can be associated to the department',
      ),
    }),
  )
  .output(
    type({
      'department?': type({
        'enabled?': 'boolean',
        'name?': 'string',
        'numAgents?': 'number.integer',
        'showOnRegistration?': 'boolean',
        '_updatedAt?': 'string',
        '_id?': 'string',
      }),
      'agents?': type(
        type({ 'agentId?': 'string', 'count?': 'number.integer', 'order?': 'number.integer' }),
      ).array(),
      'success?': 'boolean',
    }),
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
    type({
      _id: type('string'),
      'includeAgents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type({
      'department?': type({
        '_id?': 'string',
        'enabled?': 'boolean',
        'name?': 'string',
        'description?': 'string',
        'numAgents?': 'number.integer',
        'showOnRegistration?': 'boolean',
        '_updatedAt?': 'string',
      }),
      'agents?': type(
        type({
          '_id?': 'string',
          'agentId?': 'string',
          'departmentId?': 'string',
          'username?': 'string',
          'count?': 'number.integer',
          'order?': 'number.integer',
          '_updatedAt?': 'string',
        }),
      ).array(),
      'success?': 'boolean',
    }),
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
    type({
      _id: type('string'),
      department: type({
        enabled: type('boolean').describe(
          'Whether you want to enable the department. The value can be boolean true or false.',
        ),
        showOnRegistration: type('boolean').describe(
          'You can let visitors choose the department they want to talk to. The option will appear to your customer in the Livechat widget.\nThe value can be boolean true or false.',
        ),
        name: type('string').describe('The name of the department you are creating.'),
        email: type('string').describe('The email ID associated with the department.'),
        showOnOfflineForm: type('boolean').describe(
          'If you want your department to be displayed during off-business hours. The value can be boolean true or false.',
        ),
        'description?': type('string').describe('A description of your department.'),
      }).describe('The object which takes the department details.'),
      'agents?': type(
        type({
          'agentId?': type('string').describe(
            'The agent ID that you want to assign to the department.',
          ),
          'count?': 'string',
          'order?': 'string',
        }),
      ).array(),
      'departmentUnit?': type({
        '_id?': type('string').describe('The id of the unit to assign the department.'),
      }).describe(
        'Assign the department to a [unit](https://docs.rocket.chat/docs/units).\n\n**Guidelines for assigning departments to a unit**\n- Permission required: `manage-livechat-departments`\n- If the user making the request is a [monitor](https://docs.rocket.chat/docs/monitors), they must be a supervisor of the specified unit.\n- If the user is not a monitor (such as an admin or [manager](https://docs.rocket.chat/docs/managers)), any unit can be associated to the department.\n- Providing an empty object `({})`, undefined `({ _id: undefined})`, or null `({ _id: null})` for this parameter removes the department from the associated unit.',
      ),
    }),
  )
  .output(
    type({
      'department?': type({
        '_id?': 'string',
        'enabled?': 'boolean',
        'name?': 'string',
        'description?': 'string',
        'numAgents?': 'number.integer',
        'showOnRegistration?': 'boolean',
        '_updatedAt?': 'string',
      }),
      'agents?': type(
        type({
          '_id?': 'string',
          'agentId?': 'string',
          'departmentId?': 'string',
          'username?': 'string',
          'count?': 'number.integer',
          'order?': 'number.integer',
          '_updatedAt?': 'string',
        }),
      ).array(),
      'success?': 'boolean',
    }),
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
  .input(type({ _id: type('string') }))
  .output(type({ 'success?': 'boolean' }))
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
    type({
      selector: type('string'),
      'onlyMyDepartments?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'showArchived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type({
      'items?': type(type({ '_id?': 'string', 'name?': 'string' })).array(),
      'success?': 'boolean',
    }),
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
    type({
      _id: type('string'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown'),
    }),
  )
  .output(
    type({
      'agents?': type(
        type({
          '_id?': 'string',
          'agentId?': 'string',
          'departmentId?': 'string',
          '_updatedAt?': 'string',
          'count?': 'number.integer',
          'departmentEnabled?': 'boolean',
          'order?': 'number.integer',
          'username?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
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
    type({
      _id: type('string'),
      upsert: type(
        type({
          agentId: type('string').describe('The agent ID.'),
          username: type('string').describe('The user name of the agent.'),
        }),
      )
        .array()
        .describe('The object that contains the agent details.'),
      remove: type(type({}))
        .array()
        .describe('The object containing the details of the agent that you want to remove.'),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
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
  .input(type({ ids: type('string') }))
  .output(
    type({
      'departments?': type(
        type({
          '_id?': 'string',
          'enabled?': 'boolean',
          'name?': 'string',
          'description?': 'string',
          'showOnRegistration?': 'boolean',
          'showOnOfflineForm?': 'boolean',
          'requestTagBeforeClosingChat?': 'boolean',
          'email?': 'string',
          'chatClosingTags?': type(type({})).array(),
          'offlineMessageChannelName?': 'string',
          'abandonedRoomsCloseCustomMessage?': 'string',
          'waitingQueueMessage?': 'string',
          'departmentsAllowedToForward?': 'string',
          '_updatedAt?': 'string',
          'numAgents?': 'number.integer',
          'ancestors?': 'string[]',
          'maxNumberSimultaneousChat?': 'string',
          'type?': 'string',
          'visitorInactivityTimeoutInSeconds?': 'string',
          'parentId?': 'string',
        }),
      ).array(),
      'success?': 'boolean',
    }),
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
    type({
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      start: type('string'),
      end: type('string'),
      'answered?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'departmentId?': type('string'),
    }),
  )
  .output(
    type({
      'departments?': type(type({ 'rooms?': 'number.integer', '_id?': 'string' })).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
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
    type({
      start: type('string'),
      end: type('string'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'departmentId?': type('string'),
    }),
  )
  .output(
    type({
      'departments?': type(
        type({ '_id?': 'string', 'averageServiceTimeInSeconds?': 'number.integer' }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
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
    type({
      start: type('string'),
      end: type('string'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'departmentId?': type('string'),
    }),
  )
  .output(
    type({
      'departments?': type(
        type({ '_id?': 'string', 'averageChatDurationTimeInSeconds?': 'number.integer' }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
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
    type({
      start: type('string'),
      end: type('string'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'departmentId?': type('string'),
    }),
  )
  .output(
    type({
      'departments?': type(
        type({
          '_id?': 'string',
          'chats?': 'number.integer',
          'serviceTimeDuration?': 'number.integer',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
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
    type({
      start: type('string'),
      end: type('string'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'departmentId?': type('string'),
    }),
  )
  .output(
    type({
      'departments?': type(
        type({ '_id?': 'string', 'averageWaitingTimeInSeconds?': 'number.integer' }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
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
    type({
      start: type('string'),
      end: type('string'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'departmentId?': type('string'),
    }),
  )
  .output(
    type({
      'departments?': type(
        type({ 'numberOfTransferredRooms?': 'number.integer', '_id?': 'string' }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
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
    type({
      start: type('string'),
      end: type('string'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'departmentId?': type('string'),
    }),
  )
  .output(
    type({
      'departments?': type(type({ 'abandonedRooms?': 'number.integer', '_id?': 'string' })).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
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
    type({
      start: type('string'),
      end: type('string'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'departmentId?': type('string'),
    }),
  )
  .output(
    type({
      'departments?': type(
        type({ '_id?': 'string', 'percentageOfAbandonedChats?': 'number.integer' }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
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
    type({
      'departments?': type(
        type({
          '_id?': 'string',
          'enabled?': 'boolean',
          'showOnRegistration?': 'boolean',
          'name?': 'string',
          'email?': 'string',
          'showOnOfflineForm?': 'boolean',
          'type?': 'string',
          '_updatedAt?': 'string',
          'abandonedRoomsCloseCustomMessage?': 'string',
          'allowReceiveForwardOffline?': 'boolean',
          'chatClosingTags?': type(type({})).array(),
          'departmentsAllowedToForward?': type(type({})).array(),
          'description?': 'string',
          'fallbackForwardDepartment?': 'string',
          'offlineMessageChannelName?': 'string',
          'requestTagBeforeClosingChat?': 'boolean',
          'waitingQueueMessage?': 'string',
          'numAgents?': 'number.integer',
          'ancestors?': 'string[]',
          'parentId?': 'string',
          'archived?': 'boolean',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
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
  .input(type({ _id: type('string') }))
  .output(type({ 'success?': 'boolean' }))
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
  .input(type({ _id: type('string') }))
  .output(type({ 'success?': 'boolean' }))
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
  .output(type({ 'isDepartmentCreationAvailable?': 'boolean', 'success?': 'boolean' }))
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
    type({
      'customFieldId?': type('string').describe(
        'If you want to update an existing custom field, enter the `field` value.',
      ),
      customFieldData: type({
        'field?': type('string').describe('Enter a value for the field.'),
        'label?': type('string').describe('Enter a label for the field.'),
        'visibility?': type('string').describe(
          'The only options are `hidden` or `visible`. When visible, the custom field is displayed in the contact or room info for agents.',
        ),
        'scope?': type('string').describe(
          'Set the scope of the custom field. The options are: `visitor` and `room`.\r\nRefer to the user guide for details.',
        ),
        'type?': type('string').describe(
          'Set the input type of this field. The options are: `input` and `select`.',
        ),
        'searchable?': type('boolean').describe(
          'Set whether or not searching in the Omnichannel Contact Center can be done with the custom field.',
        ),
        'regexp?': type('string').describe(
          'Validate the values entered for the custom field using regular expressions. For example, [a-z]. This means that the custom field only accepts lowercase letters. Any other characters will display an error message.',
        ),
        'required?': type('boolean').describe('Set whether or not this field should be mandatory.'),
        'defaultValue?': type('string').describe('Enter a default value for the field.'),
        'options?': type('string').describe(
          'If the field `type` is `select`, enter the options that users can select. The values must be comma-separated.',
        ),
        'public?': type('boolean').describe(
          'If enabled, the custom field will be displayed in external applications, such as Livechat.',
        ),
      }).describe('In this object, provide the custom field data.'),
    }),
  )
  .output(
    type({
      'customField?': type({
        'label?': 'string',
        'scope?': 'string',
        'visibility?': 'string',
        'type?': 'string',
        'searchable?': 'boolean',
        'regexp?': 'string',
        'required?': 'boolean',
        'defaultValue?': 'string',
        'options?': 'string',
        'public?': 'boolean',
        '_updatedAt?': 'string',
      }),
      'success?': 'boolean',
    }),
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
    type({
      token: type('string').describe('The visitor token.'),
      key: type('string').describe('The custom field.'),
      value: type('string').describe('The value you want to set for the custom field.'),
      overwrite: type('boolean').describe('Overwrite the value of the custom field.'),
    }),
  )
  .output(
    type({
      'field?': type({ 'key?': 'string', 'value?': 'string', 'overwrite?': 'boolean' }),
      'success?': 'boolean',
    }),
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
    type({
      token: type('string').describe('The visitor token.'),
      customFields: type(
        type({
          key: type('string').describe('The custom field.'),
          value: type('string').describe('The value you want to set for the custom field.'),
          overwrite: type('boolean').describe('Overwrite the value of the custom field.'),
        }),
      )
        .array()
        .describe('The object in which you must enter the custom field information.'),
    }),
  )
  .output(
    type({
      'fields?': type(
        type({ 'Key?': 'string', 'value?': 'string', 'overwrite?': 'boolean' }),
      ).array(),
      'success?': 'boolean',
    }),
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
    type({
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown'),
      'text?': type('string'),
    }),
  )
  .output(
    type({
      'customFields?': type(
        type({
          '_id?': 'string',
          'label?': 'string',
          'scope?': 'string',
          'visibility?': 'string',
          'regexp?': 'string',
          'searchable?': 'boolean',
          'type?': 'string',
          'required?': 'boolean',
          'defaultValue?': 'string',
          'options?': 'string',
          'public?': 'boolean',
          '_updatedAt?': 'string',
          'id?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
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
  .input(type({ _id: type('string') }))
  .output(
    type({
      'customField?': type({
        '_id?': 'string',
        'label?': 'string',
        'scope?': 'string',
        'visibility?': 'string',
        'regexp?': 'string',
        'searchable?': 'boolean',
        'type?': 'string',
        'required?': 'boolean',
        'defaultValue?': 'string',
        'options?': 'string',
        'public?': 'boolean',
        '_updatedAt?': 'string',
        'id?': 'string',
      }),
      'success?': 'boolean',
    }),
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
    type({
      customFieldId: type('string').describe(
        'Enter the custom field name that you want to delete.',
      ),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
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
    type({
      token: type('string').describe('Enter the visitor token.'),
      'rid?': type('string').describe('Enter the room ID.'),
      pageInfo: type({
        change: 'string',
        title: 'string',
        location: type({ href: 'string' }),
      }).describe('Enter the page information'),
    }),
  )
  .output(
    type({
      'page?': type({
        'msg?': 'string',
        'navigation?': type({
          'page?': type({
            'change?': 'string',
            'title?': 'string',
            'location?': type({ 'href?': 'string' }),
          }),
          'token?': 'string',
        }),
      }),
      'success?': 'boolean',
    }),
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
    type({
      rid: type('string').describe('The room ID.'),
      token: type('string').describe('The visitor token.'),
      email: type('string').describe("The visitor's email ID where the transcript should be sent."),
    }),
  )
  .output(type({ 'message?': 'string', 'success?': 'boolean' }))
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
    type({
      rid: type('string'),
      email: type('string').describe('The email address where the transcript should be sent.'),
      subject: type('string').describe('The subject of the email.'),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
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
  .input(type({ rid: type('string') }))
  .output(type({ 'success?': 'boolean' }))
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
  .input(type({ rid: type('string') }))
  .output(type({ 'success?': 'boolean' }))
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
  .input(type({ agentId: type('string') }))
  .output(
    type({
      'departments?': type(
        type({
          '_id?': 'string',
          'agentId?': 'string',
          'departmentId?': 'string',
          '_updatedAt?': 'string',
          'count?': 'number.integer',
          'departmentEnabled?': 'boolean',
          'order?': 'number.integer',
          'username?': 'string',
        }),
      ).array(),
      'success?': 'boolean',
    }),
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
    type({
      start: type('string'),
      end: type('string'),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      'agents?': type(
        type({
          '_id?': 'string',
          'username?': 'string',
          'averageServiceTimeInSeconds?': 'number.integer',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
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
    type({
      start: type('string'),
      end: type('string'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      'agents?': type(
        type({
          'chats?': 'number.integer',
          '_id?': 'string',
          'username?': 'string',
          'serviceTimeDuration?': 'number.integer',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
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
    type({
      start: type('string'),
      end: type('string'),
      'fullReport?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      'agents?': type(
        type({
          'serviceHistory?': type(type({ 'startedAt?': 'string', 'stoppedAt?': 'string' })).array(),
          'availableTimeInSeconds?': 'number.integer',
          'username?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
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
    type({
      'appearance?': type(
        type({
          '_id?': 'string',
          'type?': 'string',
          'group?': 'string',
          'public?': 'boolean',
          'i18nLabel?': 'string',
          'packageValue?': 'boolean',
          'valueSource?': 'string',
          'hidden?': 'boolean',
          'blocked?': 'boolean',
          'sorter?': 'number.integer',
          'i18nDescription?': 'string',
          'autocomplete?': 'boolean',
          'ts?': 'string',
          '_updatedAt?': 'string',
          'createdAt?': 'string',
          'value?': 'boolean',
          'secret?': 'boolean',
          'section?': 'string',
          'enterprise?': 'boolean',
          'requiredOnWizard?': 'boolean',
          'env?': 'boolean',
          'enableQuery?': 'string',
          'editor?': 'string',
          'packageEditor?': 'string',
        }),
      ).array(),
      'success?': 'boolean',
    }),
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
  .input(type(type({ _id: 'string', value: 'boolean' })).array())
  .output(type({ 'success?': 'boolean' }))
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
    type({
      'name?': type('string'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown'),
    }),
  )
  .output(
    type({
      'businessHours?': type(
        type({
          '_id?': 'string',
          'name?': 'string',
          'active?': 'boolean',
          'type?': 'string',
          'ts?': 'string',
          'workHours?': type(
            type({
              'day?': 'string',
              'start?': type({
                'time?': 'string',
                'utc?': type({ 'dayOfWeek?': 'string', 'time?': 'string' }),
                'cron?': type({ 'dayOfWeek?': 'string', 'time?': 'string' }),
              }),
              'finish?': type({
                'time?': 'string',
                'utc?': type({ 'dayOfWeek?': 'string', 'time?': 'string' }),
                'cron?': type({ 'dayOfWeek?': 'string', 'time?': 'string' }),
              }),
              'open?': 'boolean',
            }),
          ).array(),
          'timezone?': type({ 'name?': 'string', 'utc?': 'string' }),
          '_updatedAt?': 'string',
          'departmentsToApplyBusinessHour?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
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
    type({
      'businessHour?': type({
        '_id?': 'string',
        'name?': 'string',
        'active?': 'boolean',
        'type?': 'string',
        'ts?': 'string',
        'workHours?': type(
          type({
            'day?': 'string',
            'start?': type({
              'time?': 'string',
              'utc?': type({ 'dayOfWeek?': 'string', 'time?': 'string' }),
              'cron?': type({ 'dayOfWeek?': 'string', 'time?': 'string' }),
            }),
            'finish?': type({
              'time?': 'string',
              'utc?': type({ 'dayOfWeek?': 'string', 'time?': 'string' }),
              'cron?': type({ 'dayOfWeek?': 'string', 'time?': 'string' }),
            }),
            'code?': 'number.integer',
            'open?': 'boolean',
          }),
        ).array(),
        'timezone?': type({ 'name?': 'string', 'utc?': 'string' }),
        '_updatedAt?': 'string',
      }),
      'success?': 'boolean',
    }),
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
    type({
      _id: type('string').describe('Enter the business hour ID that you want to delete.'),
      type: type('string').describe(
        'Enter the type of the business hour. It can be `default` or `custom`.',
      ),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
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
    type({
      name: type('string').describe('Enter a name for the business hour.'),
      timezoneName: type('string').describe(
        'Enter the timezone for the business hour. You can view the list of time zones from the Business Hours settings in the workspace.',
      ),
      daysOpen: type('string[]').describe(
        'Enter the days of the week that the business hour will apply to.',
      ),
      departmentsToApplyBusinessHour: type('string').describe(
        'Enter the department ID to which the business hour must be applied.',
      ),
      active: type('boolean').describe(
        'Enter whether or not the business hour must be active as soon as it is created.',
      ),
      type: type('string').describe(
        'Enter the type of the business hour. It can be `default` or `custom`.',
      ),
      workHours: type(
        type({
          day: type('string').describe('Enter the day of the week.'),
          start: type('string').describe('Enter the start time of the business hour.'),
          finish: type('string').describe('Enter the end time of the business hour.'),
          open: type('boolean').describe(
            'Enter whether or not this work hour is active. If you set this as `false`, the work hour will not be included in the business hour.',
          ),
        }),
      )
        .array()
        .describe(
          'Enter the work hours for each open day. Make sure to include the day you have added to the `daysOpen` parameter. Otherwise, it will not be included in the business hour.',
        ),
      '_id?': type('string').describe('Use this parameter to update an existing business hour.'),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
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
  .input(type({ start: type('string'), end: type('string'), 'departmentId?': type('string') }))
  .output(
    type({
      'totalizers?': type(type({ 'title?': 'string', 'value?': 'number.integer' })).array(),
      'success?': 'boolean',
    }),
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
  .input(type({ start: type('string'), end: type('string'), 'departmentId?': type('string') }))
  .output(
    type({
      'totalizers?': type(type({ 'title?': 'string', 'value?': 'string' })).array(),
      'success?': 'boolean',
    }),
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
  .input(type({ start: type('string'), end: type('string'), 'departmentId?': type('string') }))
  .output(type({}))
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
  .input(type({ start: type('string'), end: type('string'), 'departmentId?': type('string') }))
  .output(
    type({
      'totalizers?': type(type({ 'title?': 'string', 'value?': 'string' })).array(),
      'success?': 'boolean',
    }),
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
  .input(type({ start: type('string'), end: type('string'), 'departmentId?': type('string') }))
  .output(
    type({
      'open?': 'number.integer',
      'closed?': 'number.integer',
      'queued?': 'number.integer',
      'onhold?': 'number.integer',
      'success?': 'boolean',
    }),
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
  .input(type({ start: type('string'), end: type('string'), 'departmentId?': type('string') }))
  .output(
    type({
      'test.cat?': type({ 'open?': 'number.integer', 'closed?': 'number.integer' }),
      'success?': 'boolean',
    }),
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
  .input(type({ 'departmentId?': type('string') }))
  .output(
    type({
      '_id?': 'string',
      'offline?': 'number.integer',
      'away?': 'number.integer',
      'busy?': 'number.integer',
      'available?': 'number.integer',
      'success?': 'boolean',
    }),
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
  .input(type({ start: type('string'), end: type('string'), 'departmentId?': type('string') }))
  .output(
    type({
      'Test?': type({ 'open?': 'number.integer', 'closed?': 'number.integer' }),
      'Sales?': type({ 'open?': 'number.integer', 'closed?': 'number.integer' }),
      'Finance?': type({ 'open?': 'number.integer', 'closed?': 'number.integer' }),
      'success?': 'boolean',
    }),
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
  .input(type({ start: type('string'), end: type('string'), 'departmentId?': type('string') }))
  .output(
    type({
      'response?': type({ 'avg?': 'number.integer', 'longest?': 'number.integer' }),
      'reaction?': type({ 'avg?': 'number.integer', 'longest?': 'number.integer' }),
      'chatDuration?': type({ 'avg?': 'number.integer', 'longest?': 'number.integer' }),
      'success?': 'boolean',
    }),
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
    type({
      start: type('string'),
      end: type('string'),
      chartName: type('string'),
      'departmentId?': type('string'),
    }),
  )
  .output(
    type({
      'chartLabel?': 'string',
      'dataLabels?': 'string[]',
      'dataPoints?': 'number.integer[]',
      'success?': 'boolean',
    }),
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
    type({
      'department?': type('string'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown'),
    }),
  )
  .output(
    type({
      'inquiries?': type(
        type({
          '_id?': 'string',
          'rid?': 'string',
          'name?': 'string',
          'ts?': 'string',
          'status?': 'string',
        }),
      ).array(),
      'offset?': 'number.integer',
      'count?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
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
    type({
      inquiryId: type('string').describe('The inquiry ID.'),
      'userId?': type('string').describe(
        "The user's (agent) ID who is taking the inquiry. The user must have `view-l-room` permission.",
      ),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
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
    type({
      'department?': type('string'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown'),
    }),
  )
  .output(
    type({
      'inquiries?': type(
        type({
          '_id?': 'string',
          'rid?': 'string',
          'name?': 'string',
          'ts?': 'string',
          'department?': 'string',
          'message?': 'string',
          'status?': 'string',
          'v?': type({
            '_id?': 'string',
            'username?': 'string',
            'token?': 'string',
            'status?': 'string',
          }),
          't?': 'string',
          'queueOrder?': 'number.integer',
          'estimatedWaitingTimeQueue?': 'number.integer',
          'estimatedServiceTimeAt?': 'string',
          '_updatedAt?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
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
  .input(type({ roomId: type('string') }))
  .output(
    type({
      'inquiry?': type({
        '_id?': 'string',
        'rid?': 'string',
        'name?': 'string',
        'ts?': 'string',
        'message?': 'string',
        'status?': 'string',
        'v?': type({
          '_id?': 'string',
          'username?': 'string',
          'token?': 'string',
          'status?': 'string',
          'activity?': 'string[]',
        }),
        't?': 'string',
        'priorityWeight?': 'number.integer',
        'estimatedWaitingTimeQueue?': 'number.integer',
        'source?': type({ 'type?': 'string' }),
        '_updatedAt?': 'string',
        'lastMessage?': type({
          '_id?': 'string',
          'rid?': 'string',
          'msg?': 'string',
          'ts?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          '_updatedAt?': 'string',
          'urls?': type(type({})).array(),
          'mentions?': type(type({})).array(),
          'channels?': type(type({})).array(),
          'md?': type(
            type({
              'type?': 'string',
              'value?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
            }),
          ).array(),
        }),
        'takenAt?': 'string',
      }),
      'success?': 'boolean',
    }),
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
    type({
      roomId: type('string').describe('The room ID.'),
      sla: type('string').describe('Name or ID of the SLA policy.'),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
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
    type({
      roomId: type('string').describe('Enter the room ID that you want to return to the queue.'),
      'departmentId?': type('string').describe('Enter the department ID that the chat is part of.'),
    }),
  )
  .output(type({ 'result?': 'boolean', 'success?': 'boolean' }))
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
    type({
      'settings?': type(
        type({
          '_id?': 'string',
          '_updatedAt?': 'string',
          'autocomplete?': 'boolean',
          'blocked?': 'boolean',
          'createdAt?': 'string',
          'group?': 'string',
          'hidden?': 'boolean',
          'i18nDescription?': 'string',
          'i18nLabel?': 'string',
          'packageValue?': 'string',
          'secret?': 'boolean',
          'section?': 'string',
          'sorter?': 'number.integer',
          'ts?': 'string',
          'type?': 'string',
          'value?': 'string',
          'valueSource?': 'string',
          'meteorSettingsValue?': 'string',
        }),
      ).array(),
      'success?': 'boolean',
    }),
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
    type({
      'departmentId?': type('string'),
      'agentId?': type('string'),
      'includeOfflineAgents?': type('string'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown'),
    }),
  )
  .output(
    type({
      'queue?': type(
        type({
          'chats?': 'number.integer',
          'user?': type({ '_id?': 'string', 'username?': 'string', 'status?': 'string' }),
          'department?': type({ '_id?': 'string', 'name?': 'string' }),
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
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
    type({
      service: type('string'),
      'From?': type('string'),
      'To?': type('string'),
      'Body?': type('string'),
      'ToCountry?': type('string'),
      'ToState?': type('string'),
      'ToCity?': type('string'),
      'ToZip?': type('string'),
      'FromCountry?': type('string'),
      'FromState?': type('string'),
      'FromCity?': type('string'),
      'FromZip?': type('string'),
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
    type({
      'config?': type({
        'previewRoom?': 'boolean',
        'showConnecting?': 'boolean',
        'showQueue?': 'boolean',
        'showQueueLink?': 'boolean',
        'returnQueue?': 'boolean',
        'enableTriggerAction?': 'boolean',
        'autoAssignAgent?': 'boolean',
      }),
      'success?': 'boolean',
    }),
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
    type({
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown'),
    }),
  )
  .output(
    type({
      'triggers?': type(
        type({
          '_id?': 'string',
          'name?': 'string',
          'description?': 'string',
          'enabled?': 'boolean',
          'runOnce?': 'boolean',
          'conditions?': type(type({ 'name?': 'string', 'value?': 'string' })).array(),
          'actions?': type(
            type({ 'name?': 'string', 'params?': type({ 'sender?': 'string', 'msg?': 'string' }) }),
          ).array(),
          '_updatedAt?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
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
    type({
      '_id?': type('string').describe('If you want to update a trigger, enter the trigger ID.'),
      name: type('string').describe('Enter a name for the trigger.'),
      description: type('string').describe('Enter a description for the trigger.'),
      enabled: type('boolean').describe('Whether the trigger is enabled for use or not.'),
      runOnce: type('boolean').describe(
        'Whether the trigger will be run only once for each visitor.',
      ),
      conditions: type(
        type({
          'name?': type('string').describe(
            'The condition that should take place for the trigger to execute. The possible values are:\n* `time-on-site`: The amount of time a visitor is on the site.\n* `page-url`: The site URL that a visitor visits.\n* `chat-opened-by-visitor`: The chat is opened by the visitor.\n* `after-guest-registration`: The guest is registered to the chat.',
          ),
          'value?': type('number | string').describe(
            'Enter the value of the `page-url` (string) or the `time-on-site`, in seconds (number). Otherwise, you can enter `null`.',
          ),
        }),
      )
        .array()
        .describe('Enter the conditions for the trigger to execute.'),
      actions: type(
        type({
          'name?': type('string').describe(
            'The name of the trigger action that takes place. The possible values are:\r\n* `send-message`: A message is sent to the visitor.\r\n* `use-external-service`: An external service is used for the trigger action.',
          ),
          'params?': type({
            'sender?': type('string').describe(
              'The sender of the trigger action. The possible values are:\r\n* `queue`: Impersonate the next available agent in the queue.\r\n* `custom`: Use a specific agent or bot.',
            ),
            'name?': type('string').describe(
              'Enter the name of the agent or bot that you want to use, if the `sender` is `custom`.',
            ),
            'msg?': type('string').describe(
              'Enter a message for the visitor, if the action `name` is `send-message`.',
            ),
            'serviceUrl?': type('string').describe(
              'Enter the external service URL you want to use, if the action `name` is `use-external-service`.',
            ),
            'serviceTimeout?': type('number').describe(
              'Enter the service timeout value, in seconds, if the action `name` is `use-external-service`.',
            ),
            'serviceFallbackMessage?': type('string').describe(
              'Enter a message when the service is not accessible, if the action `name` is `use-external-service`.',
            ),
          }).describe('Enter the parameter values for the trigger action.'),
        }),
      )
        .array()
        .describe('The actions that take place once the trigger is executed.'),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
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
  .input(type({ _id: type('string') }))
  .output(
    type({
      'trigger?': type({
        '_id?': 'string',
        'name?': 'string',
        'description?': 'string',
        'enabled?': 'boolean',
        'runOnce?': 'boolean',
        'conditions?': type(type({ 'name?': 'string', 'value?': 'string' })).array(),
        'actions?': type(
          type({ 'name?': 'string', 'params?': type({ 'sender?': 'string', 'msg?': 'string' }) }),
        ).array(),
        '_updatedAt?': 'string',
      }),
      'success?': 'boolean',
    }),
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
  .input(type({ _id: type('string') }))
  .output(type({ 'success?': 'boolean' }))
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
    type({
      webhookUrl: type('string').describe('Enter the external webhook URL.'),
      timeout: type('string').describe(
        'Enter the time in milliseconds to wait for the external service to respond before cancelling the request.',
      ),
      fallbackMessage: type('string').describe('Enter the message to send after the timeout ends.'),
    }),
  )
  .output(
    type({
      'triggerId?': 'string',
      'response?': type({
        'statusCode?': 'number.integer',
        'contents?': type(type({ 'msg?': 'string', 'order?': 'number.integer' })).array(),
      }),
      'success?': 'boolean',
    }),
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
    type({
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown'),
      'text?': type('string'),
    }),
  )
  .output(
    type({
      'monitors?': type(
        type({
          '_id?': 'string',
          'username?': 'string',
          'emails?': type(type({ 'address?': 'string', 'verified?': 'boolean' })).array(),
          'status?': 'string',
          'name?': 'string',
          'statusLivechat?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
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
  .input(type({ username: type('string') }))
  .output(
    type({
      '_id?': 'string',
      'username?': 'string',
      'emails?': type(type({ 'address?': 'string', 'verified?': 'boolean' })).array(),
      'status?': 'string',
      'name?': 'string',
      'statusLivechat?': 'string',
      'livechat?': type({ 'maxNumberSimultaneousChat?': 'string' }),
      'success?': 'boolean',
    }),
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
    type({
      username: type('string').describe(
        'Enter the username that you want to remove as the monitor.',
      ),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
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
    type({
      username: type('string').describe('Enter the username that you want to add as monitor.'),
    }),
  )
  .output(
    type({ '_id?': 'string', 'username?': 'string', 'roles?': 'string[]', 'success?': 'boolean' }),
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
    type({
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown'),
      'text?': type('string'),
    }),
  )
  .output(
    type({
      'priorities?': type(
        type({
          '_id?': 'string',
          'i18n?': 'string',
          'sortItem?': 'number.integer',
          'dirty?': 'boolean',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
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
  .input(type({ priorityId: type('string') }))
  .output(
    type({
      '_id?': 'string',
      'i18n?': 'string',
      'sortItem?': 'number.integer',
      'dirty?': 'boolean',
      'success?': 'boolean',
    }),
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
    type({
      priorityId: type('string'),
      name: type('string').describe('The name of the priority.'),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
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
  .output(type({ 'reset?': 'boolean', 'success?': 'boolean' }))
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
  .output(type({ 'success?': 'boolean' }))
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
    type({
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'text?': type('string'),
      'department?': type('string'),
      'viewAll?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': type('unknown'),
    }),
  )
  .output(
    type({
      'tags?': type(
        type({
          '_id?': 'string',
          'name?': 'string',
          'numDepartments?': 'number.integer',
          'departments?': 'string[]',
          '_updatedAt?': 'string',
          'description?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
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
  .input(type({ tagId: type('string') }))
  .output(
    type({
      '_id?': 'string',
      'name?': 'string',
      'numDepartments?': 'number.integer',
      'departments?': 'string[]',
      '_updatedAt?': 'string',
      'description?': 'string',
      'success?': 'boolean',
    }),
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
  .input(type({ id: type('string').describe('Enter the tag ID that you want to delete.') }))
  .output(type({ 'success?': 'boolean' }))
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
    type({
      tagData: type({
        'name?': type('string').describe('Enter a name for the tag.'),
        'description?': type('string').describe("Enter the tag's description."),
      }),
      'tagDepartments?': type('string[]').describe(
        'Enter the department IDs that can use this tag.',
      ),
      '_id?': type('string').describe('Use this parameter to update an existing tag.'),
    }),
  )
  .output(
    type({
      'name?': 'string',
      'description?': 'string',
      'numDepartments?': 'number.integer',
      'departments?': 'string[]',
      '_id?': 'string',
      'success?': 'boolean',
    }),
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
    type({
      'text?': type('string'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown'),
    }),
  )
  .output(
    type({
      'units?': type(
        type({
          '_id?': 'string',
          'name?': 'string',
          'visibility?': 'string',
          'type?': 'string',
          'numMonitors?': 'number.integer',
          'numDepartments?': 'number.integer',
          '_updatedAt?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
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
    type({
      unitData: type({
        name: type('string').describe('The name of the unit that you are creating.'),
        visibility: type('string').describe(
          'The visibility of the unit. For example, `public` or `private`.',
        ),
      }).describe('The object containing the unit information.'),
      unitMonitors: type(
        type({
          monitorId: type('string').describe('The monitor ID that you want to add to the unit.'),
          username: type('string').describe('The user name of the monitor.'),
        }),
      )
        .array()
        .describe('The object containing the unit monitors information.'),
      unitDepartments: type(
        type({
          departmentId: type('string').describe(
            'The department ID that you want to add to the unit.',
          ),
        }),
      )
        .array()
        .describe('The object containing the department information.'),
    }),
  )
  .output(
    type({
      'name?': 'string',
      'visibility?': 'string',
      'type?': 'string',
      'numMonitors?': 'number.integer',
      'numDepartments?': 'number.integer',
      '_updatedAt?': 'string',
      '_id?': 'string',
      'success?': 'boolean',
    }),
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
  .input(type({ id: type('string') }))
  .output(
    type({
      '_id?': 'string',
      'name?': 'string',
      'visibility?': 'string',
      'type?': 'string',
      'numMonitors?': 'number.integer',
      'numDepartments?': 'number.integer',
      '_updatedAt?': 'string',
      'success?': 'boolean',
    }),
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
    type({
      id: type('string'),
      unitData: type({
        name: type('string').describe('The name of the unit that you are creating.'),
        visibility: type('string').describe(
          'The visibility of the unit. For example, `public` or `private`.',
        ),
      }).describe('The object containing the unit data.'),
      unitMonitors: type(
        type({
          monitorId: type('string').describe('The monitor ID that you want to add to the unit.'),
          username: type('string').describe('The user name of the monitor.'),
        }),
      )
        .array()
        .describe('The object containing the unit monitors information.'),
      unitDepartments: type(
        type({
          departmentId: type('string').describe(
            'The department ID that you want to add to the unit.',
          ),
        }),
      )
        .array()
        .describe('The object containing the department information.'),
    }),
  )
  .output(
    type({
      'name?': 'string',
      'visibility?': 'string',
      'type?': 'string',
      'numMonitors?': 'number.integer',
      'numDepartments?': 'number.integer',
      '_updatedAt?': 'string',
      '_id?': 'string',
      'success?': 'boolean',
    }),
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
  .input(type({ id: type('string') }))
  .output(type({ 'success?': 'boolean' }))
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
  .input(type({ unitId: type('string') }))
  .output(
    type({
      'monitors?': type(
        type({
          '_id?': 'string',
          'monitorId?': 'string',
          'unitId?': 'string',
          '_updatedAt?': 'string',
          'username?': 'string',
        }),
      ).array(),
      'success?': 'boolean',
    }),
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
    type({
      unitId: type('string'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'text?': type('string'),
      'onlyMyDepartments?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type({
      'departments?': type(
        type({
          '_id?': 'string',
          'enabled?': 'boolean',
          'name?': 'string',
          'description?': 'string',
          'showOnRegistration?': 'boolean',
          'showOnOfflineForm?': 'boolean',
          'requestTagBeforeClosingChat?': 'boolean',
          'email?': 'string',
          'chatClosingTags?': type(type({})).array(),
          'offlineMessageChannelName?': 'string',
          'abandonedRoomsCloseCustomMessage?': 'string',
          'waitingQueueMessage?': 'string',
          'departmentsAllowedToForward?': type(type({})).array(),
          'fallbackForwardDepartment?': 'string',
          '_updatedAt?': 'string',
          'numAgents?': 'number.integer',
          'type?': 'string',
          'ancestors?': 'string[]',
          'parentId?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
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
    type({
      unitId: type('string'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      'departments?': type(
        type({
          '_id?': 'string',
          'enabled?': 'boolean',
          'name?': 'string',
          'description?': 'string',
          'showOnRegistration?': 'boolean',
          'showOnOfflineForm?': 'boolean',
          'requestTagBeforeClosingChat?': 'boolean',
          'email?': 'string',
          'chatClosingTags?': 'string[]',
          'offlineMessageChannelName?': 'string',
          'maxNumberSimultaneousChat?': 'string',
          'visitorInactivityTimeoutInSeconds?': 'string',
          'abandonedRoomsCloseCustomMessage?': 'string',
          'waitingQueueMessage?': 'string',
          'departmentsAllowedToForward?': 'string',
          '_updatedAt?': 'string',
          'numAgents?': 'number.integer',
          'ancestors?': 'string[]',
          'parentId?': 'string',
          'fallbackForwardDepartment?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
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
  .input(type({ start: type('string'), end: type('string') }))
  .output(
    type({
      'total?': 'number.integer',
      'data?': type(type({ 'label?': 'string', 'value?': 'number.integer' })).array(),
      'success?': 'boolean',
    }),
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
  .input(type({ start: type('string'), end: type('string'), 'sort?': type('unknown') }))
  .output(
    type({
      'total?': 'number.integer',
      'data?': type(type({ 'label?': 'string', 'value?': 'number.integer' })).array(),
      'unspecified?': 'number.integer',
      'success?': 'boolean',
    }),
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
  .input(type({ start: type('string'), end: type('string') }))
  .output(
    type({
      'total?': 'number.integer',
      'data?': type(type({ 'label?': 'string', 'value?': 'number.integer' })).array(),
      'unspecified?': 'number.integer',
      'success?': 'boolean',
    }),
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
  .input(type({ start: type('string'), end: type('string') }))
  .output(
    type({
      'total?': 'number.integer',
      'data?': type(type({ 'label?': 'string', 'value?': 'number.integer' })).array(),
      'unspecified?': 'number.integer',
      'success?': 'boolean',
    }),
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
  .input(type({ start: type('string'), end: type('string') }))
  .output(
    type({
      'total?': 'number.integer',
      'data?': type(type({ 'label?': 'string', 'value?': 'number.integer' })).array(),
      'success?': 'boolean',
    }),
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
    type({
      'text?': type('string'),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      'sla?': type(
        type({
          '_id?': 'string',
          'name?': 'string',
          'description?': 'string',
          'dueTimeInMinutes?': 'number.integer',
          '_updatedAt?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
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
    type({
      name: type('string').describe('The name of the SLA policy.'),
      description: type('string').describe('The SLA description.'),
      dueTimeInMinutes: type('number.integer').describe('The SLA due time.'),
    }),
  )
  .output(
    type({
      'sla?': type({
        'name?': 'string',
        'description?': 'string',
        'dueTimeInMinutes?': 'number.integer',
        '_id?': 'string',
      }),
      'success?': 'boolean',
    }),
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
  .input(type({ slaId: type('string') }))
  .output(
    type({
      '_id?': 'string',
      'name?': 'string',
      'description?': 'string',
      'dueTimeInMinutes?': 'number.integer',
      '_updatedAt?': 'string',
      'success?': 'boolean',
    }),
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
  .input(type({ slaId: type('string') }))
  .output(
    type({
      'sla?': type({
        'name?': 'string',
        'description?': 'string',
        'dueTimeInMinutes?': 'number.integer',
        '_updatedAt?': 'string',
        '_id?': 'string',
      }),
      'success?': 'boolean',
    }),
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
  .input(type({ slaId: type('string') }))
  .output(type({ 'success?': 'boolean' }))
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
    type({
      visitor: type({
        'name?': type('string').describe("The visitor's name."),
        'email?': type('string').describe("The visitor's email."),
        'department?': type('string').describe(
          'The department that the visitor wants to register to.',
        ),
        token: type('string').describe('Enter a random unique string as the visitor token.'),
        'phone?': type('string').describe("The visitor's phone number."),
        'username?': type('string').describe("The agent's username."),
        'customFields?': type(
          type({ 'key?': 'string', 'value?': 'string', 'overwrite?': 'boolean' }),
        )
          .array()
          .describe(
            'Enter the custom field key, value, and whether you want to overwrite this information.',
          ),
      }).describe('Enter the body parameters in the `visitor` object.'),
    }),
  )
  .output(
    type({
      'visitor?': type({
        '_id?': 'string',
        'username?': 'string',
        'status?': 'string',
        'ts?': 'string',
        '_updatedAt?': 'string',
        'name?': 'string',
        'phone?': type(type({ 'phoneNumber?': 'string' })).array(),
        'token?': 'string',
        'visitorEmails?': type(type({ 'address?': 'string' })).array(),
        'department?': 'string',
        'externalIds?': type(
          type({
            'appId?': type('string').describe(
              'ID of the omnichannel app that registered this identifier.',
            ),
            'entityId?': type('string').describe('External identifier value (e.g. Meta BSUID).'),
            'metadata?': type('unknown').describe(
              'Optional app-specific metadata (e.g. WhatsApp username).',
            ),
          }),
        )
          .array()
          .describe(
            "Channel-specific external identifiers (e.g. WhatsApp BSUID). Set by omnichannel apps via apps-engine, not through this REST endpoint's request body.",
          ),
      }),
      'success?': 'boolean',
    }),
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
  .input(type({ token: type('string') }))
  .output(
    type({
      'visitor?': type({
        '_id?': 'string',
        'username?': 'string',
        '_updatedAt?': 'string',
        'token?': 'string',
        'phone?': type(type({ 'phoneNumber?': 'string' })).array(),
        'visitorEmails?': type(type({ 'address?': 'string' })).array(),
        'name?': 'string',
        'livechatData?': type({ 'address?': 'string' }),
        'externalIds?': type(
          type({
            'appId?': type('string').describe(
              'ID of the omnichannel app that registered this identifier.',
            ),
            'entityId?': type('string').describe('External identifier value (e.g. Meta BSUID).'),
            'metadata?': type('unknown').describe(
              'Optional app-specific metadata (e.g. WhatsApp username).',
            ),
          }),
        )
          .array()
          .describe(
            "Channel-specific external identifiers (e.g. WhatsApp BSUID). Set by omnichannel apps via apps-engine, not through this REST endpoint's request body.",
          ),
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1LivechatVisitorToken = os
  .route({
    method: 'DELETE',
    path: '/api/v1/livechat/visitor/{token}',
    tags: ['Omnichannel Visitors'],
    summary: 'Delete Visitor',
  })
  .input(type({ token: type('string') }))
  .output(type({ 'visitor?': type({ '_id?': 'string', 'ts?': 'string' }), 'success?': 'boolean' }))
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
  .input(type({ visitorId: type('string') }))
  .output(
    type({
      'visitor?': type({
        '_id?': 'string',
        'username?': 'string',
        'status?': 'string',
        'ts?': 'string',
        '_updatedAt?': 'string',
        'name?': 'string',
        'phone?': type(type({ 'phoneNumber?': 'string' })).array(),
        'visitorEmails?': type(type({ 'address?': 'string' })).array(),
        'department?': 'string',
        'externalIds?': type(
          type({
            'appId?': type('string').describe(
              'ID of the omnichannel app that registered this identifier.',
            ),
            'entityId?': type('string').describe('External identifier value (e.g. Meta BSUID).'),
            'metadata?': type('unknown').describe(
              'Optional app-specific metadata (e.g. WhatsApp username).',
            ),
          }),
        )
          .array()
          .describe(
            "Channel-specific external identifiers (e.g. WhatsApp BSUID). Set by omnichannel apps via apps-engine, not through this REST endpoint's request body.",
          ),
      }),
      'success?': 'boolean',
    }),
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
  .input(type({ token: type('string') }))
  .output(
    type({
      'rooms?': type(
        type({
          '_id?': 'string',
          't?': 'string',
          'cl?': 'boolean',
          'servedBy?': type({ '_id?': 'string', 'username?': 'string', 'ts?': 'string' }),
        }),
      ).array(),
      'success?': 'boolean',
    }),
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
    type({
      term: type('string'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown'),
    }),
  )
  .output(
    type({
      'visitors?': type(
        type({
          '_id?': 'string',
          'username?': 'string',
          'name?': 'string',
          'visitorEmails?': type(type({ 'address?': 'string' })).array(),
          'lastChat?': type({ '_id?': 'string', 'ts?': 'string' }),
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LivechatVisitorsPagesVisitedRoomId = os
  .route({
    method: 'GET',
    path: '/api/v1/livechat/visitors.pagesVisited/{roomId}',
    tags: ['Omnichannel Visitors'],
    summary: 'Get Pages Visited by Livechat Visitor',
  })
  .input(type({ roomId: type('string') }))
  .output(
    type({
      'pages?': type(
        type({
          '_id?': 'string',
          't?': 'string',
          'ts?': 'string',
          'msg?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          'groupable?': 'boolean',
          'navigation?': type({
            'page?': type({
              'change?': 'string',
              'title?': 'string',
              'location?': type({ 'href?': 'string' }),
            }),
            'token?': 'string',
          }),
          'expireAt?': 'number.integer',
          '_updatedAt?': 'string',
          'rid?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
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
    type({
      roomId: type('string'),
      visitorId: type('string'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown'),
    }),
  )
  .output(
    type({
      'history?': type(
        type({
          '_id?': 'string',
          'msgs?': 'number.integer',
          'usersCount?': 'number.integer',
          'lm?': 'string',
          'fname?': 'string',
          't?': 'string',
          'ts?': 'string',
          'departmentId?': 'string',
          'v?': type({
            '_id?': 'string',
            'username?': 'string',
            'status?': 'string',
            'lastMessageTs?': 'string',
          }),
          'cl?': 'boolean',
          'open?': 'boolean',
          '_updatedAt?': 'string',
          'departmentAncestors?': 'string[]',
          'lastMessage?': type({
            '_id?': 'string',
            'rid?': 'string',
            'msg?': 'string',
            'alias?': 'string',
            'ts?': 'string',
            'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
            'unread?': 'boolean',
            '_updatedAt?': 'string',
            'urls?': type(type({})).array(),
            'mentions?': type(type({})).array(),
            'channels?': type(type({})).array(),
            'md?': type(
              type({
                'type?': 'string',
                'value?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
              }),
            ).array(),
            'newRoom?': 'boolean',
            'showConnecting?': 'boolean',
          }),
          'metrics?': type({
            'reaction?': type({ 'fd?': 'string', 'ft?': 'number', 'tt?': 'number' }),
            'response?': type({
              'avg?': 'number',
              'fd?': 'string',
              'ft?': 'number',
              'total?': 'number.integer',
              'tt?': 'number',
            }),
            'v?': type({ 'lq?': 'string' }),
          }),
          'waitingResponse?': 'boolean',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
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
    type({
      roomId: type('string'),
      visitorId: type('string'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown'),
      'searchText?': type('string'),
      'closedChatsOnly?': type('string'),
      'servedChatsOnly?': type('string'),
      'source?': type('string'),
    }),
  )
  .output(
    type({
      'history?': type(
        type({
          '_id?': 'string',
          'msgs?': 'number.integer',
          'fname?': 'string',
          'ts?': 'string',
          'v?': type({
            '_id?': 'string',
            'username?': 'string',
            'status?': 'string',
            'lastMessageTs?': 'string',
          }),
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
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
  .input(type({ selector: type('string') }))
  .output(
    type({
      'items?': type(
        type({
          '_id?': 'string',
          'username?': 'string',
          'name?': 'string',
          'custom_name?': 'string',
        }),
      ).array(),
      'success?': 'boolean',
    }),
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
    type({
      token: type('string').describe('The visitor token.'),
      status: type('string').describe(
        "The visitor's new status. Use `online`, `away`, `busy`, or `offline`.",
      ),
    }),
  )
  .output(type({ 'token?': 'string', 'status?': 'string', 'success?': 'boolean' }))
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
    type({
      'shortcut?': type('string'),
      'text?': type('string'),
      'scope?': type('string'),
      'tags?': type('string'),
      'departmentId?': type('string'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown'),
      'createdBy?': type('string'),
    }),
  )
  .output(
    type({
      'cannedResponses?': type(
        type({
          '_id?': 'string',
          'shortcut?': 'string',
          'text?': 'string',
          'scope?': 'string',
          'createdBy?': type({ '_id?': 'string', 'username?': 'string' }),
          '_createdAt?': 'string',
          '_updatedAt?': 'string',
          'tags?': 'string[]',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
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
    type({
      shortcut: type('string').describe('The shortcut to trigger the message snippet.'),
      text: type('string').describe('The message snippet.'),
      scope: type('string').describe(
        'The scope of the canned response. It can either be global, user or department.',
      ),
      'tags?': type('string[]').describe('The tags for your canned response.'),
      'departmentId?': type('string').describe(
        'The departmentId where the canned response belongs to. It is required if the scope is department.',
      ),
      '_id?': type('string').describe("The canned response's ID."),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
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
    type({
      'responses?': type(
        type({
          '_id?': 'string',
          'shortcut?': 'string',
          'text?': 'string',
          'scope?': 'string',
          'departmentId?': 'string',
          'createdBy?': type({ '_id?': 'string', 'username?': 'string' }),
          '_createdAt?': 'string',
          '_updatedAt?': 'string',
        }),
      ).array(),
      'success?': 'boolean',
    }),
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
  .input(type({ _id: type('string') }))
  .output(
    type({
      'cannedResponse?': type({
        '_id?': 'string',
        'shortcut?': 'string',
        'text?': 'string',
        'scope?': 'string',
        'userId?': 'string',
        'createdBy?': type({ '_id?': 'string', 'username?': 'string' }),
        '_createdAt?': 'string',
        '_updatedAt?': 'string',
      }),
      'success?': 'boolean',
    }),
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
  .input(type({ _id: type('string') }))
  .output(type({ 'success?': 'boolean' }))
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
    type({
      token: type('string').describe('The visitor token.'),
      rid: type('string').describe('The room ID.'),
      msg: type('string').describe('The message to send to the visitor.'),
      '_id?': type('string').describe(
        'If you do not enter any value, a message ID is automatically generated. If you want to override the message ID in the database with your own, enter a random unique string.',
      ),
      'agent?': type({ 'agentId?': 'string', 'username?': 'string' }).describe(
        'Enter the ID and the username of the agent to whom you want to send the message.',
      ),
    }),
  )
  .output(
    type({
      'message?': type({
        '_id?': 'string',
        'rid?': 'string',
        'msg?': 'string',
        'token?': 'string',
        'alias?': 'string',
        'ts?': 'string',
        'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
        '_updatedAt?': 'string',
        'urls?': type(type({})).array(),
        'mentions?': type(type({})).array(),
        'channels?': type(type({})).array(),
        'md?': type(
          type({
            'type?': 'string',
            'value?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
          }),
        ).array(),
      }),
      'success?': 'boolean',
    }),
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
    type({
      visitor: type({ 'token?': 'string' }).describe('The vistor token.'),
      messages: type(type({ 'msg?': 'string' }))
        .array()
        .describe('The array of messages.'),
    }),
  )
  .output(
    type({
      'messages?': type(type({ 'username?': 'string', 'msg?': 'string', 'ts?': 'string' })).array(),
      'success?': 'boolean',
    }),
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
  .input(type({ _id: type('string'), token: type('string'), rid: type('string') }))
  .output(
    type({
      'message?': type({
        '_id?': 'string',
        'rid?': 'string',
        'msg?': 'string',
        'token?': 'string',
        'alias?': 'string',
        'ts?': 'string',
        'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
        'unread?': 'boolean',
        '_updatedAt?': 'string',
        'urls?': type(type({})).array(),
        'mentions?': type(type({})).array(),
        'channels?': type(type({})).array(),
        'md?': type(
          type({
            'type?': 'string',
            'value?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
          }),
        ).array(),
      }),
      'success?': 'boolean',
    }),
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
    type({
      _id: type('string'),
      'token?': type('string').describe('The visitor token.'),
      'rid?': type('string').describe('The room ID.'),
      'msg?': type('string').describe('The updated message that you want to send.'),
    }),
  )
  .output(
    type({
      'message?': type({
        '_id?': 'string',
        'msg?': 'string',
        'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
        'ls?': 'string',
      }),
      'success?': 'boolean',
    }),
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
    type({
      _id: type('string'),
      token: type('string').describe('The visitor token.'),
      rid: type('string').describe('The room ID.'),
    }),
  )
  .output(type({ 'message?': type({ '_id?': 'string', 'ls?': 'string' }), 'success?': 'boolean' }))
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
    type({
      rid: type('string'),
      token: type('string'),
      'ls?': type('unknown'),
      'end?': type('unknown'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(
    type({
      'messages?': type(
        type({
          '_id?': 'string',
          'rid?': 'string',
          'msg?': 'string',
          'token?': 'string',
          'alias?': 'string',
          'ls?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          'mentions?': type(type({})).array(),
          'channels?': type(type({})).array(),
          '_updatedAt?': 'string',
          'editedAt?': 'string',
          'editedBy?': type({ '_id?': 'string', 'username?': 'string' }),
          'urls?': type(type({})).array(),
        }),
      ).array(),
      'success?': 'boolean',
    }),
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
    type({
      name: type('string').describe('Message name.'),
      email: type('string').describe('The visitor email.'),
      message: type('string').describe('Message text.'),
      department: type('string').describe('The department name.'),
      host: type('string').describe('The username of the agent.'),
    }),
  )
  .output(type({ 'message?': 'string', 'success?': 'boolean' }))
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
    type({
      rid: type('string'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown'),
      'searchTerm?': type('string'),
    }),
  )
  .output(
    type({
      'messages?': type(
        type({
          '_id?': 'string',
          'rid?': 'string',
          'ts?': 'string',
          'msg?': 'string',
          'groupable?': 'boolean',
          'file?': type({
            '_id?': 'string',
            'name?': 'string',
            'type?': 'string',
            'size?': 'number.integer',
            'format?': 'string',
          }),
          'files?': type(
            type({
              '_id?': 'string',
              'name?': 'string',
              'type?': 'string',
              'size?': 'number.integer',
              'format?': 'string',
            }),
          ).array(),
          'attachments?': type(
            type({
              'title?': 'string',
              'title_link?': 'string',
              'title_link_download?': 'boolean',
              'image_dimensions?': type({
                'width?': 'number.integer',
                'height?': 'number.integer',
              }),
              'image_preview?': 'string',
              'image_url?': 'string',
              'image_type?': 'string',
              'image_size?': 'number.integer',
              'type?': 'string',
              'description?': 'string',
            }),
          ).array(),
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          '_updatedAt?': 'string',
          'urls?': type(type({})).array(),
          'mentions?': type(type({})).array(),
          'channels?': type(type({})).array(),
          'md?': type(
            type({
              'type?': 'string',
              'value?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
            }),
          ).array(),
          'token?': 'string',
          'alias?': 'string',
        }),
      ).array(),
      'offset?': 'number.integer',
      'count?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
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
    type({
      'LivechatWebhookUrl?': type('string').describe(
        'The destination webhook URL where the data will be sent.',
      ),
      'LivechatSecretToken?': type('string').describe(
        'A secret token that can be used to verify the webhook.',
      ),
      'LivechatHttpTimeout?': type('number.integer').describe('The request timeout value'),
      'LivechatWebhookOnStart?': type('boolean').describe(
        'When set to true, data is sent to the configured webhook URL each time a new chat starts.',
      ),
      'LivechatWebhookOnClose?': type('boolean').describe(
        'When set to true, data is sent to the configured webhook URL each time a chat is closed.',
      ),
      'LivechatWebhookOnChatTaken?': type('boolean').describe(
        'When set to true, data is sent to the configured webhook URL each time a chat is taken.',
      ),
      'LivechatWebhookOnChatQueued?': type('boolean').describe(
        'When set to true, data is sent to the configured webhook URL each time a chat is queued.',
      ),
      'LivechatWebhookOnForward?': type('boolean').describe(
        'When set to true, data is sent to the configured webhook URL each time a chat is forwarded.',
      ),
      'LivechatWebhookOnOfflineMsg?': type('boolean').describe(
        'When set to true, data is sent to the configured webhook URL each time offline messages are sent.',
      ),
      'LivechatWebhookOnVisitorMessage?': type('boolean').describe(
        'When set to true, data is sent to the configured webhook URL each time a visitor sends a message.',
      ),
      'LivechatWebhookOnAgentMessage?': type('boolean').describe(
        'When set to true, data is sent to the configured webhook URL each time an agent sends a message.',
      ),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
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
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
