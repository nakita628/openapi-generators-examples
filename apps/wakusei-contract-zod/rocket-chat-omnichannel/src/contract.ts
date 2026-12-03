import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getApiV1LivechatUsersType: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/users/{type}',
      tags: ['Omnichannel Users'],
      summary: 'Get List of Agents or Managers',
      description:
        '* If the `type` is `manager`, permission required: `view-livechat-manager`.\n* If the `type` is `agent`, permission required: at least one of `transfer-livechat-guest` or `edit-omnichannel-contact`.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|2.2.0             | Added support to pagination       |\n|0.42.0            | Added       |',
    })
    .input(
      z.object({
        type: z.string(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
        onlyAvailable: z.stringbool().exactOptional(),
        showIdleAgents: z.stringbool().exactOptional(),
        excludeId: z.string().exactOptional(),
        text: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        users: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              username: z.string().exactOptional(),
              status: z.string().exactOptional(),
              statusLivechat: z.string().exactOptional(),
              name: z.string().exactOptional(),
              emails: z
                .array(
                  z.object({
                    address: z.string().exactOptional(),
                    verified: z.boolean().exactOptional(),
                  }),
                )
                .exactOptional(),
              livechat: z.string().exactOptional(),
              departments: z.array(z.string()).exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  postApiV1LivechatUsersType: oc
    .route({
      method: 'POST',
      path: '/api/v1/livechat/users/{type}',
      tags: ['Omnichannel Users'],
      summary: 'Register New Agent or Manager',
      description:
        "Register a new <a href='https://docs.rocket.chat/use-rocket.chat/omnichannel/agents' target='_blank'>agent</a> or <a href='https://docs.rocket.chat/use-rocket.chat/omnichannel/managers' target='_blank'>manager</a>.\nPermission required:\n* If the `type` is `agent`: `manage-livechat-agents`.\n* If the `type` is `manager`: `manage-livechat-managers`.\n\nRequests without the required permission return a `403` response.\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|8.9.0         | Required `manage-livechat-agents` for agents and `manage-livechat-managers` for managers. |\n|0.42.0        | Added       |",
    })
    .input(
      z.object({
        type: z.string(),
        username: z.string().meta({ description: 'The user name that you want to register.' }),
      }),
    )
    .output(
      z.object({
        user: z
          .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatUsersTypeId: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/users/{type}/{_id}',
      tags: ['Omnichannel Users'],
      summary: 'Get Agent or Manager Information',
      description:
        'Get information about a particular agent or a manager.\nPermission required: `view-livechat-manager`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.42.0            | Added       |',
    })
    .input(z.object({ type: z.string(), _id: z.string() }))
    .output(
      z.object({
        user: z
          .object({
            _id: z.string().exactOptional(),
            username: z.string().exactOptional(),
            name: z.string().exactOptional(),
            status: z.string().exactOptional(),
            statusLivechat: z.string().exactOptional(),
            emails: z
              .array(
                z.object({
                  address: z.string().exactOptional(),
                  verified: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
            livechat: z
              .object({ maxNumberSimultaneousChat: z.string().exactOptional() })
              .exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  deleteApiV1LivechatUsersTypeId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/livechat/users/{type}/{_id}',
      tags: ['Omnichannel Users'],
      summary: 'Remove Agent or Manager',
      description:
        'Remove a user as an agent or a manager.\nPermission required:\n* If the `type` is `agent`: `manage-livechat-agents`.\n* If the `type` is `manager`: `manage-livechat-managers`.\n\nRequests without the required permission return a `403` response.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.9.0             | Required `manage-livechat-agents` for agents and `manage-livechat-managers` for managers. |\n|0.42.0            | Added       |',
    })
    .input(z.object({ type: z.string(), _id: z.string() }))
    .output(z.object({ success: z.boolean().exactOptional() })),
  getApiV1LivechatAgentInfoRidToken: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/agent.info/{rid}/{token}',
      tags: ['Omnichannel Agents'],
      summary: 'Get Agent Information',
      description:
        'Get the Livechat agent data according to the path variables. To get the `rid` and `token` values, call the <a href="https://developer.rocket.chat/apidocs/get-rooms" target="_blank">Get Rooms</a> endpoint to retrieve the details of all rooms.',
    })
    .input(z.object({ rid: z.string(), token: z.string() }))
    .output(
      z.object({
        agent: z
          .object({
            _id: z.string().exactOptional(),
            emails: z
              .array(
                z.object({
                  address: z.string().exactOptional(),
                  verified: z.boolean().exactOptional(),
                }),
              )
              .exactOptional(),
            status: z.string().exactOptional(),
            name: z.string().exactOptional(),
            username: z.string().exactOptional(),
            livechat: z
              .object({ maxNumberSimultaneousChat: z.string().exactOptional() })
              .exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatAgentNextToken: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/agent.next/{token}',
      tags: ['Omnichannel Agents'],
      summary: 'Get Next Agent Information',
      description:
        'Get information about the next available agent for an incoming conversation. This endpoint returns the available agents who have not been assigned to any chat yet. To get the `token` value, call the <a href="https://developer.rocket.chat/apidocs/get-rooms" target="_blank">Get Rooms</a> endpoint to retrieve the details of all rooms.',
    })
    .input(z.object({ token: z.string() }))
    .output(
      z.object({
        agent: z
          .object({
            _id: z.string().exactOptional(),
            emails: z
              .array(
                z.object({
                  address: z.string().exactOptional(),
                  verified: z.boolean().exactOptional(),
                }),
              )
              .exactOptional(),
            name: z.string().exactOptional(),
            username: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1LivechatAgentsSaveInfo: oc
    .route({
      method: 'POST',
      path: '/api/v1/livechat/agents.saveInfo',
      tags: ['Omnichannel Agents'],
      summary: 'Update Agent Info',
      description:
        "Update an Omnichannel agent's information. Permission required: `manage-livechat-agents`.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|7.11.0            | Added       |",
    })
    .input(
      z.object({
        agentId: z.string().meta({ description: "Enter the agent's ID." }),
        agentData: z
          .object({})
          .meta({ description: 'Enter the agent data that you want to update.' }),
        agentDepartments: z
          .array(z.string())
          .meta({
            description:
              "Enter the agent's departments. You can leave it as an empty string if you don't want to add any departments.",
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1LivechatAgentStatus: oc
    .route({
      method: 'POST',
      path: '/api/v1/livechat/agent.status',
      tags: ['Omnichannel Agents'],
      summary: 'Update Agent Status',
      description:
        "Update the agent's livechat status. If the agent is available, using this endpoint will set the status as unavailable, and vice versa. Permission required: `view-l-room`. \nIf you want to update the status of another agent, you need the `manage-livechat-agents` permission. If you have configured business hours, the agent status cannot be updated outside of business hours.",
    })
    .input(
      z.object({
        agentId: z
          .string()
          .meta({
            description:
              'Enter this parameter if you want to update the livechat status of another agent. If this parameter is not provided, the agent that is calling the endpoint will be updated.',
            examples: ['J6Q87AnWP5aNc9xhx'],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ status: z.string().exactOptional(), success: z.boolean().exactOptional() })),
  getApiV1OmnichannelContact: oc
    .route({
      method: 'GET',
      path: '/api/v1/omnichannel/contact',
      tags: ['Omnichannel Contacts'],
      summary: 'Get Omnichannel Contact',
      description:
        "> **Note:** This endpoint will be replaced. Refer to the [new API documentation](https://developer.rocket.chat/apidocs/get-omnichannel-contact) for updated usage and features.\n\nGet an Omnichannel contact by ID.\nPermission required: `view-l-room`.\n\nThe response does not include the contact's visitor `token`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Unknown query parameters return `400`. Validation error messages changed. |\n| 8.9.0   | Removed the visitor `token` from the response. |",
    })
    .input(z.object({ contactId: z.string() }))
    .output(
      z.object({
        contact: z
          .object({
            _id: z.string().exactOptional(),
            username: z.string().exactOptional(),
            status: z.string().exactOptional(),
            ts: z.string().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            department: z.string().exactOptional(),
            name: z.string().exactOptional(),
            visitorEmails: z
              .array(z.object({ address: z.string().exactOptional() }))
              .exactOptional(),
            phone: z.array(z.object({ phoneNumber: z.string().exactOptional() })).exactOptional(),
            livechatData: z.object({}).exactOptional(),
          })
          .nullable()
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1OmnichannelContact: oc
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
      z.object({
        token: z
          .string()
          .meta({
            description:
              'The contact token. Enter a random unique string as the value. Use this same token to update the contact.',
          }),
        name: z.string().meta({ description: 'The contact name.' }),
        email: z.string().meta({ description: 'The contact email.' }).exactOptional(),
        phone: z.string().meta({ description: 'The contact phone number.' }).exactOptional(),
        contactManager: z
          .object({ username: z.string().exactOptional() })
          .meta({ description: "The contact manager's user name." })
          .exactOptional(),
      }),
    )
    .output(
      z.object({ contact: z.string().exactOptional(), success: z.boolean().exactOptional() }),
    ),
  getApiV1OmnichannelContactSearch: oc
    .route({
      method: 'GET',
      path: '/api/v1/omnichannel/contact.search',
      tags: ['Omnichannel Contacts'],
      summary: 'Search Contacts',
      description:
        "> **Note:** This endpoint will be replaced. Refer to the [new API documentation](https://developer.rocket.chat/apidocs/search-omnichannel-contacts) for updated usage and features.\n\nFind contacts by name, email, phone number, or any custom field values stored in the database.\nPermission required: `view-l-room`.\n* Encode values having characters like @,+, /and * to avoid breaking the endpoint.\n* To find contacts using custom fields, use the custom query parameter. The custom query parameter must be encoded by <a href=\"https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams\" target=\"_blank\">URLSearchParams</a>.\nFor example, to search contacts with premium subscription, the request is as follows:\n```\ncurl --location --globoff 'http://localhost:3000/api/v1/omnichannel/contact.search?custom={%20%22Subscription%22%3A%20%22premium%22%20}' \\\n--header 'X-Auth-Token: b5BKhblglC5OU0AfB_Tl9dKmOb0zXUvWK-nhNT_aE8V' \\\n--header 'X-User-Id: CkCPNcvsvCDfmWLqC'\n```\n\nThe response does not include the contact's visitor `token`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Unknown query parameters return `400`. Validation error messages changed. |\n| 8.9.0   | Removed the visitor `token` from the response. |",
    })
    .input(
      z.object({
        email: z.string().exactOptional(),
        phone: z.string().exactOptional(),
        custom: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        contact: z
          .object({
            _id: z.string().exactOptional(),
            username: z.string().exactOptional(),
            status: z.string().exactOptional(),
            ts: z.string().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            department: z.string().exactOptional(),
            name: z.string().exactOptional(),
            visitorEmails: z
              .array(z.object({ address: z.string().exactOptional() }))
              .exactOptional(),
            lastChat: z
              .object({ _id: z.string().exactOptional(), ts: z.string().exactOptional() })
              .exactOptional(),
            livechatData: z.object({ hobby: z.string().exactOptional() }).exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1OmnichannelContacts: oc
    .route({
      method: 'POST',
      path: '/api/v1/omnichannel/contacts',
      tags: ['Omnichannel Contacts'],
      summary: 'Register Omnichannel Contacts',
      description:
        'Register a new omnichannel contact.\nPermission required: `create-livechat-contact`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.1.0             | Added       |',
    })
    .input(
      z.object({
        name: z.string().meta({ description: "The contact's name." }),
        phones: z
          .array(z.string())
          .meta({ description: "An array of the contact's phone number(s)." }),
        emails: z
          .array(z.string())
          .meta({ description: "An array of the contact's email address(es)." }),
        customFields: z.object({}).meta({ description: 'The custom fields.' }).exactOptional(),
        contactManager: z
          .string()
          .meta({ description: "The contact manager's ID." })
          .exactOptional(),
      }),
    )
    .output(
      z.object({ contactId: z.string().exactOptional(), success: z.boolean().exactOptional() }),
    ),
  postApiV1OmnichannelContactsUpdate: oc
    .route({
      method: 'POST',
      path: '/api/v1/omnichannel/contacts.update',
      tags: ['Omnichannel Contacts'],
      summary: 'Update Omnichannel Contact',
      description:
        'Update omnichannel contact. Permission required: `update-livechat-contact`.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.1.0             | Added       |',
    })
    .input(z.object({}))
    .output(
      z.object({
        contact: z
          .object({
            _id: z.string().exactOptional(),
            createdAt: z.string().exactOptional(),
            name: z.string().exactOptional(),
            emails: z.array(z.object({ address: z.string().exactOptional() })).exactOptional(),
            phones: z.array(z.object({ phoneNumber: z.string().exactOptional() })).exactOptional(),
            channels: z
              .array(
                z.object({
                  name: z.string().exactOptional(),
                  visitor: z
                    .object({
                      visitorId: z.string().exactOptional(),
                      source: z.object({ type: z.string().exactOptional() }).exactOptional(),
                    })
                    .exactOptional(),
                  blocked: z.boolean().exactOptional(),
                  verified: z.boolean().exactOptional(),
                  details: z
                    .object({
                      type: z.string().exactOptional(),
                      destination: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  lastChat: z
                    .object({ _id: z.string().exactOptional(), ts: z.string().exactOptional() })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            customFields: z.object({}).exactOptional(),
            unknown: z.boolean().exactOptional(),
            preRegistration: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            conflictingFields: z.array(z.object({})).exactOptional(),
            lastChat: z
              .object({ _id: z.string().exactOptional(), ts: z.string().exactOptional() })
              .exactOptional(),
            contactManager: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1OmnichannelContactsConflicts: oc
    .route({
      method: 'POST',
      path: '/api/v1/omnichannel/contacts.conflicts',
      tags: ['Omnichannel Contacts'],
      summary: 'Resolve Contact Conflicts',
      description:
        "Use this endpoint to resolve conflicts in a contact's details.\n\nThis endpoint works only when a contact has conflicts.\nConflicts can occur when a verified contact uses another channel to communicate with you. \nFor example, a contact's details (phone number, email address, custom fields) were saved when they \naccessed the Livechat widget.\nNext time, they use WhatsApp and they provide different details.\nBy default, the values are overwritten. \nIf you choose to flag conflicts, the conflicting detail will be displayed and you can decide the values to keep.\nYou can flag conflicts in custom fields using the [custom fields endpoints](https://developer.rocket.chat/apidocs/send-custom-field-value) or the [Set Custom Field method](https://developer.rocket.chat/apidocs/livechatwidget-api)\nfrom the livechat widget API.\n\nPermission required: `update-livechat-contact`\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|7.7.0             | Added       |",
    })
    .input(
      z.object({
        contactId: z.string().meta({ description: "The contact's ID." }),
        name: z.string().meta({ description: "The contact's name." }).exactOptional(),
        customFields: z
          .object({ field1: z.string().exactOptional(), field2: z.string().exactOptional() })
          .meta({ description: 'You can enter custom fields if you have created any.' })
          .exactOptional(),
        contactManager: z
          .string()
          .meta({ description: "The contact's assigned agent or manager." })
          .exactOptional(),
        wipeConflicts: z
          .boolean()
          .meta({ description: 'To overwrite the old data with the new details, enter `true`.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z
          .object({
            _id: z.string().exactOptional(),
            createdAt: z.string().exactOptional(),
            name: z.string().exactOptional(),
            channels: z
              .array(
                z.object({
                  name: z.string().exactOptional(),
                  visitor: z
                    .object({
                      visitorId: z.string().exactOptional(),
                      source: z.object({ type: z.string().exactOptional() }).exactOptional(),
                    })
                    .exactOptional(),
                  blocked: z.boolean().exactOptional(),
                  verified: z.boolean().exactOptional(),
                  details: z
                    .object({
                      type: z.string().exactOptional(),
                      destination: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  lastChat: z
                    .object({ _id: z.string().exactOptional(), ts: z.string().exactOptional() })
                    .exactOptional(),
                  field: z.string().exactOptional(),
                  value: z.string().exactOptional(),
                  verifiedAt: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
            customFields: z
              .object({ field1: z.string().exactOptional(), field2: z.string().exactOptional() })
              .exactOptional(),
            unknown: z.boolean().exactOptional(),
            preRegistration: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            lastChat: z
              .object({ _id: z.string().exactOptional(), ts: z.string().exactOptional() })
              .exactOptional(),
            activity: z.array(z.string()).exactOptional(),
            emails: z.array(z.object({ address: z.string().exactOptional() })).exactOptional(),
            phones: z.array(z.object({})).exactOptional(),
            conflictingFields: z.array(z.object({})).exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1OmnichannelContactsGet: oc
    .route({
      method: 'GET',
      path: '/api/v1/omnichannel/contacts.get',
      tags: ['Omnichannel Contacts'],
      summary: 'Get Omnichannel Contact',
      description:
        'Retrieve a single omnichannel contact by its unique `contactId`.\n\nRequired permission: `view-livechat-contact`.\n',
    })
    .input(z.object({ contactId: z.string().meta({ examples: ['673c76df47a6c9b89dd263d8'] }) }))
    .output(
      z.object({
        contact: z
          .object({
            _id: z.string().exactOptional(),
            createdAt: z.string().exactOptional(),
            name: z.string().exactOptional(),
            channels: z
              .array(
                z.object({
                  name: z.string().exactOptional(),
                  visitor: z
                    .object({
                      visitorId: z.string().exactOptional(),
                      source: z.object({ type: z.string().exactOptional() }).exactOptional(),
                    })
                    .exactOptional(),
                  blocked: z.boolean().exactOptional(),
                  verified: z.boolean().exactOptional(),
                  details: z
                    .object({
                      type: z.string().exactOptional(),
                      destination: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  lastChat: z
                    .object({ _id: z.string().exactOptional(), ts: z.string().exactOptional() })
                    .exactOptional(),
                  field: z.string().exactOptional(),
                  value: z.string().exactOptional(),
                  verifiedAt: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
            customFields: z
              .object({
                'social-number': z.string().exactOptional(),
                address: z.string().exactOptional(),
                'zip-code': z.string().exactOptional(),
              })
              .exactOptional(),
            unknown: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            lastChat: z
              .object({ _id: z.string().exactOptional(), ts: z.string().exactOptional() })
              .exactOptional(),
            conflictingFields: z.array(z.object({})).exactOptional(),
            emails: z.array(z.object({ address: z.string().exactOptional() })).exactOptional(),
            contactManager: z.string().exactOptional(),
            phones: z.array(z.object({})).exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1OmnichannelContactsSearch: oc
    .route({
      method: 'GET',
      path: '/api/v1/omnichannel/contacts.search',
      tags: ['Omnichannel Contacts'],
      summary: 'Search Omnichannel Contacts',
      description:
        'Retrieve a list of omnichannel contacts based on search criteria like name, email or phone number.\nPermission required: `view-livechat-contact`.\n\n**Note**: Ensure to URL-encode special characters such as `@`, `+`, `/`, and `*` in query parameters to prevent issues with the endpoint. For example, encode email addresses as `mail%40example.com` instead of `mail@example.com`.',
    })
    .input(
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
        searchText: z
          .string()
          .meta({ examples: ['John'] })
          .exactOptional(),
        unknown: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        contacts: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              createdAt: z.string().exactOptional(),
              name: z.string().exactOptional(),
              emails: z.array(z.object({ address: z.string().exactOptional() })).exactOptional(),
              phones: z.array(z.object({})).exactOptional(),
              channels: z
                .array(
                  z.object({
                    name: z.string().exactOptional(),
                    visitor: z
                      .object({
                        visitorId: z.string().exactOptional(),
                        source: z.object({ type: z.string().exactOptional() }).exactOptional(),
                      })
                      .exactOptional(),
                    blocked: z.boolean().exactOptional(),
                    verified: z.boolean().exactOptional(),
                    details: z
                      .object({
                        type: z.string().exactOptional(),
                        destination: z.string().exactOptional(),
                      })
                      .exactOptional(),
                    lastChat: z
                      .object({ _id: z.string().exactOptional(), ts: z.string().exactOptional() })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
              customFields: z
                .object({ 'social-number': z.string().exactOptional() })
                .exactOptional(),
              unknown: z.boolean().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              conflictingFields: z.array(z.object({})).exactOptional(),
              lastChat: z
                .object({ _id: z.string().exactOptional(), ts: z.string().exactOptional() })
                .exactOptional(),
              contactManager: z
                .object({
                  _id: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1OmnichannelContactsChannels: oc
    .route({
      method: 'GET',
      path: '/api/v1/omnichannel/contacts.channels',
      tags: ['Omnichannel Contacts'],
      summary: 'Get channels grouped by contact name',
      description:
        'Get channels grouped by contact name.\nPermission required: `view-livechat-contact`.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.1.0             | Added       |',
    })
    .input(z.object({ contactId: z.string().meta({ examples: ['673653b997f0fbcd657f0ebf'] }) }))
    .output(
      z.object({
        channels: z
          .array(
            z.object({
              name: z.string().exactOptional(),
              visitor: z
                .object({
                  visitorId: z.string().exactOptional(),
                  source: z.object({ type: z.string().exactOptional() }).exactOptional(),
                })
                .exactOptional(),
              blocked: z.boolean().exactOptional(),
              verified: z.boolean().exactOptional(),
              details: z
                .object({
                  type: z.string().exactOptional(),
                  destination: z.string().exactOptional(),
                })
                .exactOptional(),
              lastChat: z
                .object({ _id: z.string().exactOptional(), ts: z.string().exactOptional() })
                .exactOptional(),
              field: z.string().exactOptional(),
              value: z.string().exactOptional(),
              verifiedAt: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1OmnichannelContactsHistory: oc
    .route({
      method: 'GET',
      path: '/api/v1/omnichannel/contacts.history',
      tags: ['Omnichannel Contacts'],
      summary: 'Get Contact History',
      description:
        "Get contact's history. Permission required: `view-livechat-contact-history`.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | The `403` response returns `errorType: error-forbidden`.       |\n|6.1.0             | Added       |",
    })
    .input(
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
        contactId: z.string().meta({ examples: ['673653b997f0fbcd657f0ebf'] }),
        source: z
          .string()
          .meta({ examples: ['widget'] })
          .exactOptional(),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  getApiV1OmnichannelContactsCheckExistence: oc
    .route({
      method: 'GET',
      path: '/api/v1/omnichannel/contacts.checkExistence',
      tags: ['Omnichannel Contacts'],
      summary: 'Check Contacts Existence',
      description:
        'This identifies whether a contact is already registered using a given query parameter such as `email` or `phone` or `contactId`.\n**Note**: You must provide only one of the parameters in the request.\n\n**Required permission**: `view-livechat-contact`.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|7.2.0             | Added       |',
    })
    .input(
      z.object({
        contactId: z
          .string()
          .meta({ examples: ['673c76df47a6c9b89dd263d8'] })
          .exactOptional(),
        email: z
          .string()
          .meta({ examples: ['example@mail.com'] })
          .exactOptional(),
        phone: z
          .string()
          .meta({ examples: ['01234567843'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({ exists: z.boolean().exactOptional(), success: z.boolean().exactOptional() }),
    ),
  postApiV1OmnichannelContactsBlock: oc
    .route({
      method: 'POST',
      path: '/api/v1/omnichannel/contacts.block',
      tags: ['Omnichannel Contacts'],
      summary: 'Block Omnichannel Contact',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto"></div>\n\nUse this endpoint to block an Omnichannel on a specific channel. Permission required: `block-livechat-contact`',
    })
    .input(
      z.object({
        visitor: z
          .object({
            visitorId: z
              .string()
              .meta({
                description:
                  "Enter the visitor ID of the contact that you want to block. To get the visitor ID, you can use the <a href='https://developer.rocket.chat/apidocs/search-omnichannel-contacts' target='_blank'>Search Omnichannel Contacts</a> endpoint.",
                examples: ['68f0d2c201e202fefed83672'],
              }),
            source: z
              .object({
                type: z
                  .string()
                  .meta({
                    description:
                      'Enter the type of channel from which you want to block the contact.',
                    examples: ['widget'],
                  }),
              })
              .meta({
                description:
                  "The source object contains the channels from which you want to block the contact. To get the room types, you can use the <a href='https://developer.rocket.chat/apidocs/view-omnichannel-room-sources' target='_blank'>View Omnichannel Room Sources</a> endpoint.",
              }),
          })
          .meta({
            description:
              'The visitor object contains the details of the contact that you want to block.',
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1OmnichannelContactsUnblock: oc
    .route({
      method: 'POST',
      path: '/api/v1/omnichannel/contacts.unblock',
      tags: ['Omnichannel Contacts'],
      summary: 'Unblock Omnichannel Contact',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto"></div>\n\nUse this endpoint to unblock an Omnichannel on a specific channel. Permission required: `unblock-livechat-contact`',
    })
    .input(
      z.object({
        visitor: z
          .object({
            visitorId: z
              .string()
              .meta({
                description: 'Enter the visitor ID of the contact that you want to unblock.',
                examples: ['68f0d2c201e202fefed83672'],
              }),
            source: z
              .object({
                type: z
                  .string()
                  .meta({
                    description:
                      'Enter the type of channel from which you want to unblock the contact.',
                    examples: ['widget'],
                  }),
              })
              .meta({
                description:
                  'The source object contains the channels from which you want to unblock the contact.',
              }),
          })
          .meta({
            description:
              'The visitor object contains the details of the contact that you want to unblock.',
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  getApiV1LivechatAnalyticsAgentOverview: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/analytics/agent-overview',
      tags: ['Omnichannel Statistics'],
      summary: 'Get Agent Analytics Overview',
      description:
        'Get the analytics overview for the agents in your workspace.\nPermission required: `view-livechat-manager`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.4.0             | Added       |',
    })
    .input(
      z.object({
        name: z.string(),
        from: z.string(),
        to: z.string(),
        departmentId: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        head: z.array(z.object({ name: z.string().exactOptional() })).exactOptional(),
        data: z
          .array(z.object({ name: z.string().exactOptional(), value: z.string().exactOptional() }))
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatAnalyticsOverview: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/analytics/overview',
      tags: ['Omnichannel Statistics'],
      summary: 'Get Analytics Overview',
      description:
        'Get the overview of omnichannel analytics in your workspace.\nPermission required: `view-livechat-manager`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.4.0             | Added       |',
    })
    .input(
      z.object({
        name: z.string(),
        from: z.string(),
        to: z.string(),
        departmentId: z.string().exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          title: z.string().exactOptional(),
          value: z.xor([z.string(), z.int()]).exactOptional(),
        }),
      ),
    ),
  getApiV1LivechatConfig: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/config',
      tags: ['Livechat'],
      summary: 'Get Livechat Configurations',
      description:
        'Get Livechat widget configuration information and additional visitor data.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.70.0             | Added       |',
    })
    .input(z.object({ token: z.string().exactOptional(), department: z.string().exactOptional() }))
    .output(
      z.object({
        config: z
          .object({
            enabled: z.boolean().exactOptional(),
            settings: z
              .object({
                registrationForm: z.boolean().exactOptional(),
                allowSwitchingDepartments: z.boolean().exactOptional(),
                nameFieldRegistrationForm: z.boolean().exactOptional(),
                emailFieldRegistrationForm: z.boolean().exactOptional(),
                displayOfflineForm: z.boolean().exactOptional(),
                videoCall: z.boolean().exactOptional(),
                fileUpload: z.boolean().exactOptional(),
                language: z.string().exactOptional(),
                transcript: z.boolean().exactOptional(),
                historyMonitorType: z.string().exactOptional(),
                forceAcceptDataProcessingConsent: z.boolean().exactOptional(),
                showConnecting: z.boolean().exactOptional(),
                agentHiddenInfo: z.boolean().exactOptional(),
                clearLocalStorageWhenChatEnded: z.boolean().exactOptional(),
                limitTextLength: z.boolean().exactOptional(),
              })
              .exactOptional(),
            theme: z
              .object({
                title: z.string().exactOptional(),
                color: z.string().exactOptional(),
                offlineTitle: z.string().exactOptional(),
                offlineColor: z.string().exactOptional(),
                actionLinks: z
                  .array(
                    z.object({
                      icon: z.string().exactOptional(),
                      i18nLabel: z.string().exactOptional(),
                      method_id: z.string().exactOptional(),
                      params: z.string().exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            messages: z
              .object({
                offlineMessage: z.string().exactOptional(),
                offlineSuccessMessage: z.string().exactOptional(),
                offlineUnavailableMessage: z.string().exactOptional(),
                conversationFinishedMessage: z.string().exactOptional(),
                transcriptMessage: z.string().exactOptional(),
              })
              .exactOptional(),
            survey: z
              .object({
                items: z.array(z.string()).exactOptional(),
                values: z.array(z.string()).exactOptional(),
              })
              .exactOptional(),
            departments: z
              .array(
                z.object({
                  _id: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                  showOnRegistration: z.boolean().exactOptional(),
                  showOnOfflineForm: z.boolean().exactOptional(),
                  departmentsAllowedToForward: z.array(z.string()).exactOptional(),
                }),
              )
              .exactOptional(),
            online: z.boolean().exactOptional(),
            guest: z
              .object({
                _id: z.string().exactOptional(),
                username: z.string().exactOptional(),
                token: z.string().exactOptional(),
                name: z.string().exactOptional(),
              })
              .exactOptional(),
            room: z
              .object({
                _id: z.string().exactOptional(),
                servedBy: z
                  .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
                  .exactOptional(),
                open: z.boolean().exactOptional(),
              })
              .exactOptional(),
            agent: z
              .object({
                _id: z.string().exactOptional(),
                emails: z
                  .array(
                    z.object({
                      address: z.string().exactOptional(),
                      verified: z.boolean().exactOptional(),
                    }),
                  )
                  .exactOptional(),
                name: z.string().exactOptional(),
                username: z.string().exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatRooms: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/rooms',
      tags: ['Omnichannel Rooms'],
      summary: 'Get List of Omnichannel Rooms',
      description:
        "Retrieves a list of Omnichannel rooms. You can use the available query parameters to filter the response.\nAt least one of the following permissions is required:\n* `view-livechat-rooms`\n* `view-l-room`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n|7.0.0             | Remove support of filtering by agent's username |\n|2.4.0             | Added support to the parameter `roomName`|\n|2.0.0             | Added       |",
    })
    .input(
      z.object({
        agents: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        departmentId: z.string().exactOptional(),
        open: z.stringbool().exactOptional(),
        createdAt: z.string().exactOptional(),
        closedAt: z.string().exactOptional(),
        tags: z.string().exactOptional(),
        customFields: z.string().exactOptional(),
        roomName: z.string().exactOptional(),
        onhold: z.stringbool().exactOptional(),
        queued: z.string().exactOptional(),
        units: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
      }),
    )
    .output(
      z.object({
        rooms: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              msgs: z.int().exactOptional(),
              usersCount: z.int().exactOptional(),
              lm: z.string().exactOptional(),
              fname: z.string().exactOptional(),
              t: z.string().exactOptional(),
              ts: z.string().exactOptional(),
              v: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  token: z.string().exactOptional(),
                  status: z.string().exactOptional(),
                })
                .exactOptional(),
              servedBy: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  ts: z.string().exactOptional(),
                })
                .exactOptional(),
              cl: z.boolean().exactOptional(),
              open: z.boolean().exactOptional(),
              waitingResponse: z.boolean().exactOptional(),
              departmentId: z.string().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              lastMessage: z
                .object({
                  _id: z.string().exactOptional(),
                  rid: z.string().exactOptional(),
                  msg: z.string().exactOptional(),
                  token: z.string().exactOptional(),
                  alias: z.string().exactOptional(),
                  ts: z.string().exactOptional(),
                  u: z
                    .object({
                      _id: z.string().exactOptional(),
                      username: z.string().exactOptional(),
                      name: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  _updatedAt: z.string().exactOptional(),
                  mentions: z.array(z.object({})).exactOptional(),
                  channels: z.array(z.object({})).exactOptional(),
                  newRoom: z.boolean().exactOptional(),
                  showConnecting: z.boolean().exactOptional(),
                })
                .exactOptional(),
              metrics: z
                .object({ v: z.object({ lq: z.string().exactOptional() }).exactOptional() })
                .exactOptional(),
              livechatData: z.object({ docId: z.string().exactOptional() }).exactOptional(),
              tags: z.array(z.string()).exactOptional(),
              name: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatRoom: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/room',
      tags: ['Omnichannel Rooms'],
      summary: 'Get or Create Omnichannel Rooms',
      description:
        "Get the data of an existing room of a visitor. If a room doesn't exist for the visitor, a new room is created.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Unknown query parameters return `400`. Validation error messages changed. |",
    })
    .input(
      z.object({
        token: z.string(),
        rid: z.string().exactOptional(),
        agentId: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        room: z
          .object({
            _id: z.string().exactOptional(),
            fname: z.string().exactOptional(),
            t: z.string().exactOptional(),
            v: z
              .object({
                _id: z.string().exactOptional(),
                username: z.string().exactOptional(),
                token: z.string().exactOptional(),
                status: z.string().exactOptional(),
                lastMessageTs: z.string().exactOptional(),
              })
              .exactOptional(),
            departmentId: z.string().exactOptional(),
            default: z.boolean().exactOptional(),
            ro: z.boolean().exactOptional(),
            sysMes: z.boolean().exactOptional(),
            open: z.boolean().exactOptional(),
            msgs: z.int().exactOptional(),
            ts: z.string().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            lm: z.string().exactOptional(),
            customFields: z
              .object({ salesforceCrmContactId: z.string().exactOptional() })
              .exactOptional(),
            usersCount: z.int().exactOptional(),
            cl: z.boolean().exactOptional(),
            departmentAncestors: z.array(z.string()).exactOptional(),
            lastMessage: z
              .object({
                _id: z.string().exactOptional(),
                rid: z.string().exactOptional(),
                msg: z.string().exactOptional(),
                token: z.string().exactOptional(),
                alias: z.string().exactOptional(),
                ts: z.string().exactOptional(),
                u: z
                  .object({
                    _id: z.string().exactOptional(),
                    username: z.string().exactOptional(),
                    name: z.string().exactOptional(),
                  })
                  .exactOptional(),
                _updatedAt: z.string().exactOptional(),
                urls: z.array(z.object({})).exactOptional(),
                mentions: z.array(z.object({})).exactOptional(),
                channels: z.array(z.object({})).exactOptional(),
                md: z
                  .array(
                    z.object({
                      type: z.string().exactOptional(),
                      value: z
                        .array(
                          z.object({
                            type: z.string().exactOptional(),
                            value: z.string().exactOptional(),
                          }),
                        )
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                newRoom: z.boolean().exactOptional(),
                showConnecting: z.boolean().exactOptional(),
              })
              .exactOptional(),
            metrics: z
              .object({
                reaction: z
                  .object({
                    fd: z.string().exactOptional(),
                    ft: z.number().exactOptional(),
                    tt: z.number().exactOptional(),
                  })
                  .exactOptional(),
                response: z
                  .object({
                    avg: z.number().exactOptional(),
                    fd: z.string().exactOptional(),
                    ft: z.number().exactOptional(),
                    total: z.int().exactOptional(),
                    tt: z.number().exactOptional(),
                  })
                  .exactOptional(),
                v: z.object({ lq: z.string().exactOptional() }).exactOptional(),
                servedBy: z.object({ lr: z.string().exactOptional() }).exactOptional(),
              })
              .exactOptional(),
            servedBy: z
              .object({
                _id: z.string().exactOptional(),
                username: z.string().exactOptional(),
                ts: z.string().exactOptional(),
              })
              .exactOptional(),
            waitingResponse: z.boolean().exactOptional(),
          })
          .exactOptional(),
        newRoom: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1LivechatRoomClose: oc
    .route({
      method: 'POST',
      path: '/api/v1/livechat/room.close',
      tags: ['Omnichannel Rooms'],
      summary: 'Close Omnichannel Room by Visitor',
      description: 'If you are a visitor, use this endpoint to close the room.',
    })
    .input(
      z.object({
        rid: z.string().meta({ description: 'The room ID.', examples: ['XFzMqgn33DcsQkpJp'] }),
        token: z
          .string()
          .meta({ description: 'The visitor token.', examples: ['iNKE8a6k6cjbqWhWd'] }),
      }),
    )
    .output(
      z.object({
        rid: z.string().exactOptional(),
        comment: z.string().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1LivechatRoomCloseByUser: oc
    .route({
      method: 'POST',
      path: '/api/v1/livechat/room.closeByUser',
      tags: ['Omnichannel Rooms'],
      summary: 'Close Omnichannel Room',
      description:
        'If you are an Omnichannel user (agent, manager), use this endpoint to close the room.',
    })
    .input(
      z.object({
        rid: z
          .string()
          .meta({ description: 'Enter the room ID.', examples: ['8ceKgWvo5qT5TrCRN'] }),
        comment: z
          .string()
          .meta({
            description:
              'Add a description for closing the room. It is required when the [`Request comment when closing conversation`](https://docs.rocket.chat/docs/omnichannel-admins-guide) setting is enabled.',
          })
          .exactOptional(),
        forceClose: z
          .boolean()
          .meta({
            description:
              'Use this parameter to forcefully close a room. Before using this parameter, make sure to enable the [`Force Close Conversation API`](https://docs.rocket.chat/v1/docs/omnichannel-admins-guide#api) setting in **Manage > Workspace > Settings > Omnichannel > API**. Exercise caution when using this parameter and reserve it for situations involving misconfigured rooms.',
          })
          .exactOptional(),
        tags: z
          .array(z.string())
          .meta({ description: 'Add [tags](https://docs.rocket.chat/docs/tags).' })
          .exactOptional(),
        generateTranscriptPdf: z
          .boolean()
          .meta({
            description: 'Enter whether you want to generate a conversation transcript PDF.',
          })
          .exactOptional(),
        transcriptEmail: z
          .object({
            sendToVisitor: z
              .boolean()
              .meta({
                description: 'Enter whether you want to send the transcript to the visitor.',
              })
              .exactOptional(),
            requestData: z
              .object({
                email: z
                  .string()
                  .meta({
                    description:
                      "Enter the visitor's email ID to whom you want to send the transcript.",
                  })
                  .exactOptional(),
                subject: z
                  .string()
                  .meta({ description: 'Enter a subject for the email.' })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  getApiV1LivechatRoomJoin: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/room.join',
      tags: ['Omnichannel Rooms'],
      summary: 'Join Omnichannel Room',
      description:
        'Call this endpoint to join an Omnichannel room.\nPermission required: `view-l-room`',
    })
    .input(z.object({ roomId: z.string() }))
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1LivechatRoomSaveInfo: oc
    .route({
      method: 'POST',
      path: '/api/v1/livechat/room.saveInfo',
      tags: ['Omnichannel Rooms'],
      summary: 'Update Omnichannel Room',
      description:
        'Edit an Omnichannel room. Update the topic, tags, and other details.\nPermission required: `view-l-room`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|5.3.0            | Added       |',
    })
    .input(
      z.object({
        guestData: z
          .object({
            _id: z.string().meta({ description: 'The guest ID.' }),
            name: z.string().meta({ description: 'The name  of the guest.' }).exactOptional(),
            email: z.string().meta({ description: 'The email of the guest.' }).exactOptional(),
            phone: z.string().meta({ description: 'The contact of the guest. ' }).exactOptional(),
            livechatData: z
              .object({})
              .meta({ description: 'Custom fields information.' })
              .exactOptional(),
          })
          .exactOptional(),
        roomData: z
          .object({
            _id: z.string().meta({ description: 'The room ID.' }),
            topic: z.string().meta({ description: 'The topic of the room.' }).exactOptional(),
            tags: z
              .array(z.string())
              .meta({ description: 'An array of tags to be associated with the room.' })
              .exactOptional(),
            priorityId: z
              .string()
              .meta({ description: 'The priority ID of the room.' })
              .exactOptional(),
            slaId: z
              .string()
              .meta({ description: 'The SLA priority ID of the room.' })
              .exactOptional(),
            livechatData: z
              .object({})
              .meta({ description: 'Custom fields information.' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1LivechatRoomForward: oc
    .route({
      method: 'POST',
      path: '/api/v1/livechat/room.forward',
      tags: ['Omnichannel Rooms'],
      summary: 'Forward Omnichannel Room',
      description:
        'Use this endpoint to transfer  a chat to another department or agent. When transfering the chat to another department, you can also specify a default agent in that department to receive the chat if  an [auto-assignment routing algorithm](https://docs.rocket.chat/docs/queue-types-routing-algorithm) is enabled.\n\n### Changelog\n| Version | Description  |\n| ------- |--------------|\n| 7.10.0  | Added support for selecting a default agent when transferring chat to another department.         |',
    })
    .input(
      z.object({
        roomId: z.string().meta({ description: 'The room ID.' }),
        userId: z.string().meta({ description: 'The new agent ID.' }).exactOptional(),
        departmentId: z.string().meta({ description: 'The new department ID.' }).exactOptional(),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  getApiV1LivechatTransferHistoryRid: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/transfer.history/{rid}',
      tags: ['Omnichannel Rooms'],
      summary: 'Get Department Transfer History',
      description:
        'Retrieve the conversation transfer history from one department to another.\nPermission required: `view-livechat-rooms`',
    })
    .input(
      z.object({
        rid: z.string(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
      }),
    )
    .output(
      z.object({
        history: z.array(z.object({})).exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        data: z
          .object({
            history: z
              .array(
                z.object({
                  transferredBy: z
                    .object({
                      _id: z.string().exactOptional(),
                      username: z.string().exactOptional(),
                      name: z.string().exactOptional(),
                      type: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  ts: z.string().exactOptional(),
                  scope: z.string().exactOptional(),
                  previousDepartment: z.string().exactOptional(),
                  nextDepartment: z
                    .object({ _id: z.string().exactOptional(), name: z.string().exactOptional() })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            count: z.int().exactOptional(),
            offset: z.int().exactOptional(),
            total: z.int().exactOptional(),
            success: z.boolean().exactOptional(),
          })
          .exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1LivechatRoomSurvey: oc
    .route({
      method: 'POST',
      path: '/api/v1/livechat/room.survey',
      tags: ['Omnichannel Rooms'],
      summary: 'Survey Omnichannel Room',
      description: 'Provide feedback on an Omnichannel room.',
    })
    .input(
      z.object({
        rid: z.string().meta({ description: 'The room ID.' }),
        token: z.string().meta({ description: 'The visitor token.' }),
        data: z
          .array(z.object({ name: z.string().exactOptional(), value: z.string().exactOptional() }))
          .meta({ description: 'An array of object with `name` and `value` to provide feedback.' }),
      }),
    )
    .output(
      z.object({
        rid: z.string().exactOptional(),
        data: z.object({ additionalFeedback: z.string().exactOptional() }).exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1LivechatRoomOnHold: oc
    .route({
      method: 'POST',
      path: '/api/v1/livechat/room.onHold',
      tags: ['Omnichannel Rooms'],
      summary: 'Put Omnichannel Room on Hold',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto"></div>\n\nPut an active conversation on hold.',
    })
    .input(z.object({ roomId: z.string().meta({ description: 'Active Omnichannel room ID.' }) }))
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1LivechatUploadRid: oc
    .route({
      method: 'POST',
      path: '/api/v1/livechat/upload/{rid}',
      tags: ['Omnichannel Rooms'],
      summary: 'Upload Files to Room',
      description: 'Upload files to an Omnichannel room.',
    })
    .input(z.object({ rid: z.string() }))
    .output(
      z.object({
        _id: z.string().exactOptional(),
        rid: z.string().exactOptional(),
        msg: z.string().exactOptional(),
        token: z.string().exactOptional(),
        file: z
          .object({
            _id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            type: z.string().exactOptional(),
          })
          .exactOptional(),
        attachments: z
          .array(
            z.object({
              ts: z.string().exactOptional(),
              title: z.string().exactOptional(),
              title_link: z.string().exactOptional(),
              title_link_download: z.boolean().exactOptional(),
              image_dimensions: z
                .object({ width: z.int().exactOptional(), height: z.int().exactOptional() })
                .exactOptional(),
              image_preview: z.string().exactOptional(),
              image_url: z.string().exactOptional(),
              image_type: z.string().exactOptional(),
              image_size: z.int().exactOptional(),
              type: z.string().exactOptional(),
              description: z.string().exactOptional(),
              descriptionMd: z
                .array(
                  z.object({
                    type: z.string().exactOptional(),
                    value: z
                      .array(
                        z.object({
                          type: z.string().exactOptional(),
                          value: z.string().exactOptional(),
                        }),
                      )
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            }),
          )
          .exactOptional(),
        alias: z.string().exactOptional(),
        ts: z.string().exactOptional(),
        u: z
          .object({
            _id: z.string().exactOptional(),
            username: z.string().exactOptional(),
            name: z.string().exactOptional(),
          })
          .exactOptional(),
        _updatedAt: z.string().exactOptional(),
        urls: z.array(z.object({})).exactOptional(),
        mentions: z.array(z.object({})).exactOptional(),
        channels: z.array(z.object({})).exactOptional(),
        newRoom: z.boolean().exactOptional(),
        showConnecting: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1LivechatRoomRidPriority: oc
    .route({
      method: 'POST',
      path: '/api/v1/livechat/room/{rid}/priority',
      tags: ['Omnichannel Rooms'],
      summary: 'Set Omnichannel Room Priority',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto"></div>\n\nSet the priority of an Omnichannel room.\n\nPermission required: `view-l-room`\n\n### Changelog\n| Version | Description  |\n| ------- |--------------|\n| 6.0.0  | Added         |',
    })
    .input(
      z.object({
        rid: z.string(),
        priorityId: z.string().meta({ description: 'The ID of the priority to set.' }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  deleteApiV1LivechatRoomRidPriority: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/livechat/room/{rid}/priority',
      tags: ['Omnichannel Rooms'],
      summary: 'Remove Omnichannel Room Priority',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto"></div>\n\nRemove the priority set to an Omnichannel room.\n\nPermission required: `view-l-room`\n\n### Changelog\n| Version | Description  |\n| ------- |--------------|\n| 6.0.0  | Added         |',
    })
    .input(z.object({ rid: z.string() }))
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1LivechatRoomsRemoveAllClosedRooms: oc
    .route({
      method: 'POST',
      path: '/api/v1/livechat/rooms.removeAllClosedRooms',
      tags: ['Omnichannel Rooms'],
      summary: 'Remove Closed Omnichannel Rooms',
      description:
        'Use this endpoint to remove closed Omnichannel rooms. \n\nPermission required: `remove-closed-livechat-rooms`. (On the workspace UI, go to **Manage** > **Workspace** > **Permissions**. Search for the `Remove All Closed Omnichannel Rooms` permission. By default, livechat managers and monitors have this permission.)\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | The `403` response returns `errorType: error-forbidden`.       |\n|7.11.0            | Added       |',
    })
    .output(
      z.object({ removedRooms: z.int().exactOptional(), success: z.boolean().exactOptional() }),
    ),
  postApiV1LivechatRoomsDelete: oc
    .route({
      method: 'POST',
      path: '/api/v1/livechat/rooms.delete',
      tags: ['Omnichannel Rooms'],
      summary: 'Remove a Closed Omnichannel Room',
      description:
        'Use this endpoint to delete a specific closed Omnichannel room from the workspace. Permission required: `remove-closed-livechat-room`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|7.12.0            | Added       |',
    })
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description: 'Enter the ID of the closed livechat room that you want to delete.',
            examples: ['nXHYnNu38qKRRtZDi'],
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1LivechatRoomResumeOnHold: oc
    .route({
      method: 'POST',
      path: '/api/v1/livechat/room.resumeOnHold',
      tags: ['Omnichannel Rooms'],
      summary: 'Resume Room On-Hold',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto"></div>\n\nUse this endpoint to resume a room that was on-hold. Permission required: `view-l-room`',
    })
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description: 'Enter the Omnichannel room ID that you want to resume.',
            examples: ['dCBiZX3XPWyPsa6pt'],
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  getApiV1LivechatRoomsFilters: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/rooms/filters',
      tags: ['Omnichannel Rooms'],
      summary: 'View Omnichannel Room Sources',
      description:
        'Use this endpoint to view the sources of the Omnichannel rooms, for example, an app or the Livechat widget. Permission required: `view-l-room`',
    })
    .output(
      z.object({
        filters: z
          .array(
            z.object({
              type: z.string().exactOptional(),
              id: z.string().exactOptional(),
              alias: z.string().exactOptional(),
              sidebarIcon: z.string().exactOptional(),
              defaultIcon: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1LivechatVisitorDepartmentTransfer: oc
    .route({
      method: 'POST',
      path: '/api/v1/livechat/visitor/department.transfer',
      tags: ['Omnichannel Rooms'],
      summary: 'Visitor Transfer Room',
      description:
        'This endpoint can be used by visitors to transfer an ongoing chat to another department.',
    })
    .input(
      z.object({
        token: z
          .string()
          .meta({
            description: 'Enter the visitor token.',
            examples: ['2c9035b72dec31be7e9ccbb3cbd9952394ea41c1517b76c528d403c00a3fccf9'],
          }),
        rid: z
          .string()
          .meta({ description: 'Enter the room ID.', examples: ['dCBiZX3XPWyPsa6pt'] }),
        department: z
          .string()
          .meta({
            description: 'Enter the department ID to which you want to transfer the chat.',
            examples: ['68304887113ac52640bc1ca6'],
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  getApiV1LivechatDepartment: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/department',
      tags: ['Omnichannel Departments'],
      summary: 'Get List of Departments',
      description:
        'Get a list of the departments.\nAt least one of the following permissions is required:\n* `view-livechat-departments`\n* `view-l-room`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | Removed the `query` parameter.       |\n|2.2.0             | Added support to pagination    |\n|0.42.0            | Added       |',
    })
    .input(
      z.object({
        text: z.string().exactOptional(),
        enabled: z.stringbool().exactOptional(),
        showArchived: z.stringbool().exactOptional(),
        onlyMyDepartments: z.stringbool().exactOptional(),
        excludeDepartmentId: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
      }),
    )
    .output(
      z.object({
        departments: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              enabled: z.boolean().exactOptional(),
              name: z.string().exactOptional(),
              description: z.string().exactOptional(),
              showOnRegistration: z.boolean().exactOptional(),
              showOnOfflineForm: z.boolean().exactOptional(),
              requestTagBeforeClosingChat: z.boolean().exactOptional(),
              email: z.string().exactOptional(),
              chatClosingTags: z.array(z.object({})).exactOptional(),
              offlineMessageChannelName: z.string().exactOptional(),
              abandonedRoomsCloseCustomMessage: z.string().exactOptional(),
              waitingQueueMessage: z.string().exactOptional(),
              departmentsAllowedToForward: z.array(z.object({})).exactOptional(),
              fallbackForwardDepartment: z.string().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              numAgents: z.int().exactOptional(),
              type: z.string().exactOptional(),
              businessHourId: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1LivechatDepartment: oc
    .route({
      method: 'POST',
      path: '/api/v1/livechat/department',
      tags: ['Omnichannel Departments'],
      summary: 'Register New Department',
      description:
        'Permission required: `manage-livechat-departments`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|1.0.0           | New fields for department updated |\n|0.42.0          | Added       |',
    })
    .input(
      z.object({
        department: z
          .object({
            enabled: z
              .boolean()
              .meta({
                description:
                  'Whether you want to enable the department. The value can be boolean true or false.',
              }),
            showOnRegistration: z
              .boolean()
              .meta({
                description:
                  'You can let visitors choose the department they want to talk to. The option will appear to your customer in the Livechat widget. The value can be boolean true or false.',
              }),
            name: z.string().meta({ description: 'The name of the department you are creating.' }),
            email: z.string().meta({ description: 'The email ID associated with the department.' }),
            showOnOfflineForm: z
              .boolean()
              .meta({
                description:
                  'If you want your department to be displayed during off-business hours. The value can be boolean true or false.',
              }),
            description: z
              .string()
              .meta({ description: 'A description of your department.' })
              .exactOptional(),
          })
          .meta({ description: 'The object which takes the department details.' }),
        agents: z
          .array(
            z.object({
              agentId: z
                .string()
                .meta({ description: 'The agent ID that you want to assign to the department.' })
                .exactOptional(),
              order: z
                .int()
                .meta({
                  description:
                    'Determines agent priority when multiple agents have the same chat count. Agents with lower order values are assigned chats before others.',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'The object with the agent details that you want to add to the department.',
          })
          .exactOptional(),
        departmentUnit: z
          .object({
            _id: z
              .string()
              .meta({ description: 'The id of the unit to assign the department.' })
              .exactOptional(),
          })
          .meta({
            description:
              'Assign the department to a [unit](https://docs.rocket.chat/docs/units).\n\n**Guidelines for assigning departments to a unit**\n- Permission required: `manage-livechat-departments`\n- If the user making the request is a [monitor](https://docs.rocket.chat/docs/monitors), they must be a supervisor of the specified unit.\n- If the user is not a monitor (such as an admin or [manager](https://docs.rocket.chat/docs/managers)), any unit can be associated to the department',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        department: z
          .object({
            enabled: z.boolean().exactOptional(),
            name: z.string().exactOptional(),
            numAgents: z.int().exactOptional(),
            showOnRegistration: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            _id: z.string().exactOptional(),
          })
          .exactOptional(),
        agents: z
          .array(
            z.object({
              agentId: z.string().exactOptional(),
              count: z.int().exactOptional(),
              order: z.int().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatDepartmentId: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/department/{_id}',
      tags: ['Omnichannel Departments'],
      summary: 'Get Department Information',
      description:
        'Get information about a specific department using the department ID.\nAt least one of the following permissions is required:\n* `view-livechat-departments`\n* `view-l-room`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|2.2.0             | Added `includeAgents` query parameter|\n|0.42.0            | Added       |',
    })
    .input(z.object({ _id: z.string(), includeAgents: z.stringbool().exactOptional() }))
    .output(
      z.object({
        department: z
          .object({
            _id: z.string().exactOptional(),
            enabled: z.boolean().exactOptional(),
            name: z.string().exactOptional(),
            description: z.string().exactOptional(),
            numAgents: z.int().exactOptional(),
            showOnRegistration: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
          })
          .exactOptional(),
        agents: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              agentId: z.string().exactOptional(),
              departmentId: z.string().exactOptional(),
              username: z.string().exactOptional(),
              count: z.int().exactOptional(),
              order: z.int().exactOptional(),
              _updatedAt: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  putApiV1LivechatDepartmentId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/livechat/department/{_id}',
      tags: ['Omnichannel Departments'],
      summary: 'Update Department',
      description:
        'Update the details of a specific department.\nPermissions required:\n* `manage-livechat-departments`\n* To add agents: `add-livechat-department-agents`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.42.0            | Added       |',
    })
    .input(
      z.object({
        _id: z.string(),
        department: z
          .object({
            enabled: z
              .boolean()
              .meta({
                description:
                  'Whether you want to enable the department. The value can be boolean true or false.',
              }),
            showOnRegistration: z
              .boolean()
              .meta({
                description:
                  'You can let visitors choose the department they want to talk to. The option will appear to your customer in the Livechat widget.\nThe value can be boolean true or false.',
              }),
            name: z.string().meta({ description: 'The name of the department you are creating.' }),
            email: z.string().meta({ description: 'The email ID associated with the department.' }),
            showOnOfflineForm: z
              .boolean()
              .meta({
                description:
                  'If you want your department to be displayed during off-business hours. The value can be boolean true or false.',
              }),
            description: z
              .string()
              .meta({ description: 'A description of your department.' })
              .exactOptional(),
          })
          .meta({ description: 'The object which takes the department details.' }),
        agents: z
          .array(
            z.object({
              agentId: z
                .string()
                .meta({ description: 'The agent ID that you want to assign to the department.' })
                .exactOptional(),
              count: z.string().exactOptional(),
              order: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        departmentUnit: z
          .object({
            _id: z
              .string()
              .meta({ description: 'The id of the unit to assign the department.' })
              .exactOptional(),
          })
          .meta({
            description:
              'Assign the department to a [unit](https://docs.rocket.chat/docs/units).\n\n**Guidelines for assigning departments to a unit**\n- Permission required: `manage-livechat-departments`\n- If the user making the request is a [monitor](https://docs.rocket.chat/docs/monitors), they must be a supervisor of the specified unit.\n- If the user is not a monitor (such as an admin or [manager](https://docs.rocket.chat/docs/managers)), any unit can be associated to the department.\n- Providing an empty object `({})`, undefined `({ _id: undefined})`, or null `({ _id: null})` for this parameter removes the department from the associated unit.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        department: z
          .object({
            _id: z.string().exactOptional(),
            enabled: z.boolean().exactOptional(),
            name: z.string().exactOptional(),
            description: z.string().exactOptional(),
            numAgents: z.int().exactOptional(),
            showOnRegistration: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
          })
          .exactOptional(),
        agents: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              agentId: z.string().exactOptional(),
              departmentId: z.string().exactOptional(),
              username: z.string().exactOptional(),
              count: z.int().exactOptional(),
              order: z.int().exactOptional(),
              _updatedAt: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  deleteApiV1LivechatDepartmentId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/livechat/department/{_id}',
      tags: ['Omnichannel Departments'],
      summary: 'Remove Department',
      description:
        'At least one of the following permissions is required:\n* `manage-livechat-departments`\n* `remove-livechat-department`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.42.0            | Added       |',
    })
    .input(z.object({ _id: z.string() }))
    .output(z.object({ success: z.boolean().exactOptional() })),
  getApiV1LivechatDepartmentAutocomplete: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/department.autocomplete',
      tags: ['Omnichannel Departments'],
      summary: 'Autocomplete Department',
      description:
        'Search for departments by name.\n\nAt least one of the following permissions is required:\n  * `view-livechat-departments`\n  * `view-l-room`\n\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Removed the `conditions` field from the `selector` parameter.       |\n| 8.8.0   | Deprecated the `conditions` field in the `selector` parameter. |',
    })
    .input(
      z.object({
        selector: z.string(),
        onlyMyDepartments: z.stringbool().exactOptional(),
        showArchived: z.stringbool().exactOptional(),
      }),
    )
    .output(
      z.object({
        items: z
          .array(z.object({ _id: z.string().exactOptional(), name: z.string().exactOptional() }))
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatDepartmentIdAgents: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/department/{_id}/agents',
      tags: ['Omnichannel Departments'],
      summary: 'Get Agents of Department',
      description:
        'Get the agents of a specific department. At least one of the following permissions is required:\n  * `view-livechat-departments`\n  * `view-l-room`',
    })
    .input(
      z.object({
        _id: z.string(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
      }),
    )
    .output(
      z.object({
        agents: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              agentId: z.string().exactOptional(),
              departmentId: z.string().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              count: z.int().exactOptional(),
              departmentEnabled: z.boolean().exactOptional(),
              order: z.int().exactOptional(),
              username: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1LivechatDepartmentIdAgents: oc
    .route({
      method: 'POST',
      path: '/api/v1/livechat/department/{_id}/agents',
      tags: ['Omnichannel Departments'],
      summary: 'Update Agents of Department',
      description:
        'Update the agents of a specific department. At least one of the following permissions is required:\n  * `add-livechat-department-agents`\n  * `manage-livechat-departments`',
    })
    .input(
      z.object({
        _id: z.string(),
        upsert: z
          .array(
            z.object({
              agentId: z.string().meta({ description: 'The agent ID.' }),
              username: z.string().meta({ description: 'The user name of the agent.' }),
            }),
          )
          .meta({ description: 'The object that contains the agent details.' }),
        remove: z
          .array(z.object({}))
          .meta({
            description: 'The object containing the details of the agent that you want to remove.',
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  getApiV1LivechatDepartmentListByIds: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/department.listByIds',
      tags: ['Omnichannel Departments'],
      summary: 'Get Departments by ID',
      description:
        'Get a list of departments by department IDs. At least one of the following permissions is required:\n  * `view-livechat-departments`\n  * `view-l-room`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | Removed the `fields` parameter.       |',
    })
    .input(z.object({ ids: z.string() }))
    .output(
      z.object({
        departments: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              enabled: z.boolean().exactOptional(),
              name: z.string().exactOptional(),
              description: z.string().exactOptional(),
              showOnRegistration: z.boolean().exactOptional(),
              showOnOfflineForm: z.boolean().exactOptional(),
              requestTagBeforeClosingChat: z.boolean().exactOptional(),
              email: z.string().exactOptional(),
              chatClosingTags: z.array(z.object({})).exactOptional(),
              offlineMessageChannelName: z.string().exactOptional(),
              abandonedRoomsCloseCustomMessage: z.string().exactOptional(),
              waitingQueueMessage: z.string().exactOptional(),
              departmentsAllowedToForward: z.string().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              numAgents: z.int().exactOptional(),
              ancestors: z.array(z.string()).exactOptional(),
              maxNumberSimultaneousChat: z.string().exactOptional(),
              type: z.string().exactOptional(),
              visitorInactivityTimeoutInSeconds: z.string().exactOptional(),
              parentId: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatAnalyticsDepartmentsAmountOfChats: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/analytics/departments/amount-of-chats',
      tags: ['Omnichannel Departments'],
      summary: 'Get Number of Chats',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGives the number of chat rooms by department. Permission required: `view-livechat-manager`',
    })
    .input(
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        start: z.string(),
        end: z.string(),
        answered: z.stringbool().exactOptional(),
        departmentId: z
          .string()
          .meta({ examples: ['64181a0728384134ed600dcc'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        departments: z
          .array(z.object({ rooms: z.int().exactOptional(), _id: z.string().exactOptional() }))
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatAnalyticsDepartmentsAverageServiceTime: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/analytics/departments/average-service-time',
      tags: ['Omnichannel Departments'],
      summary: 'Get Average Service Time',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nReturns average service time (in seconds) for chats by department. Permission required: `view-livechat-manager`',
    })
    .input(
      z.object({
        start: z.string(),
        end: z.string(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        departmentId: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        departments: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              averageServiceTimeInSeconds: z.int().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatAnalyticsDepartmentsAverageChatDurationTime: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/analytics/departments/average-chat-duration-time',
      tags: ['Omnichannel Departments'],
      summary: 'Get Average Chat Duration',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nReturns the average chat duration of each department. Permission required: `view-livechat-manager`',
    })
    .input(
      z.object({
        start: z.string(),
        end: z.string(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        departmentId: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        departments: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              averageChatDurationTimeInSeconds: z.int().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatAnalyticsDepartmentsTotalServiceTime: oc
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
      z.object({
        start: z.string(),
        end: z.string(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        departmentId: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        departments: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              chats: z.int().exactOptional(),
              serviceTimeDuration: z.int().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatAnalyticsDepartmentsAverageWaitingTime: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/analytics/departments/average-waiting-time',
      tags: ['Omnichannel Departments'],
      summary: 'Get Average Waiting Time',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGives the average visitor waiting time (in seconds) by department. Permission required: `view-livechat-manager`',
    })
    .input(
      z.object({
        start: z.string(),
        end: z.string(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        departmentId: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        departments: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              averageWaitingTimeInSeconds: z.int().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatAnalyticsDepartmentsTotalTransferredChats: oc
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
      z.object({
        start: z.string(),
        end: z.string(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        departmentId: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        departments: z
          .array(
            z.object({
              numberOfTransferredRooms: z.int().exactOptional(),
              _id: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatAnalyticsDepartmentsTotalAbandonedChats: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/analytics/departments/total-abandoned-chats',
      tags: ['Omnichannel Departments'],
      summary: 'Get Total Abandoned Chats',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGives the total number of abandoned chats (rooms) by department. Permission required: `view-livechat-manager`',
    })
    .input(
      z.object({
        start: z.string(),
        end: z.string(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        departmentId: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        departments: z
          .array(
            z.object({ abandonedRooms: z.int().exactOptional(), _id: z.string().exactOptional() }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatAnalyticsDepartmentsPercentageAbandonedChats: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/analytics/departments/percentage-abandoned-chats',
      tags: ['Omnichannel Departments'],
      summary: 'Get Percentage of Abandoned Chats',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGives the percentage of abandoned chats per department. Permission required: `view-livechat-manager`',
    })
    .input(
      z.object({
        start: z.string(),
        end: z.string(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        departmentId: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        departments: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              percentageOfAbandonedChats: z.int().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatDepartmentsArchived: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/departments/archived',
      tags: ['Omnichannel Departments'],
      summary: 'Get Archived Departments',
      description:
        'Get the list of archived departments in the workspace. Any of the following permissions is required: \n * `view-livechat-departments`\n * `view-l-room`',
    })
    .output(
      z.object({
        departments: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              enabled: z.boolean().exactOptional(),
              showOnRegistration: z.boolean().exactOptional(),
              name: z.string().exactOptional(),
              email: z.string().exactOptional(),
              showOnOfflineForm: z.boolean().exactOptional(),
              type: z.string().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              abandonedRoomsCloseCustomMessage: z.string().exactOptional(),
              allowReceiveForwardOffline: z.boolean().exactOptional(),
              chatClosingTags: z.array(z.object({})).exactOptional(),
              departmentsAllowedToForward: z.array(z.object({})).exactOptional(),
              description: z.string().exactOptional(),
              fallbackForwardDepartment: z.string().exactOptional(),
              offlineMessageChannelName: z.string().exactOptional(),
              requestTagBeforeClosingChat: z.boolean().exactOptional(),
              waitingQueueMessage: z.string().exactOptional(),
              numAgents: z.int().exactOptional(),
              ancestors: z.array(z.string()).exactOptional(),
              parentId: z.string().exactOptional(),
              archived: z.boolean().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1LivechatDepartmentIdArchive: oc
    .route({
      method: 'POST',
      path: '/api/v1/livechat/department/{_id}/archive',
      tags: ['Omnichannel Departments'],
      summary: 'Archive a Department',
      description:
        "Use this endpoint to archive a department. If a department is no longer needed but you want to retain it for future use, you can archive it.\n\nArchiving a department also disables it and removes it from the list of departments. To view archived departments, use the <a href='https://developer.rocket.chat/apidocs/get-archived-departments' target='_blank'>Get Archived Departments</a> endpoint.\n\nPermission required: `manage-livechat-departments`",
    })
    .input(z.object({ _id: z.string().meta({ examples: ['693fc4b0ddfe6ceaf280f7f6'] }) }))
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1LivechatDepartmentIdUnarchive: oc
    .route({
      method: 'POST',
      path: '/api/v1/livechat/department/{_id}/unarchive',
      tags: ['Omnichannel Departments'],
      summary: 'Unarchive a Department',
      description:
        "Use this endpoint to unarchive a department. The department returns to the list of departments, but it stays disabled because archiving a department also disables it. To enable the department again, use the <a href='https://developer.rocket.chat/apidocs/update-department' target='_blank'>Update Department</a> endpoint and set `enabled` to `true`.\n\nPermission required: `manage-livechat-departments`",
    })
    .input(z.object({ _id: z.string().meta({ examples: ['693fc4b0ddfe6ceaf280f7f6'] }) }))
    .output(z.object({ success: z.boolean().exactOptional() })),
  getApiV1LivechatDepartmentIsDepartmentCreationAvailable: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/department/isDepartmentCreationAvailable',
      tags: ['Omnichannel Departments'],
      summary: 'Check Department Creation',
      description:
        'Use this endpoint to check whether departments can be created on the workspace. Workspaces on the Premium plans have no limit to the number of departments that can be created. On Community workspaces, only one department can be created.\n\nAny of the following permissions is required:\n * `view-livechat-departments`\n * `manage-livechat-departments`',
    })
    .output(
      z.object({
        isDepartmentCreationAvailable: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1LivechatCustomFieldsSave: oc
    .route({
      method: 'POST',
      path: '/api/v1/livechat/custom-fields.save',
      tags: ['Omnichannel Custom Fields'],
      summary: 'Create Omnichannel Custom Field',
      description:
        "Create a new Omnichannel custom field or update an existing custom field. You can refer to the <a href='https://docs.rocket.chat/docs/omnichannel-custom-fields' target='_blank'>Omnichannel Custom Fields</a> user guide for details.\n\nPermission required: `view-livechat-manager`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | The `403` response returns `errorType: error-forbidden`.       |\n|7.11.0            | Added       |",
    })
    .input(
      z.object({
        customFieldId: z
          .string()
          .meta({
            description: 'If you want to update an existing custom field, enter the `field` value.',
            examples: ['address'],
          })
          .exactOptional(),
        customFieldData: z
          .object({
            field: z
              .string()
              .meta({ description: 'Enter a value for the field.', examples: ['address'] })
              .exactOptional(),
            label: z
              .string()
              .meta({ description: 'Enter a label for the field.', examples: ['address-line'] })
              .exactOptional(),
            visibility: z
              .string()
              .meta({
                description:
                  'The only options are `hidden` or `visible`. When visible, the custom field is displayed in the contact or room info for agents.',
              })
              .exactOptional(),
            scope: z
              .string()
              .meta({
                description:
                  'Set the scope of the custom field. The options are: `visitor` and `room`.\r\nRefer to the user guide for details.',
                examples: ['visitor'],
              })
              .exactOptional(),
            type: z
              .string()
              .meta({
                description:
                  'Set the input type of this field. The options are: `input` and `select`.',
                examples: ['input'],
              })
              .exactOptional(),
            searchable: z
              .boolean()
              .meta({
                description:
                  'Set whether or not searching in the Omnichannel Contact Center can be done with the custom field.',
              })
              .exactOptional(),
            regexp: z
              .string()
              .meta({
                description:
                  'Validate the values entered for the custom field using regular expressions. For example, [a-z]. This means that the custom field only accepts lowercase letters. Any other characters will display an error message.',
                examples: ['[a-z]'],
              })
              .exactOptional(),
            required: z
              .boolean()
              .meta({ description: 'Set whether or not this field should be mandatory.' })
              .exactOptional(),
            defaultValue: z
              .string()
              .meta({ description: 'Enter a default value for the field.', examples: ['default'] })
              .exactOptional(),
            options: z
              .string()
              .meta({
                description:
                  'If the field `type` is `select`, enter the options that users can select. The values must be comma-separated.',
                examples: ['optionA, optionB'],
              })
              .exactOptional(),
            public: z
              .boolean()
              .meta({
                description:
                  'If enabled, the custom field will be displayed in external applications, such as Livechat.',
              })
              .exactOptional(),
          })
          .meta({ description: 'In this object, provide the custom field data.' }),
      }),
    )
    .output(
      z.object({
        customField: z
          .object({
            label: z.string().exactOptional(),
            scope: z.string().exactOptional(),
            visibility: z.string().exactOptional(),
            type: z.string().exactOptional(),
            searchable: z.boolean().exactOptional(),
            regexp: z.string().exactOptional(),
            required: z.boolean().exactOptional(),
            defaultValue: z.string().exactOptional(),
            options: z.string().exactOptional(),
            public: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1LivechatCustomField: oc
    .route({
      method: 'POST',
      path: '/api/v1/livechat/custom.field',
      tags: ['Omnichannel Custom Fields'],
      summary: 'Send Custom Field Value',
      description:
        'Send the value for a custom field.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.70.0            | Added       |',
    })
    .input(
      z.object({
        token: z.string().meta({ description: 'The visitor token.' }),
        key: z.string().meta({ description: 'The custom field.' }),
        value: z.string().meta({ description: 'The value you want to set for the custom field.' }),
        overwrite: z.boolean().meta({ description: 'Overwrite the value of the custom field.' }),
      }),
    )
    .output(
      z.object({
        field: z
          .object({
            key: z.string().exactOptional(),
            value: z.string().exactOptional(),
            overwrite: z.boolean().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1LivechatCustomFields: oc
    .route({
      method: 'POST',
      path: '/api/v1/livechat/custom.fields',
      tags: ['Omnichannel Custom Fields'],
      summary: 'Send Array of Custom Field Values',
      description:
        'Send an array of values for different custom fields.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.70.0            | Added       |',
    })
    .input(
      z.object({
        token: z.string().meta({ description: 'The visitor token.' }),
        customFields: z
          .array(
            z.object({
              key: z.string().meta({ description: 'The custom field.' }),
              value: z
                .string()
                .meta({ description: 'The value you want to set for the custom field.' }),
              overwrite: z
                .boolean()
                .meta({ description: 'Overwrite the value of the custom field.' }),
            }),
          )
          .meta({
            description: 'The object in which you must enter the custom field information.',
          }),
      }),
    )
    .output(
      z.object({
        fields: z
          .array(
            z.object({
              Key: z.string().exactOptional(),
              value: z.string().exactOptional(),
              overwrite: z.boolean().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatCustomFields: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/custom-fields',
      tags: ['Omnichannel Custom Fields'],
      summary: 'Get Omnichannel Custom Fields',
      description:
        'Get a list of the Omnichannel custom fields.\nPermission required: `view-l-room`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|2.2.0             | Added       |',
    })
    .input(
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
        text: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        customFields: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              label: z.string().exactOptional(),
              scope: z.string().exactOptional(),
              visibility: z.string().exactOptional(),
              regexp: z.string().exactOptional(),
              searchable: z.boolean().exactOptional(),
              type: z.string().exactOptional(),
              required: z.boolean().exactOptional(),
              defaultValue: z.string().exactOptional(),
              options: z.string().exactOptional(),
              public: z.boolean().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              id: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatCustomFieldsId: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/custom-fields/{_id}',
      tags: ['Omnichannel Custom Fields'],
      summary: 'Get Custom Field Information',
      description:
        'Get details about a specific custom field.\nPermission required: `view-l-room`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|2.4.0             | Added       |',
    })
    .input(z.object({ _id: z.string() }))
    .output(
      z.object({
        customField: z
          .object({
            _id: z.string().exactOptional(),
            label: z.string().exactOptional(),
            scope: z.string().exactOptional(),
            visibility: z.string().exactOptional(),
            regexp: z.string().exactOptional(),
            searchable: z.boolean().exactOptional(),
            type: z.string().exactOptional(),
            required: z.boolean().exactOptional(),
            defaultValue: z.string().exactOptional(),
            options: z.string().exactOptional(),
            public: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            id: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1LivechatCustomFieldsDelete: oc
    .route({
      method: 'POST',
      path: '/api/v1/livechat/custom-fields.delete',
      tags: ['Omnichannel Custom Fields'],
      summary: 'Delete Omnichannel Custom Field',
      description:
        'Delete an Omnichannel custom field entry. Permission required: `view-livechat-manager`. (On the workspace UI, go to **Manage** > **Workspace** > **Permissions**. Search for the `View Omnichannel Manager` permission. By default, livechat managers and agents have this permission.)\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | The `403` response returns `errorType: error-forbidden`.       |\n|7.11.0            | Added       |',
    })
    .input(
      z.object({
        customFieldId: z
          .string()
          .meta({
            description: 'Enter the custom field name that you want to delete.',
            examples: ['class'],
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1LivechatPageVisited: oc
    .route({
      method: 'POST',
      path: '/api/v1/livechat/page.visited',
      tags: ['Livechat Page Visited'],
      summary: 'Send Visitor Navigation History',
      description: 'Retrieves the pages your visitor navigated on your website.',
    })
    .input(
      z.object({
        token: z.string().meta({ description: 'Enter the visitor token.' }),
        rid: z.string().meta({ description: 'Enter the room ID.' }).exactOptional(),
        pageInfo: z
          .object({
            change: z.string(),
            title: z.string(),
            location: z.object({ href: z.string() }),
          })
          .meta({ description: 'Enter the page information' }),
      }),
    )
    .output(
      z.object({
        page: z
          .object({
            msg: z.string().exactOptional(),
            navigation: z
              .object({
                page: z
                  .object({
                    change: z.string().exactOptional(),
                    title: z.string().exactOptional(),
                    location: z.object({ href: z.string().exactOptional() }).exactOptional(),
                  })
                  .exactOptional(),
                token: z.string().exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1LivechatTranscript: oc
    .route({
      method: 'POST',
      path: '/api/v1/livechat/transcript',
      tags: ['Omnichannel Transcript'],
      summary: 'Request Omnichannel Transcript',
      description:
        'The endpoint is used by visitors to request a transcript of their chat to be sent to their email once the conversation ends. The room must be closed before you can send a transcript.\n\nYou can also request transcripts for older conversations given that you know the older token and room ID.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.70.0             | Added       |',
    })
    .input(
      z.object({
        rid: z.string().meta({ description: 'The room ID.' }),
        token: z.string().meta({ description: 'The visitor token.' }),
        email: z
          .string()
          .meta({ description: "The visitor's email ID where the transcript should be sent." }),
      }),
    )
    .output(
      z.object({ message: z.string().exactOptional(), success: z.boolean().exactOptional() }),
    ),
  postApiV1LivechatTranscriptRid: oc
    .route({
      method: 'POST',
      path: '/api/v1/livechat/transcript/{rid}',
      tags: ['Omnichannel Transcript'],
      summary: 'Send Omnichannel Transcript',
      description:
        'This endpoint is used by agents and managers to schedule an email transcript to be sent once the chat is closed.\nPermission required: `send-omnichannel-chat-transcript`\nThe room must be opened.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.4.0            | Added       |',
    })
    .input(
      z.object({
        rid: z.string(),
        email: z
          .string()
          .meta({ description: 'The email address where the transcript should be sent.' }),
        subject: z.string().meta({ description: 'The subject of the email.' }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  deleteApiV1LivechatTranscriptRid: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/livechat/transcript/{rid}',
      tags: ['Omnichannel Transcript'],
      summary: 'Delete Omnichannel Transcript',
      description:
        "This endpoint is used to cancel any transcript requests for an open room, meaning that the chat transcript won't be sent after the chat is closed. You can not use Send Omnichannel Transcript endpoint twice at a time. You must delete the previous request with this endpoint before requesting again.\nPermission required: `send-omnichannel-chat-transcript`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.4.0            | Added       |",
    })
    .input(z.object({ rid: z.string() }))
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1OmnichannelRidRequestTranscript: oc
    .route({
      method: 'POST',
      path: '/api/v1/omnichannel/{rid}/request-transcript',
      tags: ['Omnichannel Transcript'],
      summary: 'Request PDF Transcript',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\n<a href="https://docs.rocket.chat/docs/omnichannel-conversations#conversation-transcript" target="_blank">Request a PDF transcript</a> for an Omnichannel conversation. The conversation must be closed before it can be exported.\n\nPermission required: `request-pdf-transcript`.\nOmnichannel <a href="https://docs.rocket.chat/docs/managers" target="_blank">managers</a> and <a href="https://docs.rocket.chat/docs/agents" target="_blank">agents</a> have this permission by default.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.0.0            | Added       |',
    })
    .input(z.object({ rid: z.string() }))
    .output(z.object({ success: z.boolean().exactOptional() })),
  getApiV1LivechatAgentsAgentIdDepartments: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/agents/{agentId}/departments',
      tags: ['Omnichannel Agent Stats'],
      summary: 'Get Agent Departments',
      description:
        'Returns the departments associated with an agent.\nPermission required: `view-l-room`',
    })
    .input(z.object({ agentId: z.string() }))
    .output(
      z.object({
        departments: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              agentId: z.string().exactOptional(),
              departmentId: z.string().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              count: z.int().exactOptional(),
              departmentEnabled: z.boolean().exactOptional(),
              order: z.int().exactOptional(),
              username: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatAnalyticsAgentsAverageServiceTime: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/analytics/agents/average-service-time',
      tags: ['Omnichannel Agent Stats'],
      summary: 'Get Agent Average Service Time',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGives the average service time (in seconds) for each agent.\nPermission required: `view-livechat-manager`',
    })
    .input(
      z.object({
        start: z.string(),
        end: z.string(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        agents: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              username: z.string().exactOptional(),
              averageServiceTimeInSeconds: z.int().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatAnalyticsAgentsTotalServiceTime: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/analytics/agents/total-service-time',
      tags: ['Omnichannel Agent Stats'],
      summary: 'Get Agent Total Service Time',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGives the total service time sorted by agent.\nPermission required: `view-livechat-manager`\n\n**Service time** means how long time the agent is online and available. It does not mean how long time the agent was busy answering chats.',
    })
    .input(
      z.object({
        start: z.string(),
        end: z.string(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        agents: z
          .array(
            z.object({
              chats: z.int().exactOptional(),
              _id: z.string().exactOptional(),
              username: z.string().exactOptional(),
              serviceTimeDuration: z.int().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatAnalyticsAgentsAvailableForServiceHistory: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/analytics/agents/available-for-service-history',
      tags: ['Omnichannel Agent Stats'],
      summary: 'Get History of Agents Available for Service',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nReturn the list of agents and their available time for the provided time frame.\nPermission required: `view-livechat-manager`',
    })
    .input(
      z.object({
        start: z.string(),
        end: z.string(),
        fullReport: z.stringbool().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        agents: z
          .array(
            z.object({
              serviceHistory: z
                .array(
                  z.object({
                    startedAt: z.string().exactOptional(),
                    stoppedAt: z.string().exactOptional(),
                  }),
                )
                .exactOptional(),
              availableTimeInSeconds: z.int().exactOptional(),
              username: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatAppearance: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/appearance',
      tags: ['Livechat Appearance'],
      summary: 'Get Livechat Appearance',
      description:
        'Get the settings about the widget appearance.\nPermission required: `view-livechat-manager`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.4.0             | Added       |',
    })
    .output(
      z.object({
        appearance: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              type: z.string().exactOptional(),
              group: z.string().exactOptional(),
              public: z.boolean().exactOptional(),
              i18nLabel: z.string().exactOptional(),
              packageValue: z.boolean().exactOptional(),
              valueSource: z.string().exactOptional(),
              hidden: z.boolean().exactOptional(),
              blocked: z.boolean().exactOptional(),
              sorter: z.int().exactOptional(),
              i18nDescription: z.string().exactOptional(),
              autocomplete: z.boolean().exactOptional(),
              ts: z.string().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              createdAt: z.string().exactOptional(),
              value: z.boolean().exactOptional(),
              secret: z.boolean().exactOptional(),
              section: z.string().exactOptional(),
              enterprise: z.boolean().exactOptional(),
              requiredOnWizard: z.boolean().exactOptional(),
              env: z.boolean().exactOptional(),
              enableQuery: z.string().exactOptional(),
              editor: z.string().exactOptional(),
              packageEditor: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1LivechatAppearance: oc
    .route({
      method: 'POST',
      path: '/api/v1/livechat/appearance',
      tags: ['Livechat Appearance'],
      summary: 'Set Livechat Appearance',
      description:
        'Update the <a href="https://docs.rocket.chat/docs/livechat-widget-appearance" target="_blank">livechat widget appearance</a> settings.\nPermission required: `view-livechat-manager`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.4.0           | Added       |',
    })
    .input(z.array(z.object({ _id: z.string(), value: z.boolean() })))
    .output(z.object({ success: z.boolean().exactOptional() })),
  getApiV1LivechatBusinessHours: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/business-hours',
      tags: ['Omnichannel Business Hours'],
      summary: 'Get Business Hours',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nRetrieves all the <a href=\'https://docs.rocket.chat/docs/business-hours\' target=\'_blank\'>business hours</a> attached to a workspace.\nPermission required: `view-livechat-business-hours`',
    })
    .input(
      z.object({
        name: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
      }),
    )
    .output(
      z.object({
        businessHours: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              name: z.string().exactOptional(),
              active: z.boolean().exactOptional(),
              type: z.string().exactOptional(),
              ts: z.string().exactOptional(),
              workHours: z
                .array(
                  z.object({
                    day: z.string().exactOptional(),
                    start: z
                      .object({
                        time: z.string().exactOptional(),
                        utc: z
                          .object({
                            dayOfWeek: z.string().exactOptional(),
                            time: z.string().exactOptional(),
                          })
                          .exactOptional(),
                        cron: z
                          .object({
                            dayOfWeek: z.string().exactOptional(),
                            time: z.string().exactOptional(),
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    finish: z
                      .object({
                        time: z.string().exactOptional(),
                        utc: z
                          .object({
                            dayOfWeek: z.string().exactOptional(),
                            time: z.string().exactOptional(),
                          })
                          .exactOptional(),
                        cron: z
                          .object({
                            dayOfWeek: z.string().exactOptional(),
                            time: z.string().exactOptional(),
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    open: z.boolean().exactOptional(),
                  }),
                )
                .exactOptional(),
              timezone: z
                .object({ name: z.string().exactOptional(), utc: z.string().exactOptional() })
                .exactOptional(),
              _updatedAt: z.string().exactOptional(),
              departmentsToApplyBusinessHour: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatBusinessHour: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/business-hour',
      tags: ['Omnichannel Business Hours'],
      summary: 'Get Default Business Hour',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nFetches the default business hours of a workspace.\nPermission required: `view-livechat-business-hours`',
    })
    .output(
      z.object({
        businessHour: z
          .object({
            _id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            active: z.boolean().exactOptional(),
            type: z.string().exactOptional(),
            ts: z.string().exactOptional(),
            workHours: z
              .array(
                z.object({
                  day: z.string().exactOptional(),
                  start: z
                    .object({
                      time: z.string().exactOptional(),
                      utc: z
                        .object({
                          dayOfWeek: z.string().exactOptional(),
                          time: z.string().exactOptional(),
                        })
                        .exactOptional(),
                      cron: z
                        .object({
                          dayOfWeek: z.string().exactOptional(),
                          time: z.string().exactOptional(),
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  finish: z
                    .object({
                      time: z.string().exactOptional(),
                      utc: z
                        .object({
                          dayOfWeek: z.string().exactOptional(),
                          time: z.string().exactOptional(),
                        })
                        .exactOptional(),
                      cron: z
                        .object({
                          dayOfWeek: z.string().exactOptional(),
                          time: z.string().exactOptional(),
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  code: z.int().exactOptional(),
                  open: z.boolean().exactOptional(),
                }),
              )
              .exactOptional(),
            timezone: z
              .object({ name: z.string().exactOptional(), utc: z.string().exactOptional() })
              .exactOptional(),
            _updatedAt: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1LivechatBusinessHoursRemove: oc
    .route({
      method: 'POST',
      path: '/api/v1/livechat/business-hours.remove',
      tags: ['Omnichannel Business Hours'],
      summary: 'Remove Business Hour',
      description: 'Remove an Omnichannel business hour. ',
    })
    .input(
      z.object({
        _id: z
          .string()
          .meta({
            description: 'Enter the business hour ID that you want to delete.',
            examples: ['6953aca46ff48667974be88c'],
          }),
        type: z
          .string()
          .meta({
            description: 'Enter the type of the business hour. It can be `default` or `custom`.',
            examples: ['default'],
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1LivechatBusinessHoursSave: oc
    .route({
      method: 'POST',
      path: '/api/v1/livechat/business-hours.save',
      tags: ['Omnichannel Business Hours'],
      summary: 'Create a Business Hour',
      description: 'Use this endpoint to create a new Omnichannel business hour.',
    })
    .input(
      z.object({
        name: z
          .string()
          .meta({
            description: 'Enter a name for the business hour.',
            examples: ['Support Business Hour'],
          }),
        timezoneName: z
          .string()
          .meta({
            description:
              'Enter the timezone for the business hour. You can view the list of time zones from the Business Hours settings in the workspace.',
            examples: ['Asia/Bangkok'],
          }),
        daysOpen: z
          .array(z.string().meta({ examples: ['["Monday", "Tuesday", "Wednesday"]'] }))
          .meta({
            description: 'Enter the days of the week that the business hour will apply to.',
          }),
        departmentsToApplyBusinessHour: z
          .string()
          .meta({
            description: 'Enter the department ID to which the business hour must be applied.',
            examples: ['68304887113ac52640bc1ca6'],
          }),
        active: z
          .boolean()
          .meta({
            description:
              'Enter whether or not the business hour must be active as soon as it is created.',
          }),
        type: z
          .string()
          .meta({
            description: 'Enter the type of the business hour. It can be `default` or `custom`.',
          }),
        workHours: z
          .array(
            z.object({
              day: z
                .string()
                .meta({ description: 'Enter the day of the week.', examples: ['Monday'] }),
              start: z
                .string()
                .meta({
                  description: 'Enter the start time of the business hour.',
                  examples: ['08:00:00'],
                }),
              finish: z
                .string()
                .meta({
                  description: 'Enter the end time of the business hour.',
                  examples: ['16:00:00'],
                }),
              open: z
                .boolean()
                .default(true)
                .meta({
                  description:
                    'Enter whether or not this work hour is active. If you set this as `false`, the work hour will not be included in the business hour.',
                }),
            }),
          )
          .meta({
            description:
              'Enter the work hours for each open day. Make sure to include the day you have added to the `daysOpen` parameter. Otherwise, it will not be included in the business hour.',
          }),
        _id: z
          .string()
          .meta({
            description: 'Use this parameter to update an existing business hour.',
            examples: ['668c72e86dfe572b40b90e30'],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  getApiV1LivechatAnalyticsDashboardsConversationTotalizers: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/analytics/dashboards/conversation-totalizers',
      tags: ['Omnichannel Dashboards'],
      summary: 'Get Conversation Metrics',
      description:
        'Retrieves metrics about all conversations.\nPermission required: `view-livechat-manager`',
    })
    .input(
      z.object({ start: z.string(), end: z.string(), departmentId: z.string().exactOptional() }),
    )
    .output(
      z.object({
        totalizers: z
          .array(z.object({ title: z.string().exactOptional(), value: z.int().exactOptional() }))
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatAnalyticsDashboardsAgentsProductivityTotalizers: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/analytics/dashboards/agents-productivity-totalizers',
      tags: ['Omnichannel Dashboards'],
      summary: 'Get Agent Service Time Metrics',
      description: 'Permission required: `view-livechat-manager`',
    })
    .input(
      z.object({ start: z.string(), end: z.string(), departmentId: z.string().exactOptional() }),
    )
    .output(
      z.object({
        totalizers: z
          .array(z.object({ title: z.string().exactOptional(), value: z.string().exactOptional() }))
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatAnalyticsDashboardsChatsTotalizers: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/analytics/dashboards/chats-totalizers',
      tags: ['Omnichannel Dashboards'],
      summary: 'Get Chat Metrics',
      description:
        'Retrieves information about the chats.\nPermission required: `view-livechat-manager`',
    })
    .input(
      z.object({ start: z.string(), end: z.string(), departmentId: z.string().exactOptional() }),
    )
    .output(z.object({})),
  getApiV1LivechatAnalyticsDashboardsProductivityTotalizers: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/analytics/dashboards/productivity-totalizers',
      tags: ['Omnichannel Dashboards'],
      summary: 'Get Chat Metrics by Time',
      description:
        'Retrieves the average time for Livechat conversations.\nPermission required: `view-livechat-manager`',
    })
    .input(
      z.object({ start: z.string(), end: z.string(), departmentId: z.string().exactOptional() }),
    )
    .output(
      z.object({
        totalizers: z
          .array(z.object({ title: z.string().exactOptional(), value: z.string().exactOptional() }))
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatAnalyticsDashboardsChartsChats: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/analytics/dashboards/charts/chats',
      tags: ['Omnichannel Dashboards'],
      summary: 'Get Chats Status',
      description:
        'Retrieves the status of chats for a specific time duration.\nPermission required: `view-livechat-manager`',
    })
    .input(
      z.object({ start: z.string(), end: z.string(), departmentId: z.string().exactOptional() }),
    )
    .output(
      z.object({
        open: z.int().exactOptional(),
        closed: z.int().exactOptional(),
        queued: z.int().exactOptional(),
        onhold: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatAnalyticsDashboardsChartsChatsPerAgent: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/analytics/dashboards/charts/chats-per-agent',
      tags: ['Omnichannel Dashboards'],
      summary: 'Get Chat Status of Agents',
      description:
        'Retrieves the status of chats per agent for a specific time duration.\nPermission required: `view-livechat-manager`',
    })
    .input(
      z.object({ start: z.string(), end: z.string(), departmentId: z.string().exactOptional() }),
    )
    .output(
      z.object({
        'test.cat': z
          .object({ open: z.int().exactOptional(), closed: z.int().exactOptional() })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatAnalyticsDashboardsChartsAgentsStatus: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/analytics/dashboards/charts/agents-status',
      tags: ['Omnichannel Dashboards'],
      summary: 'Get Status of Agents',
      description:
        'Retrieves the number of agents for each status.\nPermission required: `view-livechat-manager`',
    })
    .input(z.object({ departmentId: z.string().exactOptional() }))
    .output(
      z.object({
        _id: z.string().exactOptional(),
        offline: z.int().exactOptional(),
        away: z.int().exactOptional(),
        busy: z.int().exactOptional(),
        available: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatAnalyticsDashboardsChartsChatsPerDepartment: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/analytics/dashboards/charts/chats-per-department',
      tags: ['Omnichannel Dashboards'],
      summary: 'Get Chats Status for Departments',
      description:
        'Retrieves the status of chats for each department.\nPermission required: `view-livechat-manager`',
    })
    .input(
      z.object({ start: z.string(), end: z.string(), departmentId: z.string().exactOptional() }),
    )
    .output(
      z.object({
        Test: z
          .object({ open: z.int().exactOptional(), closed: z.int().exactOptional() })
          .exactOptional(),
        Sales: z
          .object({ open: z.int().exactOptional(), closed: z.int().exactOptional() })
          .exactOptional(),
        Finance: z
          .object({ open: z.int().exactOptional(), closed: z.int().exactOptional() })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatAnalyticsDashboardsChartsTimings: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/analytics/dashboards/charts/timings',
      tags: ['Omnichannel Dashboards'],
      summary: 'Get Chat Times',
      description: 'Permission required: `view-livechat-manager`',
    })
    .input(
      z.object({ start: z.string(), end: z.string(), departmentId: z.string().exactOptional() }),
    )
    .output(
      z.object({
        response: z
          .object({ avg: z.int().exactOptional(), longest: z.int().exactOptional() })
          .exactOptional(),
        reaction: z
          .object({ avg: z.int().exactOptional(), longest: z.int().exactOptional() })
          .exactOptional(),
        chatDuration: z
          .object({ avg: z.int().exactOptional(), longest: z.int().exactOptional() })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatLivechatAnalyticsDashboardsChartsData: oc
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
      z.object({
        start: z.string().meta({ examples: ['2025-01-01'] }),
        end: z.string().meta({ examples: ['2025-10-01'] }),
        chartName: z.string().meta({ examples: ['Total_conversations'] }),
        departmentId: z
          .string()
          .meta({ examples: ['64181a0728384134ed600dcc'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        chartLabel: z.string().exactOptional(),
        dataLabels: z.array(z.string()).exactOptional(),
        dataPoints: z.array(z.int()).exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatInquiriesList: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/inquiries.list',
      tags: ['Omnichannel Inquiries'],
      summary: 'Get Inquiries List',
      description:
        "Lists all open inquiries. An incoming chat that has not yet been taken by the agent is called an inquiry. After it's been taken by the agent it is referred to as room.\nPermission required: `view-livechat-manager`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|1.2.0            | Added       |",
    })
    .input(
      z.object({
        department: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
      }),
    )
    .output(
      z.object({
        inquiries: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              rid: z.string().exactOptional(),
              name: z.string().exactOptional(),
              ts: z.string().exactOptional(),
              status: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1LivechatInquiriesTake: oc
    .route({
      method: 'POST',
      path: '/api/v1/livechat/inquiries.take',
      tags: ['Omnichannel Inquiries'],
      summary: 'Take Inquiry',
      description:
        'Join an open inquiry.\nPermission required: `view-l-room`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|1.2.0            | Added       |',
    })
    .input(
      z.object({
        inquiryId: z.string().meta({ description: 'The inquiry ID.' }),
        userId: z
          .string()
          .meta({
            description:
              "The user's (agent) ID who is taking the inquiry. The user must have `view-l-room` permission.",
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  getApiV1LivechatInquiriesQueuedForUser: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/inquiries.queuedForUser',
      tags: ['Omnichannel Inquiries'],
      summary: 'List Queued User Inquiries',
      description:
        'Permission required: `view-l-room`\nThe `livechat/inquiries.queued` endpoint has been removed from 7.0. Use this endpoint instead.',
    })
    .input(
      z.object({
        department: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
      }),
    )
    .output(
      z.object({
        inquiries: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              rid: z.string().exactOptional(),
              name: z.string().exactOptional(),
              ts: z.string().exactOptional(),
              department: z.string().exactOptional(),
              message: z.string().exactOptional(),
              status: z.string().exactOptional(),
              v: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  token: z.string().exactOptional(),
                  status: z.string().exactOptional(),
                })
                .exactOptional(),
              t: z.string().exactOptional(),
              queueOrder: z.int().exactOptional(),
              estimatedWaitingTimeQueue: z.int().exactOptional(),
              estimatedServiceTimeAt: z.string().exactOptional(),
              _updatedAt: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatInquiriesGetOne: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/inquiries.getOne',
      tags: ['Omnichannel Inquiries'],
      summary: 'Get Inquiry by Room',
      description:
        'Permission required: `view-l-room`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|2.4.0            | Added       |',
    })
    .input(z.object({ roomId: z.string() }))
    .output(
      z.object({
        inquiry: z
          .object({
            _id: z.string().exactOptional(),
            rid: z.string().exactOptional(),
            name: z.string().exactOptional(),
            ts: z.string().exactOptional(),
            message: z.string().exactOptional(),
            status: z.string().exactOptional(),
            v: z
              .object({
                _id: z.string().exactOptional(),
                username: z.string().exactOptional(),
                token: z.string().exactOptional(),
                status: z.string().exactOptional(),
                activity: z.array(z.string()).exactOptional(),
              })
              .exactOptional(),
            t: z.string().exactOptional(),
            priorityWeight: z.int().exactOptional(),
            estimatedWaitingTimeQueue: z.int().exactOptional(),
            source: z.object({ type: z.string().exactOptional() }).exactOptional(),
            _updatedAt: z.string().exactOptional(),
            lastMessage: z
              .object({
                _id: z.string().exactOptional(),
                rid: z.string().exactOptional(),
                msg: z.string().exactOptional(),
                ts: z.string().exactOptional(),
                u: z
                  .object({
                    _id: z.string().exactOptional(),
                    username: z.string().exactOptional(),
                    name: z.string().exactOptional(),
                  })
                  .exactOptional(),
                _updatedAt: z.string().exactOptional(),
                urls: z.array(z.object({})).exactOptional(),
                mentions: z.array(z.object({})).exactOptional(),
                channels: z.array(z.object({})).exactOptional(),
                md: z
                  .array(
                    z.object({
                      type: z.string().exactOptional(),
                      value: z
                        .array(
                          z.object({
                            type: z.string().exactOptional(),
                            value: z.string().exactOptional(),
                          }),
                        )
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            takenAt: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  putApiV1LivechatInquirySetSLA: oc
    .route({
      method: 'PUT',
      path: '/api/v1/livechat/inquiry.setSLA',
      tags: ['Omnichannel Inquiries'],
      summary: 'Set SLA Policy to Inquiry',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nSet <a href="https://docs.rocket.chat/docs/sla-policies" target="_blank">SLA policy</a> to an inquiry. You can only set the policy for an inquiry that has not been taken by an agent.\n\nAt least one of the following permissions is required:\n* `view-l-room`\n* `manage-livechat-sla`\n\n### Changelog\n| Version | Description  |\n| ------- |--------------|\n| 5.0.0  | Added         |',
    })
    .input(
      z.object({
        roomId: z.string().meta({ description: 'The room ID.' }),
        sla: z.string().meta({ description: 'Name or ID of the SLA policy.' }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1LivechatInquiriesReturnAsInquiry: oc
    .route({
      method: 'POST',
      path: '/api/v1/livechat/inquiries.returnAsInquiry',
      tags: ['Omnichannel Inquiries'],
      summary: 'Move Chat to Inquiry',
      description:
        'This endpoint is used to move an open chat to the queue. Permission required: `view-l-room`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|7.12.0            | Added       |',
    })
    .input(
      z.object({
        roomId: z
          .string()
          .meta({ description: 'Enter the room ID that you want to return to the queue.' }),
        departmentId: z
          .string()
          .meta({ description: 'Enter the department ID that the chat is part of.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({ result: z.boolean().exactOptional(), success: z.boolean().exactOptional() }),
    ),
  getApiV1LivechatIntegrationsSettings: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/integrations.settings',
      tags: ['Livechat'],
      summary: 'Get Livechat Integrations',
      description:
        'Retrieves a list of integration settings.\nPermission required: `view-livechat-manager`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|2.2.0             | Added       |',
    })
    .output(
      z.object({
        settings: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              autocomplete: z.boolean().exactOptional(),
              blocked: z.boolean().exactOptional(),
              createdAt: z.string().exactOptional(),
              group: z.string().exactOptional(),
              hidden: z.boolean().exactOptional(),
              i18nDescription: z.string().exactOptional(),
              i18nLabel: z.string().exactOptional(),
              packageValue: z.string().exactOptional(),
              secret: z.boolean().exactOptional(),
              section: z.string().exactOptional(),
              sorter: z.int().exactOptional(),
              ts: z.string().exactOptional(),
              type: z.string().exactOptional(),
              value: z.string().exactOptional(),
              valueSource: z.string().exactOptional(),
              meteorSettingsValue: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatQueue: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/queue',
      tags: ['Livechat'],
      summary: 'Get Livechat Queue',
      description:
        'Permission required: `view-l-room`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|2.4.0             | Added       |',
    })
    .input(
      z.object({
        departmentId: z.string().exactOptional(),
        agentId: z.string().exactOptional(),
        includeOfflineAgents: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
      }),
    )
    .output(
      z.object({
        queue: z
          .array(
            z.object({
              chats: z.int().exactOptional(),
              user: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  status: z.string().exactOptional(),
                })
                .exactOptional(),
              department: z
                .object({ _id: z.string().exactOptional(), name: z.string().exactOptional() })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1LivechatSmsIncomingService: oc
    .route({
      method: 'POST',
      path: '/api/v1/livechat/sms-incoming/{service}',
      tags: ['Livechat'],
      summary: 'Livechat SMS Incoming (Twilio)',
      description:
        'Receive SMS.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.42.0            | Added      |',
    })
    .input(
      z.object({
        service: z.string(),
        From: z.string().exactOptional(),
        To: z.string().exactOptional(),
        Body: z.string().exactOptional(),
        ToCountry: z.string().exactOptional(),
        ToState: z.string().exactOptional(),
        ToCity: z.string().exactOptional(),
        ToZip: z.string().exactOptional(),
        FromCountry: z.string().exactOptional(),
        FromState: z.string().exactOptional(),
        FromCity: z.string().exactOptional(),
        FromZip: z.string().exactOptional(),
      }),
    ),
  getApiV1LivechatConfigRouting: oc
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
      z.object({
        config: z
          .object({
            previewRoom: z.boolean().exactOptional(),
            showConnecting: z.boolean().exactOptional(),
            showQueue: z.boolean().exactOptional(),
            showQueueLink: z.boolean().exactOptional(),
            returnQueue: z.boolean().exactOptional(),
            enableTriggerAction: z.boolean().exactOptional(),
            autoAssignAgent: z.boolean().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatTriggers: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/triggers',
      tags: ['Livechat Triggers'],
      summary: 'Get List of Livechat Triggers',
      description:
        'Permission required: `view-livechat-manager`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|2.2.0             | Added       |',
    })
    .input(
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
      }),
    )
    .output(
      z.object({
        triggers: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              name: z.string().exactOptional(),
              description: z.string().exactOptional(),
              enabled: z.boolean().exactOptional(),
              runOnce: z.boolean().exactOptional(),
              conditions: z
                .array(
                  z.object({ name: z.string().exactOptional(), value: z.string().exactOptional() }),
                )
                .exactOptional(),
              actions: z
                .array(
                  z.object({
                    name: z.string().exactOptional(),
                    params: z
                      .object({
                        sender: z.string().exactOptional(),
                        msg: z.string().exactOptional(),
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
              _updatedAt: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1LivechatTriggers: oc
    .route({
      method: 'POST',
      path: '/api/v1/livechat/triggers',
      tags: ['Livechat Triggers'],
      summary: 'Create or Update Livechat Triggers',
      description:
        'Permission required: `view-livechat-manager`\n\nSee the <a href="https://docs.rocket.chat/docs/livechat-triggers" target="_blank">Livechat Triggers</a> guide for more information.',
    })
    .input(
      z.object({
        _id: z
          .string()
          .meta({
            description: 'If you want to update a trigger, enter the trigger ID.',
            examples: ['65fa8f42482d68e364'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Enter a name for the trigger.', examples: ['test-trigger'] }),
        description: z
          .string()
          .meta({
            description: 'Enter a description for the trigger.',
            examples: ['Test trigger with the endpoint.'],
          }),
        enabled: z
          .boolean()
          .default(true)
          .meta({ description: 'Whether the trigger is enabled for use or not.' }),
        runOnce: z
          .boolean()
          .default(false)
          .meta({ description: 'Whether the trigger will be run only once for each visitor.' }),
        conditions: z
          .array(
            z.object({
              name: z
                .string()
                .meta({
                  description:
                    'The condition that should take place for the trigger to execute. The possible values are:\n* `time-on-site`: The amount of time a visitor is on the site.\n* `page-url`: The site URL that a visitor visits.\n* `chat-opened-by-visitor`: The chat is opened by the visitor.\n* `after-guest-registration`: The guest is registered to the chat.',
                })
                .exactOptional(),
              value: z
                .xor([z.number(), z.string()])
                .meta({
                  description:
                    'Enter the value of the `page-url` (string) or the `time-on-site`, in seconds (number). Otherwise, you can enter `null`.',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Enter the conditions for the trigger to execute.' }),
        actions: z
          .array(
            z.object({
              name: z
                .string()
                .meta({
                  description:
                    'The name of the trigger action that takes place. The possible values are:\r\n* `send-message`: A message is sent to the visitor.\r\n* `use-external-service`: An external service is used for the trigger action.',
                })
                .exactOptional(),
              params: z
                .object({
                  sender: z
                    .string()
                    .meta({
                      description:
                        'The sender of the trigger action. The possible values are:\r\n* `queue`: Impersonate the next available agent in the queue.\r\n* `custom`: Use a specific agent or bot.',
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description:
                        'Enter the name of the agent or bot that you want to use, if the `sender` is `custom`.',
                    })
                    .exactOptional(),
                  msg: z
                    .string()
                    .meta({
                      description:
                        'Enter a message for the visitor, if the action `name` is `send-message`.',
                    })
                    .exactOptional(),
                  serviceUrl: z
                    .string()
                    .meta({
                      description:
                        'Enter the external service URL you want to use, if the action `name` is `use-external-service`.',
                      examples: ['http://localhost:3000/api/vX'],
                    })
                    .exactOptional(),
                  serviceTimeout: z
                    .number()
                    .meta({
                      description:
                        'Enter the service timeout value, in seconds, if the action `name` is `use-external-service`.',
                      examples: [5000],
                    })
                    .exactOptional(),
                  serviceFallbackMessage: z
                    .string()
                    .meta({
                      description:
                        'Enter a message when the service is not accessible, if the action `name` is `use-external-service`.',
                      examples: ['Were sorry, we cannot complete your request'],
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Enter the parameter values for the trigger action.' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'The actions that take place once the trigger is executed.' }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  getApiV1LivechatTriggersId: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/triggers/{_id}',
      tags: ['Livechat Triggers'],
      summary: 'Get Livechat Trigger',
      description:
        'Get the details about a specific trigger.\nPermission required: `view-livechat-manager`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|2.2.0             | Added       |',
    })
    .input(z.object({ _id: z.string() }))
    .output(
      z.object({
        trigger: z
          .object({
            _id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            description: z.string().exactOptional(),
            enabled: z.boolean().exactOptional(),
            runOnce: z.boolean().exactOptional(),
            conditions: z
              .array(
                z.object({ name: z.string().exactOptional(), value: z.string().exactOptional() }),
              )
              .exactOptional(),
            actions: z
              .array(
                z.object({
                  name: z.string().exactOptional(),
                  params: z
                    .object({ sender: z.string().exactOptional(), msg: z.string().exactOptional() })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            _updatedAt: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  deleteApiV1LivechatTriggersId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/livechat/triggers/{_id}',
      tags: ['Livechat Triggers'],
      summary: 'Delete a trigger',
      description: 'Permission required: `view-livechat-manager`',
    })
    .input(z.object({ _id: z.string() }))
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1LivechatTriggersExternalServiceTest: oc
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
      z.object({
        webhookUrl: z
          .string()
          .meta({
            description: 'Enter the external webhook URL.',
            examples: ['https://webhook.site/2f5df6a1-592c-4d9f-8f36-ab15ca3caf23'],
          }),
        timeout: z
          .string()
          .meta({
            description:
              'Enter the time in milliseconds to wait for the external service to respond before cancelling the request.',
            examples: ['10000'],
          }),
        fallbackMessage: z
          .string()
          .default('Request timeout')
          .meta({ description: 'Enter the message to send after the timeout ends.' }),
      }),
    )
    .output(
      z.object({
        triggerId: z.string().exactOptional(),
        response: z
          .object({
            statusCode: z.int().exactOptional(),
            contents: z
              .array(z.object({ msg: z.string().exactOptional(), order: z.int().exactOptional() }))
              .exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatMonitors: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/monitors',
      tags: ['Omnichannel Monitors'],
      summary: 'Get List of Monitors',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nRetrieves a list of <a href=\'https://docs.rocket.chat/docs/monitors\' target=\'_blank\'>monitors</a>.\nPermission required: `manage-livechat-monitors`',
    })
    .input(
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
        text: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        monitors: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              username: z.string().exactOptional(),
              emails: z
                .array(
                  z.object({
                    address: z.string().exactOptional(),
                    verified: z.boolean().exactOptional(),
                  }),
                )
                .exactOptional(),
              status: z.string().exactOptional(),
              name: z.string().exactOptional(),
              statusLivechat: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatMonitorsUsername: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/monitors/{username}',
      tags: ['Omnichannel Monitors'],
      summary: 'Get a Monitor',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGet details of a specific monitor.\nPermission required: `manage-livechat-monitors`',
    })
    .input(z.object({ username: z.string() }))
    .output(
      z.object({
        _id: z.string().exactOptional(),
        username: z.string().exactOptional(),
        emails: z
          .array(
            z.object({
              address: z.string().exactOptional(),
              verified: z.boolean().exactOptional(),
            }),
          )
          .exactOptional(),
        status: z.string().exactOptional(),
        name: z.string().exactOptional(),
        statusLivechat: z.string().exactOptional(),
        livechat: z
          .object({ maxNumberSimultaneousChat: z.string().exactOptional() })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1LivechatMonitorsDelete: oc
    .route({
      method: 'POST',
      path: '/api/v1/livechat/monitors.delete',
      tags: ['Omnichannel Monitors'],
      summary: 'Delete a Monitor',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nDelete an Omnichannel monitor. Permission required: `manage-livechat-monitors`',
    })
    .input(
      z.object({
        username: z
          .string()
          .meta({
            description: 'Enter the username that you want to remove as the monitor.',
            examples: ['test.user'],
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1LivechatMonitorsCreate: oc
    .route({
      method: 'POST',
      path: '/api/v1/livechat/monitors.create',
      tags: ['Omnichannel Monitors'],
      summary: 'Create a Monitor',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nAdd a user as monitor. Permission required: `manage-livechat-monitors`',
    })
    .input(
      z.object({
        username: z
          .string()
          .meta({
            description: 'Enter the username that you want to add as monitor.',
            examples: ['test.user'],
          }),
      }),
    )
    .output(
      z.object({
        _id: z.string().exactOptional(),
        username: z.string().exactOptional(),
        roles: z.array(z.string()).exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatPriorities: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/priorities',
      tags: ['Omnichannel Priorities'],
      summary: 'Get List of Priorities',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nRetrieves list of existing <a href=\'https://docs.rocket.chat/docs/priorities\' target=\'_blank\'>priorities</a>. At least one of the following permissions is required:\n  * `manage-livechat-priorities`\n  * `view-l-room`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|6.0.0         | Added       |',
    })
    .input(
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
        text: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        priorities: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              i18n: z.string().exactOptional(),
              sortItem: z.int().exactOptional(),
              dirty: z.boolean().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatPrioritiesPriorityId: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/priorities/{priorityId}',
      tags: ['Omnichannel Priorities'],
      summary: 'Get a Priority',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGet details of a specific priority.\nAt least one of the following permissions is required:\n  * `manage-livechat-priorities`\n  * `view-l-room`\n\n### Changelog\n| Version | Description  |\n| ------- |--------------|\n| 6.0.0  | Added         |',
    })
    .input(z.object({ priorityId: z.string() }))
    .output(
      z.object({
        _id: z.string().exactOptional(),
        i18n: z.string().exactOptional(),
        sortItem: z.int().exactOptional(),
        dirty: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  putApiV1LivechatPrioritiesPriorityId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/livechat/priorities/{priorityId}',
      tags: ['Omnichannel Priorities'],
      summary: 'Update Priority',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nUpdate an existing priority.\nPermission required: `manage-livechat-priorities`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|6.0.0         | Added       |',
    })
    .input(
      z.object({
        priorityId: z.string(),
        name: z.string().meta({ description: 'The name of the priority.' }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  getApiV1LivechatPrioritiesReset: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/priorities.reset',
      tags: ['Omnichannel Priorities'],
      summary: 'Check Priority Reset',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nUse this endpoint to check whether or not you can reset the priorities or not. You cannot reset priorities if the values are already in the default state. Once you edit the priorities, you get the option to reset them. Permission required: `manage-livechat-priorities`',
    })
    .output(z.object({ reset: z.boolean().exactOptional(), success: z.boolean().exactOptional() })),
  postApiV1LivechatPrioritiesReset: oc
    .route({
      method: 'POST',
      path: '/api/v1/livechat/priorities.reset',
      tags: ['Omnichannel Priorities'],
      summary: 'Reset Priorities',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nThis endpoint resets all priorities back to default.\nPermission required: `manage-livechat-priorities`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|6.0.0         | Added       |',
    })
    .output(z.object({ success: z.boolean().exactOptional() })),
  getApiV1LivechatTags: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/tags',
      tags: ['Omnichannel Tags'],
      summary: 'Get List of Tags',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nRetrieves list of <a href=\'https://docs.rocket.chat/docs/tags\' target=\'_blank\'>tags</a>. Here are some important details to note when retrieving tags:\n- By default, only tags not linked to any department are returned.\n- To retrieve all tags in the workspace, set the `viewAll` parameter to `true`.\n- If a `department` is specified, the response includes both the tags associated with that department and those not linked to any department.\n\nAt least one of the following permissions is required:\n  * `view-l-room`\n  * `manage-livechat-tags`',
    })
    .input(
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        text: z.string().exactOptional(),
        department: z.string().exactOptional(),
        viewAll: z.stringbool().exactOptional(),
        sort: z.any().exactOptional(),
      }),
    )
    .output(
      z.object({
        tags: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              name: z.string().exactOptional(),
              numDepartments: z.int().exactOptional(),
              departments: z.array(z.string()).exactOptional(),
              _updatedAt: z.string().exactOptional(),
              description: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatTagsTagId: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/tags/{tagId}',
      tags: ['Omnichannel Tags'],
      summary: 'Get a Tag',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nAt least one of the following permissions is required:\n  * `view-l-room`\n  * `manage-livechat-tags`',
    })
    .input(z.object({ tagId: z.string() }))
    .output(
      z.object({
        _id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        numDepartments: z.int().exactOptional(),
        departments: z.array(z.string()).exactOptional(),
        _updatedAt: z.string().exactOptional(),
        description: z.string().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1LivechatTagsDelete: oc
    .route({
      method: 'POST',
      path: '/api/v1/livechat/tags.delete',
      tags: ['Omnichannel Tags'],
      summary: 'Delete a tag',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nThis endpoint is used to delete an Omnichannel tag from the workspace. Permission required: `manage-livechat-tags`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|7.12.0         | Added       |',
    })
    .input(
      z.object({
        id: z
          .string()
          .meta({
            description: 'Enter the tag ID that you want to delete.',
            examples: ['682223ba30c9c71254e46012'],
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1LivechatTagsSave: oc
    .route({
      method: 'POST',
      path: '/api/v1/livechat/tags.save',
      tags: ['Omnichannel Tags'],
      summary: 'Create a Tag',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto"></div>\n\nUse this endpoint to create an Omnichannel tag. Permission required: `manage-livechat-tags`',
    })
    .input(
      z.object({
        tagData: z.object({
          name: z
            .string()
            .meta({ description: 'Enter a name for the tag.', examples: ['Support'] })
            .exactOptional(),
          description: z
            .string()
            .meta({
              description: "Enter the tag's description.",
              examples: ['Tag for support team'],
            })
            .exactOptional(),
        }),
        tagDepartments: z
          .array(z.string().meta({ examples: ['["68304887113ac52640bc1ca6"]'] }))
          .meta({ description: 'Enter the department IDs that can use this tag.' })
          .exactOptional(),
        _id: z
          .string()
          .meta({
            description: 'Use this parameter to update an existing tag.',
            examples: ['69536b596ff48667974be868'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        numDepartments: z.int().exactOptional(),
        departments: z.array(z.string()).exactOptional(),
        _id: z.string().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatUnits: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/units',
      tags: ['Omnichannel Units'],
      summary: 'Get List of Units',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nPermission required: `manage-livechat-units`',
    })
    .input(
      z.object({
        text: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
      }),
    )
    .output(
      z.object({
        units: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              name: z.string().exactOptional(),
              visibility: z.string().exactOptional(),
              type: z.string().exactOptional(),
              numMonitors: z.int().exactOptional(),
              numDepartments: z.int().exactOptional(),
              _updatedAt: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1LivechatUnits: oc
    .route({
      method: 'POST',
      path: '/api/v1/livechat/units',
      tags: ['Omnichannel Units'],
      summary: 'Create Unit',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nCreate a <a href=\'https://docs.rocket.chat/docs/units\' target=\'_blank\'>unit</a> to group departments. Permission required: `manage-livechat-units`\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|9.1.0         | Unknown top-level and `unitData` fields return `400`. Validation error messages changed. |\n|4.2.0         | Added       |',
    })
    .input(
      z.object({
        unitData: z
          .object({
            name: z
              .string()
              .meta({
                description: 'The name of the unit that you are creating.',
                examples: ['unitxx2'],
              }),
            visibility: z
              .string()
              .meta({
                description: 'The visibility of the unit. For example, `public` or `private`.',
              }),
          })
          .meta({ description: 'The object containing the unit information.' }),
        unitMonitors: z
          .array(
            z.object({
              monitorId: z
                .string()
                .meta({
                  description: 'The monitor ID that you want to add to the unit.',
                  examples: ['GT67Tv6x5p5y5xZWN'],
                }),
              username: z
                .string()
                .meta({ description: 'The user name of the monitor.', examples: ['testerio'] }),
            }),
          )
          .meta({ description: 'The object containing the unit monitors information.' }),
        unitDepartments: z
          .array(
            z.object({
              departmentId: z
                .string()
                .meta({
                  description: 'The department ID that you want to add to the unit.',
                  examples: ['CgM4vfNNtj8t4QEMd'],
                }),
            }),
          )
          .meta({ description: 'The object containing the department information.' }),
      }),
    )
    .output(
      z.object({
        name: z.string().exactOptional(),
        visibility: z.string().exactOptional(),
        type: z.string().exactOptional(),
        numMonitors: z.int().exactOptional(),
        numDepartments: z.int().exactOptional(),
        _updatedAt: z.string().exactOptional(),
        _id: z.string().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatUnitsId: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/units/{id}',
      tags: ['Omnichannel Units'],
      summary: 'Get a Unit',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGet details of a specific unit.\n\nPermission required: `manage-livechat-units`',
    })
    .input(z.object({ id: z.string() }))
    .output(
      z.object({
        _id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        visibility: z.string().exactOptional(),
        type: z.string().exactOptional(),
        numMonitors: z.int().exactOptional(),
        numDepartments: z.int().exactOptional(),
        _updatedAt: z.string().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1LivechatUnitsId: oc
    .route({
      method: 'POST',
      path: '/api/v1/livechat/units/{id}',
      tags: ['Omnichannel Units'],
      summary: 'Update Unit',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nPermission required: `manage-livechat-units`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|9.1.0         | Unknown top-level body fields return `400`. Validation error messages changed. |\n|4.2.0         | Added       |',
    })
    .input(
      z.object({
        id: z.string(),
        unitData: z
          .object({
            name: z.string().meta({ description: 'The name of the unit that you are creating.' }),
            visibility: z
              .string()
              .meta({
                description: 'The visibility of the unit. For example, `public` or `private`.',
              }),
          })
          .meta({ description: 'The object containing the unit data.' }),
        unitMonitors: z
          .array(
            z.object({
              monitorId: z
                .string()
                .meta({ description: 'The monitor ID that you want to add to the unit.' }),
              username: z.string().meta({ description: 'The user name of the monitor.' }),
            }),
          )
          .meta({ description: 'The object containing the unit monitors information.' }),
        unitDepartments: z
          .array(
            z.object({
              departmentId: z
                .string()
                .meta({ description: 'The department ID that you want to add to the unit.' }),
            }),
          )
          .meta({ description: 'The object containing the department information.' }),
      }),
    )
    .output(
      z.object({
        name: z.string().exactOptional(),
        visibility: z.string().exactOptional(),
        type: z.string().exactOptional(),
        numMonitors: z.int().exactOptional(),
        numDepartments: z.int().exactOptional(),
        _updatedAt: z.string().exactOptional(),
        _id: z.string().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  deleteApiV1LivechatUnitsId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/livechat/units/{id}',
      tags: ['Omnichannel Units'],
      summary: 'Delete a Unit',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nPermission required: `manage-livechat-units`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|4.2.0         | Added       |',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ success: z.boolean().exactOptional() })),
  getApiV1LivechatUnitsUnitIdMonitors: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/units/{unitId}/monitors',
      tags: ['Omnichannel Units'],
      summary: 'Get List of Unit Monitors',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGet the list of monitors associated with a specific unit.\n\nPermission required: `manage-livechat-units`',
    })
    .input(z.object({ unitId: z.string() }))
    .output(
      z.object({
        monitors: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              monitorId: z.string().exactOptional(),
              unitId: z.string().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              username: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatUnitsUnitIdDepartmentsAvailable: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/units/{unitId}/departments/available',
      tags: ['Omnichannel Units'],
      summary: 'Get Available Departments by Unit Id',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nPermission required: `manage-livechat-units`',
    })
    .input(
      z.object({
        unitId: z.string(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        text: z.string().exactOptional(),
        onlyMyDepartments: z.stringbool().exactOptional(),
      }),
    )
    .output(
      z.object({
        departments: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              enabled: z.boolean().exactOptional(),
              name: z.string().exactOptional(),
              description: z.string().exactOptional(),
              showOnRegistration: z.boolean().exactOptional(),
              showOnOfflineForm: z.boolean().exactOptional(),
              requestTagBeforeClosingChat: z.boolean().exactOptional(),
              email: z.string().exactOptional(),
              chatClosingTags: z.array(z.object({})).exactOptional(),
              offlineMessageChannelName: z.string().exactOptional(),
              abandonedRoomsCloseCustomMessage: z.string().exactOptional(),
              waitingQueueMessage: z.string().exactOptional(),
              departmentsAllowedToForward: z.array(z.object({})).exactOptional(),
              fallbackForwardDepartment: z.string().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              numAgents: z.int().exactOptional(),
              type: z.string().exactOptional(),
              ancestors: z.array(z.string()).exactOptional(),
              parentId: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatUnitsUnitIdDepartments: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/units/{unitId}/departments',
      tags: ['Omnichannel Units'],
      summary: 'Get Departments by Unit ID',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nPermission required: `manage-livechat-units`',
    })
    .input(
      z.object({
        unitId: z.string(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        departments: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              enabled: z.boolean().exactOptional(),
              name: z.string().exactOptional(),
              description: z.string().exactOptional(),
              showOnRegistration: z.boolean().exactOptional(),
              showOnOfflineForm: z.boolean().exactOptional(),
              requestTagBeforeClosingChat: z.boolean().exactOptional(),
              email: z.string().exactOptional(),
              chatClosingTags: z.array(z.string()).exactOptional(),
              offlineMessageChannelName: z.string().exactOptional(),
              maxNumberSimultaneousChat: z.string().exactOptional(),
              visitorInactivityTimeoutInSeconds: z.string().exactOptional(),
              abandonedRoomsCloseCustomMessage: z.string().exactOptional(),
              waitingQueueMessage: z.string().exactOptional(),
              departmentsAllowedToForward: z.string().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              numAgents: z.int().exactOptional(),
              ancestors: z.array(z.string()).exactOptional(),
              parentId: z.string().exactOptional(),
              fallbackForwardDepartment: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatAnalyticsDashboardsConversationsByStatus: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/analytics/dashboards/conversations-by-status',
      tags: ['Reports'],
      summary: 'Get Conversations by Status',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nView the metrics of omnichannel conversations in your workspace during a selected time range based on their status: **Open**, **Queued**, **On Hold**, or **Closed**.\n\nPermission required: `view-livechat-reports`\n\n### Changelog\n| Version      | Description |\n| -----------  | ------------|\n|6.4.0         | Added       |',
    })
    .input(z.object({ start: z.string(), end: z.string() }))
    .output(
      z.object({
        total: z.int().exactOptional(),
        data: z
          .array(z.object({ label: z.string().exactOptional(), value: z.int().exactOptional() }))
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatAnalyticsDashboardsConversationsByDepartment: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/analytics/dashboards/conversations-by-department',
      tags: ['Reports'],
      summary: 'Get Conversations by Departments',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\n\nView the metrics of omnichannel conversations in your workspace during a selected time range based on their departments.\n\nPermission required: `view-livechat-reports`\n\n### Changelog\n| Version      | Description |\n| -----------  | ------------|\n|6.4.0         | Added       |',
    })
    .input(z.object({ start: z.string(), end: z.string(), sort: z.any().exactOptional() }))
    .output(
      z.object({
        total: z.int().exactOptional(),
        data: z
          .array(z.object({ label: z.string().exactOptional(), value: z.int().exactOptional() }))
          .exactOptional(),
        unspecified: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatAnalyticsDashboardsConversationsByTags: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/analytics/dashboards/conversations-by-tags',
      tags: ['Reports'],
      summary: 'Get Conversations by Tags',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nView the metrics of omnichannel conversations in your workspace during a selected time range based on their tags.\n\nPermission required: `view-livechat-reports`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|6.4.0         | Added       |',
    })
    .input(z.object({ start: z.string(), end: z.string() }))
    .output(
      z.object({
        total: z.int().exactOptional(),
        data: z
          .array(z.object({ label: z.string().exactOptional(), value: z.int().exactOptional() }))
          .exactOptional(),
        unspecified: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatAnalyticsDashboardsConversationsByAgent: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/analytics/dashboards/conversations-by-agent',
      tags: ['Reports'],
      summary: 'Get Conversation by Agents',
      description:
        '\n<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nView the metrics of omnichannel conversations in your workspace during a selected time range based on the agents in your workspace.\n\nPermission required: `view-livechat-reports`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|6.4.0         | Added       |',
    })
    .input(z.object({ start: z.string(), end: z.string() }))
    .output(
      z.object({
        total: z.int().exactOptional(),
        data: z
          .array(z.object({ label: z.string().exactOptional(), value: z.int().exactOptional() }))
          .exactOptional(),
        unspecified: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatAnalyticsDashboardsConversationsBySource: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/analytics/dashboards/conversations-by-source',
      tags: ['Reports'],
      summary: 'Get Conversations By Source',
      description:
        '\n<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nUse this endpoint to view the list of sources of Omnichannel conversation during the specified time range. Permission required: `view-livechat-reports`\'',
    })
    .input(
      z.object({
        start: z.string().meta({ examples: ['2025-06-01'] }),
        end: z.string().meta({ examples: ['2025-12-01'] }),
      }),
    )
    .output(
      z.object({
        total: z.int().exactOptional(),
        data: z
          .array(z.object({ label: z.string().exactOptional(), value: z.int().exactOptional() }))
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatSla: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/sla',
      tags: ['SLA Policies'],
      summary: 'Get List of SLA Policies',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|6.0.0         | Added       |',
    })
    .input(
      z.object({
        text: z.string().exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        sla: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              name: z.string().exactOptional(),
              description: z.string().exactOptional(),
              dueTimeInMinutes: z.int().exactOptional(),
              _updatedAt: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1LivechatSla: oc
    .route({
      method: 'POST',
      path: '/api/v1/livechat/sla',
      tags: ['SLA Policies'],
      summary: 'Create SLA Policy',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nPermission required: `manage-livechat-sla`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|6.0.0         | Added       |',
    })
    .input(
      z.object({
        name: z.string().meta({ description: 'The name of the SLA policy.' }),
        description: z.string().meta({ description: 'The SLA description.' }),
        dueTimeInMinutes: z.int().meta({ description: 'The SLA due time.' }),
      }),
    )
    .output(
      z.object({
        sla: z
          .object({
            name: z.string().exactOptional(),
            description: z.string().exactOptional(),
            dueTimeInMinutes: z.int().exactOptional(),
            _id: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatSlaSlaId: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/sla/{slaId}',
      tags: ['SLA Policies'],
      summary: 'Get an SLA',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGet details of a specific SLA policy.\n\nAt least one of the following permissions is required:\n  * `manage-livechat-sla`\n  * `view-l-room`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|6.0.0         | Added       |',
    })
    .input(z.object({ slaId: z.string() }))
    .output(
      z.object({
        _id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        dueTimeInMinutes: z.int().exactOptional(),
        _updatedAt: z.string().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  putApiV1LivechatSlaSlaId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/livechat/sla/{slaId}',
      tags: ['SLA Policies'],
      summary: 'Update an SLA',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\n\nUpdate an existing SLA policy.\n\nPermission required: `manage-livechat-sla`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|6.0.0         | Added       |',
    })
    .input(z.object({ slaId: z.string() }))
    .output(
      z.object({
        sla: z
          .object({
            name: z.string().exactOptional(),
            description: z.string().exactOptional(),
            dueTimeInMinutes: z.int().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            _id: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  deleteApiV1LivechatSlaSlaId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/livechat/sla/{slaId}',
      tags: ['SLA Policies'],
      summary: 'Delete an SLA',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nPermission required: `manage-livechat-sla`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|6.0.0         | Added       |',
    })
    .input(z.object({ slaId: z.string() }))
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1LivechatVisitor: oc
    .route({
      method: 'POST',
      path: '/api/v1/livechat/visitor',
      tags: ['Omnichannel Visitors'],
      summary: 'Register Livechat Visitor',
      description:
        "Register a visitor's information before creating a new Omnichannel room. You can set basic information such as name, phone, custom fields, and the initial department.\n\nThe response may include `externalIds` when the visitor has been linked to an external system by an omnichannel app. This field cannot be set through this endpoint's request body.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Unknown top-level body fields return `400`. Validation error messages changed. |\n| 8.4.0   | Added `externalIds` field to the visitor response. |",
    })
    .input(
      z.object({
        visitor: z
          .object({
            name: z.string().meta({ description: "The visitor's name." }).exactOptional(),
            email: z.string().meta({ description: "The visitor's email." }).exactOptional(),
            department: z
              .string()
              .meta({ description: 'The department that the visitor wants to register to.' })
              .exactOptional(),
            token: z
              .string()
              .meta({ description: 'Enter a random unique string as the visitor token.' }),
            phone: z.string().meta({ description: "The visitor's phone number." }).exactOptional(),
            username: z.string().meta({ description: "The agent's username." }).exactOptional(),
            customFields: z
              .array(
                z.object({
                  key: z
                    .string()
                    .meta({ examples: ['address'] })
                    .exactOptional(),
                  value: z
                    .string()
                    .meta({ examples: ['Rocket.Chat street'] })
                    .exactOptional(),
                  overwrite: z.boolean().exactOptional(),
                }),
              )
              .meta({
                description:
                  'Enter the custom field key, value, and whether you want to overwrite this information.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Enter the body parameters in the `visitor` object.' }),
      }),
    )
    .output(
      z.object({
        visitor: z
          .object({
            _id: z.string().exactOptional(),
            username: z.string().exactOptional(),
            status: z.string().exactOptional(),
            ts: z.string().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            name: z.string().exactOptional(),
            phone: z.array(z.object({ phoneNumber: z.string().exactOptional() })).exactOptional(),
            token: z.string().exactOptional(),
            visitorEmails: z
              .array(z.object({ address: z.string().exactOptional() }))
              .exactOptional(),
            department: z.string().exactOptional(),
            externalIds: z
              .array(
                z.object({
                  appId: z
                    .string()
                    .meta({
                      description: 'ID of the omnichannel app that registered this identifier.',
                    })
                    .exactOptional(),
                  entityId: z
                    .string()
                    .meta({ description: 'External identifier value (e.g. Meta BSUID).' })
                    .exactOptional(),
                  metadata: z
                    .any()
                    .meta({
                      description: 'Optional app-specific metadata (e.g. WhatsApp username).',
                    })
                    .exactOptional(),
                }),
              )
              .meta({
                description:
                  "Channel-specific external identifiers (e.g. WhatsApp BSUID). Set by omnichannel apps via apps-engine, not through this REST endpoint's request body.",
              })
              .exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatVisitorToken: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/visitor/{token}',
      tags: ['Omnichannel Visitors'],
      summary: 'Get Visitor Information',
      description:
        'Get the details of a specific visitor.\n\nThe response may include `externalIds` when the visitor has been linked to an external system by an omnichannel app.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.4.0   | Added `externalIds` field to the visitor response. |',
    })
    .input(z.object({ token: z.string() }))
    .output(
      z.object({
        visitor: z
          .object({
            _id: z.string().exactOptional(),
            username: z.string().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            token: z.string().exactOptional(),
            phone: z.array(z.object({ phoneNumber: z.string().exactOptional() })).exactOptional(),
            visitorEmails: z
              .array(z.object({ address: z.string().exactOptional() }))
              .exactOptional(),
            name: z.string().exactOptional(),
            livechatData: z.object({ address: z.string().exactOptional() }).exactOptional(),
            externalIds: z
              .array(
                z.object({
                  appId: z
                    .string()
                    .meta({
                      description: 'ID of the omnichannel app that registered this identifier.',
                    })
                    .exactOptional(),
                  entityId: z
                    .string()
                    .meta({ description: 'External identifier value (e.g. Meta BSUID).' })
                    .exactOptional(),
                  metadata: z
                    .any()
                    .meta({
                      description: 'Optional app-specific metadata (e.g. WhatsApp username).',
                    })
                    .exactOptional(),
                }),
              )
              .meta({
                description:
                  "Channel-specific external identifiers (e.g. WhatsApp BSUID). Set by omnichannel apps via apps-engine, not through this REST endpoint's request body.",
              })
              .exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  deleteApiV1LivechatVisitorToken: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/livechat/visitor/{token}',
      tags: ['Omnichannel Visitors'],
      summary: 'Delete Visitor',
    })
    .input(z.object({ token: z.string() }))
    .output(
      z.object({
        visitor: z
          .object({ _id: z.string().exactOptional(), ts: z.string().exactOptional() })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatVisitorsInfo: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/visitors.info',
      tags: ['Omnichannel Visitors'],
      summary: 'Get Visitor Information by ID',
      description:
        "Retrieve information for a Livechat visitor by ID.\n\nPermission required: `view-l-room`\n\nThe response does not include the visitor `token`. To obtain a token, register or update the visitor using <a href='https://developer.rocket.chat/apidocs/register-a-new-livechat-visitor' target='_blank'>Register a New Livechat Visitor</a>, which returns the token in the response.\n\nThe response may include `externalIds` when the visitor has been linked to an external system by an omnichannel app (e.g. WhatsApp BSUID). This field cannot be set through REST registration endpoints.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.5.0   | The `token` field is no longer returned in the response. Retrieve the token from the visitor registration endpoint instead. |\n| 8.4.0   | Added `externalIds` field to the visitor response. |",
    })
    .input(z.object({ visitorId: z.string() }))
    .output(
      z.object({
        visitor: z
          .object({
            _id: z.string().exactOptional(),
            username: z.string().exactOptional(),
            status: z.string().exactOptional(),
            ts: z.string().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            name: z.string().exactOptional(),
            phone: z.array(z.object({ phoneNumber: z.string().exactOptional() })).exactOptional(),
            visitorEmails: z
              .array(z.object({ address: z.string().exactOptional() }))
              .exactOptional(),
            department: z.string().exactOptional(),
            externalIds: z
              .array(
                z.object({
                  appId: z
                    .string()
                    .meta({
                      description: 'ID of the omnichannel app that registered this identifier.',
                    })
                    .exactOptional(),
                  entityId: z
                    .string()
                    .meta({ description: 'External identifier value (e.g. Meta BSUID).' })
                    .exactOptional(),
                  metadata: z
                    .any()
                    .meta({
                      description: 'Optional app-specific metadata (e.g. WhatsApp username).',
                    })
                    .exactOptional(),
                }),
              )
              .meta({
                description:
                  "Channel-specific external identifiers (e.g. WhatsApp BSUID). Set by omnichannel apps via apps-engine, not through this REST endpoint's request body.",
              })
              .exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatVisitorTokenRoom: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/visitor/{token}/room',
      tags: ['Omnichannel Visitors'],
      summary: 'Get Open Conversation of a Visitor',
      description: 'Retrieve open conversations associated with a particular visitor.',
    })
    .input(z.object({ token: z.string() }))
    .output(
      z.object({
        rooms: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              t: z.string().exactOptional(),
              cl: z.boolean().exactOptional(),
              servedBy: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  ts: z.string().exactOptional(),
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatVisitorsSearch: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/visitors.search',
      tags: ['Omnichannel Visitors'],
      summary: 'Search Visitors by Term',
      description: 'Search Livechat visitors using a specific term.',
    })
    .input(
      z.object({
        term: z.string(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
      }),
    )
    .output(
      z.object({
        visitors: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              username: z.string().exactOptional(),
              name: z.string().exactOptional(),
              visitorEmails: z
                .array(z.object({ address: z.string().exactOptional() }))
                .exactOptional(),
              lastChat: z
                .object({ _id: z.string().exactOptional(), ts: z.string().exactOptional() })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatVisitorsPagesVisitedRoomId: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/visitors.pagesVisited/{roomId}',
      tags: ['Omnichannel Visitors'],
      summary: 'Get Pages Visited by Livechat Visitor',
    })
    .input(z.object({ roomId: z.string() }))
    .output(
      z.object({
        pages: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              t: z.string().exactOptional(),
              ts: z.string().exactOptional(),
              msg: z.string().exactOptional(),
              u: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                })
                .exactOptional(),
              groupable: z.boolean().exactOptional(),
              navigation: z
                .object({
                  page: z
                    .object({
                      change: z.string().exactOptional(),
                      title: z.string().exactOptional(),
                      location: z.object({ href: z.string().exactOptional() }).exactOptional(),
                    })
                    .exactOptional(),
                  token: z.string().exactOptional(),
                })
                .exactOptional(),
              expireAt: z.int().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              rid: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatVisitorsChatHistoryRoomRoomIdVisitorVisitorId: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/visitors.chatHistory/room/{roomId}/visitor/{visitorId}',
      tags: ['Omnichannel Visitors'],
      summary: 'Get Livechat Visitor Chat History',
      description:
        'Get the chat history of a Livechat visitor. The response does not include the visitor `token` in the `v` and `lastMessage` objects.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Removed the visitor `token` from `v` and `lastMessage`. |',
    })
    .input(
      z.object({
        roomId: z.string(),
        visitorId: z.string(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
      }),
    )
    .output(
      z.object({
        history: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              msgs: z.int().exactOptional(),
              usersCount: z.int().exactOptional(),
              lm: z.string().exactOptional(),
              fname: z.string().exactOptional(),
              t: z.string().exactOptional(),
              ts: z.string().exactOptional(),
              departmentId: z.string().exactOptional(),
              v: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  status: z.string().exactOptional(),
                  lastMessageTs: z.string().exactOptional(),
                })
                .exactOptional(),
              cl: z.boolean().exactOptional(),
              open: z.boolean().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              departmentAncestors: z.array(z.string()).exactOptional(),
              lastMessage: z
                .object({
                  _id: z.string().exactOptional(),
                  rid: z.string().exactOptional(),
                  msg: z.string().exactOptional(),
                  alias: z.string().exactOptional(),
                  ts: z.string().exactOptional(),
                  u: z
                    .object({
                      _id: z.string().exactOptional(),
                      username: z.string().exactOptional(),
                      name: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  unread: z.boolean().exactOptional(),
                  _updatedAt: z.string().exactOptional(),
                  urls: z.array(z.object({})).exactOptional(),
                  mentions: z.array(z.object({})).exactOptional(),
                  channels: z.array(z.object({})).exactOptional(),
                  md: z
                    .array(
                      z.object({
                        type: z.string().exactOptional(),
                        value: z
                          .array(
                            z.object({
                              type: z.string().exactOptional(),
                              value: z.string().exactOptional(),
                            }),
                          )
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  newRoom: z.boolean().exactOptional(),
                  showConnecting: z.boolean().exactOptional(),
                })
                .exactOptional(),
              metrics: z
                .object({
                  reaction: z
                    .object({
                      fd: z.string().exactOptional(),
                      ft: z.number().exactOptional(),
                      tt: z.number().exactOptional(),
                    })
                    .exactOptional(),
                  response: z
                    .object({
                      avg: z.number().exactOptional(),
                      fd: z.string().exactOptional(),
                      ft: z.number().exactOptional(),
                      total: z.int().exactOptional(),
                      tt: z.number().exactOptional(),
                    })
                    .exactOptional(),
                  v: z.object({ lq: z.string().exactOptional() }).exactOptional(),
                })
                .exactOptional(),
              waitingResponse: z.boolean().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatVisitorsSearchChatsRoomRoomIdVisitorVisitorId: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/visitors.searchChats/room/{roomId}/visitor/{visitorId}',
      tags: ['Omnichannel Visitors'],
      summary: 'Search Visitor Chat',
      description:
        'Get the Livechat chats for a visitor. Set `closedChatsOnly` to `true` to return closed chats, and `servedChatsOnly` to `true` to return chats joined by an agent.\n\nThe response omits the visitor `token` from `v` and from `closingMessage`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Removed the visitor `token` from `v` and `closingMessage`. |',
    })
    .input(
      z.object({
        roomId: z.string(),
        visitorId: z.string(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
        searchText: z.string().exactOptional(),
        closedChatsOnly: z.string().exactOptional(),
        servedChatsOnly: z.string().exactOptional(),
        source: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        history: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              msgs: z.int().exactOptional(),
              fname: z.string().exactOptional(),
              ts: z.string().exactOptional(),
              v: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  status: z.string().exactOptional(),
                  lastMessageTs: z.string().exactOptional(),
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatVisitorsAutocomplete: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/visitors.autocomplete',
      tags: ['Omnichannel Visitors'],
      summary: 'Autocomplete Visitors',
      description:
        'Search for visitors by name.\n\nPermission required: `view-l-room`\n\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Removed the `conditions` field from the `selector` parameter.       |\n| 8.8.0   | Deprecated the `conditions` field in the `selector` parameter. |',
    })
    .input(z.object({ selector: z.string() }))
    .output(
      z.object({
        items: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              username: z.string().exactOptional(),
              name: z.string().exactOptional(),
              custom_name: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1LivechatVisitorStatus: oc
    .route({
      method: 'POST',
      path: '/api/v1/livechat/visitor.status',
      tags: ['Omnichannel Visitors'],
      summary: "Set Visitor's Status",
      description:
        "Update an Omnichannel visitor's status in their conversations. The new status appears on all of the visitor's conversations, including conversations waiting in the queue. The status saved on the visitor's record doesn't change.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Unknown top-level body fields return `400`. Validation error messages changed. |\n| 0.74.0  | Added       |",
    })
    .input(
      z.object({
        token: z
          .string()
          .meta({ description: 'The visitor token.', examples: ['54fc5544030bcecda0533'] }),
        status: z
          .string()
          .meta({
            description: "The visitor's new status. Use `online`, `away`, `busy`, or `offline`.",
            examples: ['busy'],
          }),
      }),
    )
    .output(
      z.object({
        token: z.string().exactOptional(),
        status: z.string().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1CannedResponses: oc
    .route({
      method: 'GET',
      path: '/api/v1/canned-responses',
      tags: ['Canned Responses'],
      summary: 'List All Canned Responses',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGet a list of all canned responses in the workspace.\n\nPermissions required:\n- `view-canned-responses`\n- `view-all-canned-responses`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | Removed the `fields` parameter.       |\n|1.0.0            | Added       |',
    })
    .input(
      z.object({
        shortcut: z.string().exactOptional(),
        text: z.string().exactOptional(),
        scope: z.string().exactOptional(),
        tags: z.string().exactOptional(),
        departmentId: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
        createdBy: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        cannedResponses: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              shortcut: z.string().exactOptional(),
              text: z.string().exactOptional(),
              scope: z.string().exactOptional(),
              createdBy: z
                .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
                .exactOptional(),
              _createdAt: z.string().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              tags: z.array(z.string()).exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1CannedResponses: oc
    .route({
      method: 'POST',
      path: '/api/v1/canned-responses',
      tags: ['Canned Responses'],
      summary: 'Create or Update a Canned Response',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nTo create and update <a href=\'https://docs.rocket.chat/docs/canned-responses\' target=\'_blank\'>canned responses</a>, the following permissions are required:\n* `save-canned-responses`\n* `save-all-canned-responses`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|1.0.0         | Added       |',
    })
    .input(
      z.object({
        shortcut: z.string().meta({ description: 'The shortcut to trigger the message snippet.' }),
        text: z.string().meta({ description: 'The message snippet.' }),
        scope: z
          .string()
          .meta({
            description:
              'The scope of the canned response. It can either be global, user or department.',
          }),
        tags: z
          .array(z.string())
          .meta({ description: 'The tags for your canned response.' })
          .exactOptional(),
        departmentId: z
          .string()
          .meta({
            description:
              'The departmentId where the canned response belongs to. It is required if the scope is department.',
          })
          .exactOptional(),
        _id: z.string().meta({ description: "The canned response's ID." }).exactOptional(),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  getApiV1CannedResponsesGet: oc
    .route({
      method: 'GET',
      path: '/api/v1/canned-responses.get',
      tags: ['Canned Responses'],
      summary: 'Get User Canned Responses',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGet a list of all canned responses in the workspace that belong to the current user scope.\n\nPermission required: `view-canned-responses`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|1.0.0         | Added       |',
    })
    .output(
      z.object({
        responses: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              shortcut: z.string().exactOptional(),
              text: z.string().exactOptional(),
              scope: z.string().exactOptional(),
              departmentId: z.string().exactOptional(),
              createdBy: z
                .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
                .exactOptional(),
              _createdAt: z.string().exactOptional(),
              _updatedAt: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1CannedResponsesId: oc
    .route({
      method: 'GET',
      path: '/api/v1/canned-responses/{_id}',
      tags: ['Canned Responses'],
      summary: 'Get a Canned Response',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGet a specific canned response.\n\nPermission required: `view-canned-responses`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|1.0.0            | Added       |',
    })
    .input(z.object({ _id: z.string() }))
    .output(
      z.object({
        cannedResponse: z
          .object({
            _id: z.string().exactOptional(),
            shortcut: z.string().exactOptional(),
            text: z.string().exactOptional(),
            scope: z.string().exactOptional(),
            userId: z.string().exactOptional(),
            createdBy: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            _createdAt: z.string().exactOptional(),
            _updatedAt: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  deleteApiV1CannedResponsesId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/canned-responses/{_id}',
      tags: ['Canned Responses'],
      summary: 'Delete a Canned Response',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nUse this endpoint to delete a canned response. Permission required: `remove-canned-responses`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|7.12.0            | Added       |',
    })
    .input(z.object({ _id: z.string() }))
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1LivechatMessage: oc
    .route({
      method: 'POST',
      path: '/api/v1/livechat/message',
      tags: ['Livechat Messages'],
      summary: 'Send New Livechat Message',
      description: 'Send a new message in a Livechat room.',
    })
    .input(
      z.object({
        token: z
          .string()
          .meta({ description: 'The visitor token.', examples: ['iNKE8a6k6cjbqWhWd'] }),
        rid: z.string().meta({ description: 'The room ID.', examples: ['zRAeTszXor8CCPceB'] }),
        msg: z
          .string()
          .meta({ description: 'The message to send to the visitor.', examples: ['Hello World!'] }),
        _id: z
          .string()
          .meta({
            description:
              'If you do not enter any value, a message ID is automatically generated. If you want to override the message ID in the database with your own, enter a random unique string.',
            examples: ['abcdje928390'],
          })
          .exactOptional(),
        agent: z
          .object({ agentId: z.string().exactOptional(), username: z.string().exactOptional() })
          .meta({
            description:
              'Enter the ID and the username of the agent to whom you want to send the message.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        message: z
          .object({
            _id: z.string().exactOptional(),
            rid: z.string().exactOptional(),
            msg: z.string().exactOptional(),
            token: z.string().exactOptional(),
            alias: z.string().exactOptional(),
            ts: z.string().exactOptional(),
            u: z
              .object({
                _id: z.string().exactOptional(),
                username: z.string().exactOptional(),
                name: z.string().exactOptional(),
              })
              .exactOptional(),
            _updatedAt: z.string().exactOptional(),
            urls: z.array(z.object({})).exactOptional(),
            mentions: z.array(z.object({})).exactOptional(),
            channels: z.array(z.object({})).exactOptional(),
            md: z
              .array(
                z.object({
                  type: z.string().exactOptional(),
                  value: z
                    .array(
                      z.object({
                        type: z.string().exactOptional(),
                        value: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1LivechatMessages: oc
    .route({
      method: 'POST',
      path: '/api/v1/livechat/messages',
      tags: ['Livechat Messages'],
      summary: 'Send Array of Messages',
      description: 'Send an array of messsages in a Livechat room.',
    })
    .input(
      z.object({
        visitor: z
          .object({ token: z.string().exactOptional() })
          .meta({ description: 'The vistor token.' }),
        messages: z
          .array(z.object({ msg: z.string().exactOptional() }))
          .meta({ description: 'The array of messages.' }),
      }),
    )
    .output(
      z.object({
        messages: z
          .array(
            z.object({
              username: z.string().exactOptional(),
              msg: z.string().exactOptional(),
              ts: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatMessageId: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/message/{_id}',
      tags: ['Livechat Messages'],
      summary: 'Get a Livechat Message',
      description: 'Retrieve specific livechat message information.',
    })
    .input(z.object({ _id: z.string(), token: z.string(), rid: z.string() }))
    .output(
      z.object({
        message: z
          .object({
            _id: z.string().exactOptional(),
            rid: z.string().exactOptional(),
            msg: z.string().exactOptional(),
            token: z.string().exactOptional(),
            alias: z.string().exactOptional(),
            ts: z.string().exactOptional(),
            u: z
              .object({
                _id: z.string().exactOptional(),
                username: z.string().exactOptional(),
                name: z.string().exactOptional(),
              })
              .exactOptional(),
            unread: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            urls: z.array(z.object({})).exactOptional(),
            mentions: z.array(z.object({})).exactOptional(),
            channels: z.array(z.object({})).exactOptional(),
            md: z
              .array(
                z.object({
                  type: z.string().exactOptional(),
                  value: z
                    .array(
                      z.object({
                        type: z.string().exactOptional(),
                        value: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  putApiV1LivechatMessageId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/livechat/message/{_id}',
      tags: ['Livechat Messages'],
      summary: 'Update Livechat Message',
      description: 'Update a specific livechat message.',
    })
    .input(
      z.object({
        _id: z.string(),
        token: z
          .string()
          .meta({ description: 'The visitor token.', examples: ['iNKE8a6k6cjbqWhWd'] })
          .exactOptional(),
        rid: z
          .string()
          .meta({ description: 'The room ID.', examples: ['zRAeTszXor8CCPceB'] })
          .exactOptional(),
        msg: z
          .string()
          .meta({
            description: 'The updated message that you want to send.',
            examples: ['editing a livechat message...'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        message: z
          .object({
            _id: z.string().exactOptional(),
            msg: z.string().exactOptional(),
            u: z
              .object({
                _id: z.string().exactOptional(),
                username: z.string().exactOptional(),
                name: z.string().exactOptional(),
              })
              .exactOptional(),
            ls: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  deleteApiV1LivechatMessageId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/livechat/message/{_id}',
      tags: ['Livechat Messages'],
      summary: 'Delete Livechat Message',
      description:
        'Remove a specific livechat message. You can only delete your messages if the **Allow Message Deleting** setting is enabled in the Rocket.Chat workspace.\n',
    })
    .input(
      z.object({
        _id: z.string(),
        token: z.string().meta({ description: 'The visitor token.' }),
        rid: z.string().meta({ description: 'The room ID.' }),
      }),
    )
    .output(
      z.object({
        message: z
          .object({ _id: z.string().exactOptional(), ls: z.string().exactOptional() })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1LivechatMessagesHistoryRid: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/messages.history/{rid}',
      tags: ['Livechat Messages'],
      summary: 'Get Livechat Message History',
      description: 'Get the entire message history of a conversation.',
    })
    .input(
      z.object({
        rid: z.string(),
        token: z.string(),
        ls: z.any().exactOptional(),
        end: z.any().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        messages: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              rid: z.string().exactOptional(),
              msg: z.string().exactOptional(),
              token: z.string().exactOptional(),
              alias: z.string().exactOptional(),
              ls: z.string().exactOptional(),
              u: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                })
                .exactOptional(),
              mentions: z.array(z.object({})).exactOptional(),
              channels: z.array(z.object({})).exactOptional(),
              _updatedAt: z.string().exactOptional(),
              editedAt: z.string().exactOptional(),
              editedBy: z
                .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
                .exactOptional(),
              urls: z.array(z.object({})).exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1LivechatOfflineMessage: oc
    .route({
      method: 'POST',
      path: '/api/v1/livechat/offline.message',
      tags: ['Livechat Messages'],
      summary: 'Send Offline Livechat Message',
      description:
        'Send the offline message when no agent is available to attend the omnichannel conversation.',
    })
    .input(
      z.object({
        name: z.string().meta({ description: 'Message name.' }),
        email: z.string().meta({ description: 'The visitor email.' }),
        message: z.string().meta({ description: 'Message text.' }),
        department: z.string().meta({ description: 'The department name.' }),
        host: z.string().meta({ description: 'The username of the agent.' }),
      }),
    )
    .output(
      z.object({ message: z.string().exactOptional(), success: z.boolean().exactOptional() }),
    ),
  getApiV1LivechatRidMessages: oc
    .route({
      method: 'GET',
      path: '/api/v1/livechat/{rid}/messages',
      tags: ['Livechat Messages'],
      summary: 'Get Livechat Messages',
      description:
        'View the messages of a specific Livechat room.\n\nPermission required: `view-l-room`',
    })
    .input(
      z.object({
        rid: z.string(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
        searchTerm: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        messages: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              rid: z.string().exactOptional(),
              ts: z.string().exactOptional(),
              msg: z.string().exactOptional(),
              groupable: z.boolean().exactOptional(),
              file: z
                .object({
                  _id: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                  type: z.string().exactOptional(),
                  size: z.int().exactOptional(),
                  format: z.string().exactOptional(),
                })
                .exactOptional(),
              files: z
                .array(
                  z.object({
                    _id: z.string().exactOptional(),
                    name: z.string().exactOptional(),
                    type: z.string().exactOptional(),
                    size: z.int().exactOptional(),
                    format: z.string().exactOptional(),
                  }),
                )
                .exactOptional(),
              attachments: z
                .array(
                  z.object({
                    title: z.string().exactOptional(),
                    title_link: z.string().exactOptional(),
                    title_link_download: z.boolean().exactOptional(),
                    image_dimensions: z
                      .object({ width: z.int().exactOptional(), height: z.int().exactOptional() })
                      .exactOptional(),
                    image_preview: z.string().exactOptional(),
                    image_url: z.string().exactOptional(),
                    image_type: z.string().exactOptional(),
                    image_size: z.int().exactOptional(),
                    type: z.string().exactOptional(),
                    description: z.string().exactOptional(),
                  }),
                )
                .exactOptional(),
              u: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                })
                .exactOptional(),
              _updatedAt: z.string().exactOptional(),
              urls: z.array(z.object({})).exactOptional(),
              mentions: z.array(z.object({})).exactOptional(),
              channels: z.array(z.object({})).exactOptional(),
              md: z
                .array(
                  z.object({
                    type: z.string().exactOptional(),
                    value: z
                      .array(
                        z.object({
                          type: z.string().exactOptional(),
                          value: z.string().exactOptional(),
                        }),
                      )
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
              token: z.string().exactOptional(),
              alias: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1OmnichannelIntegrations: oc
    .route({
      method: 'POST',
      path: '/api/v1/omnichannel/integrations',
      tags: ['Omnichannel Webhooks'],
      summary: 'Set up Omnichannel webhook',
      description:
        'Set up a [webhook](https://docs.rocket.chat/docs/webhooks) to easily integrate Omnichannel with your CRM. Permission required: `view-livechat-manager`.',
    })
    .input(
      z.object({
        LivechatWebhookUrl: z
          .string()
          .meta({ description: 'The destination webhook URL where the data will be sent.' })
          .exactOptional(),
        LivechatSecretToken: z
          .string()
          .meta({ description: 'A secret token that can be used to verify the webhook.' })
          .exactOptional(),
        LivechatHttpTimeout: z
          .int()
          .meta({ description: 'The request timeout value' })
          .exactOptional(),
        LivechatWebhookOnStart: z
          .boolean()
          .meta({
            description:
              'When set to true, data is sent to the configured webhook URL each time a new chat starts.',
          })
          .exactOptional(),
        LivechatWebhookOnClose: z
          .boolean()
          .meta({
            description:
              'When set to true, data is sent to the configured webhook URL each time a chat is closed.',
          })
          .exactOptional(),
        LivechatWebhookOnChatTaken: z
          .boolean()
          .meta({
            description:
              'When set to true, data is sent to the configured webhook URL each time a chat is taken.',
          })
          .exactOptional(),
        LivechatWebhookOnChatQueued: z
          .boolean()
          .meta({
            description:
              'When set to true, data is sent to the configured webhook URL each time a chat is queued.',
          })
          .exactOptional(),
        LivechatWebhookOnForward: z
          .boolean()
          .meta({
            description:
              'When set to true, data is sent to the configured webhook URL each time a chat is forwarded.',
          })
          .exactOptional(),
        LivechatWebhookOnOfflineMsg: z
          .boolean()
          .meta({
            description:
              'When set to true, data is sent to the configured webhook URL each time offline messages are sent.',
          })
          .exactOptional(),
        LivechatWebhookOnVisitorMessage: z
          .boolean()
          .meta({
            description:
              'When set to true, data is sent to the configured webhook URL each time a visitor sends a message.',
          })
          .exactOptional(),
        LivechatWebhookOnAgentMessage: z
          .boolean()
          .meta({
            description:
              'When set to true, data is sent to the configured webhook URL each time an agent sends a message.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1LivechatWebhookTest: oc
    .route({
      method: 'POST',
      path: '/api/v1/livechat/webhook.test',
      tags: ['Omnichannel Webhooks'],
      summary: 'Test the Webhook Integration',
      description:
        'This endpoint sends sample data to test whether the [configured webhook URL](https://docs.rocket.chat/docs/webhooks) is functioning correctly. Permission required: `view-livechat-webhooks`.\n\nThe data you can expect on your webhook for this test follows this format:\n```\n{\n  "type": "LivechatSession",\n  "_id": "fasd6f5a4sd6f8a4sdf",\n  "label": "title",\n  "topic": "asiodojf",\n  "createdAt": "2024-09-18T12:22:02.975Z",\n  "lastMessageAt": "2024-09-18T12:22:02.975Z",\n  "tags": [\n    "tag1",\n    "tag2",\n    "tag3"\n  ],\n  "customFields": {\n    "productId": "123456"\n  },\n  "visitor": {\n    "_id": "",\n    "name": "visitor name",\n    "username": "visitor-username",\n    "department": "department",\n    "email": "email@address.com",\n    "phone": "192873192873",\n    "ip": "123.456.7.89",\n    "browser": "Chrome",\n    "os": "Linux",\n    "customFields": {\n      "customerId": "123456"\n    }\n  },\n  "agent": {\n    "_id": "asdf89as6df8",\n    "username": "agent.username",\n    "name": "Agent Name",\n    "email": "agent@email.com"\n  },\n  "messages": [\n    {\n      "username": "visitor-username",\n      "msg": "message content",\n      "ts": "2024-09-18T12:22:02.975Z"\n    },\n    {\n      "username": "agent.username",\n      "agentId": "asdf89as6df8",\n      "msg": "message content from agent",\n      "ts": "2024-09-18T12:22:02.975Z"\n    }\n  ]\n}\n```',
    })
    .output(z.object({ success: z.boolean().exactOptional() })),
}
