import { os } from '@orpc/server'
import * as z from 'zod'

export const postPhoneAutoReceptionists = os
  .route({
    method: 'POST',
    path: '/phone/auto_receptionists',
    tags: ['Phone Auto Receptionists'],
    summary: 'Add an auto receptionist',
    description:
      'Auto receptionists answer calls with a personalized recording and routes calls to a phone user, call queue, common area phone, voicemail or an IVR system. Use this API to add an [auto receptionist](https://support.zoom.us/hc/en-us/articles/360021121312-Managing-Auto-Receptionists-and-Interactive-Voice-Response-IVR-) to a Zoom Phone.<br>\n\n**Prerequisites:**<br>\n* Pro or higher account with Zoom Phone license.<br>\n**Scopes:** `phone:write:admin` <br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n',
    successStatus: 201,
    successDescription:
      '**HTTP Status Code:** `201` **Created**\n\nAuto receptionist added successfully.',
  })
  .input(
    z.object({
      name: z
        .string()
        .meta({ description: 'Provide a name to help identify the auto receptionist.' }),
      site_id: z
        .string()
        .meta({
          description:
            'Unique identifier of the site where the auto receptionist is to be assigned. This field is required only if you have [multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) enabled.',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      extension_number: z
        .int()
        .meta({ description: ' Extension number assigned to the auto receptionist.' })
        .exactOptional(),
      id: z
        .string()
        .meta({ description: 'Auto receptionist ID. Unique Identifier of the auto receptionist.' })
        .exactOptional(),
      name: z.string().meta({ description: ' Name of the auto receptionist.' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPhoneAutoReceptionistsAutoReceptionistId = os
  .route({
    method: 'PATCH',
    path: '/phone/auto_receptionists/{autoReceptionistId}',
    tags: ['Phone Auto Receptionists'],
    summary: 'Update auto receptionist details',
    description:
      'An auto receptionist answers calls with a personalized recording and routes calls to a phone user, call queue, common area phone, or voicemail. An auto receptionist can also be set up so that it routes calls to an interactive voice response (IVR) system to allow callers to select the routing options.<br>\nUse this API to [change information](https://support.zoom.us/hc/en-us/articles/360021121312-Managing-Auto-Receptionists-and-Interactive-Voice-Response-IVR-#h_1d5ffc56-6ba3-4ce5-9d86-4a1a1ee743f3) such as display name and extension number assigned to the main auto receptionist.<br><br>\n**Prerequisites:**<br>\n* Pro or higher account with Zoom Phone license.<br>\n**Scopes:** `phone:write:admin` <br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
    successStatus: 204,
    successDescription:
      '**HTTP Status Code:** `204`<br> **No Content**<br>\nAuto Receptionist details updated sucessfully.',
  })
  .input(
    z.object({
      autoReceptionistId: z.string(),
      extension_number: z
        .int()
        .meta({
          description:
            'Extension number to be assigned to the auto receptionist. If site code is enabled, provide the short extension number instead.',
        })
        .exactOptional(),
      name: z
        .string()
        .max(32)
        .meta({ description: 'Display name of the auto receptionist.' })
        .exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPhoneAutoReceptionistsAutoReceptionistIdPhoneNumbers = os
  .route({
    method: 'POST',
    path: '/phone/auto_receptionists/{autoReceptionistId}/phone_numbers',
    tags: ['Phone Auto Receptionists'],
    summary: 'Assign phone numbers',
    description:
      'Assign available phone numbers to an [auto receptionist](https://support.zoom.us/hc/en-us/articles/360021121312-Managing-Auto-Receptionists-and-Interactive-Voice-Response-IVR-). The available numbers can be retrieved using the List Phone Numbers API with `type` query parameter set to "unassigned".\n\n**Prerequisites:**\n* Pro or higher account plan with Zoom Phone License\n* Account owner or admin permissions<br>\n**Scopes:** `phone:write:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
    successStatus: 204,
    successDescription:
      '**HTTP Status Code:** `204` **No Content**<br>\nPhone numbers assigned successfully.',
  })
  .input(
    z.object({
      autoReceptionistId: z.string(),
      phone_numbers: z
        .array(
          z.object({
            id: z
              .string()
              .meta({ description: 'Unique Identifier of the Phone number.' })
              .exactOptional(),
            number: z
              .string()
              .meta({ description: 'Phone number in e164 format.' })
              .exactOptional(),
          }),
        )
        .meta({
          description:
            'Provide either the unique identifier of the Phone Number  in the `id` field or provide the phone number in the `number` field.',
        })
        .exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePhoneAutoReceptionistsAutoReceptionistIdPhoneNumbers = os
  .route({
    method: 'DELETE',
    path: '/phone/auto_receptionists/{autoReceptionistId}/phone_numbers',
    tags: ['Phone Auto Receptionists'],
    summary: 'Unassign all phone numbers',
    description:
      'Unassign all phone numbers that were previously assigned to an [auto receptionist](https://support.zoom.us/hc/en-us/articles/360021121312-Managing-Auto-Receptionists-and-Interactive-Voice-Response-IVR-). \n\n**Prerequisites:**\n* Pro or higher account plan with Zoom Phone License\n* Account owner or admin permissions<br>\n**Scopes:** `phone:write:admin`<br> \n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n',
    successStatus: 204,
    successDescription:
      '**HTTP Status Code:** `204` **No Content**<br>\nPhone numbers unassigned successfully.',
  })
  .input(z.object({ autoReceptionistId: z.string() }))
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePhoneAutoReceptionistsAutoReceptionistIdPhoneNumbersPhoneNumberId = os
  .route({
    method: 'DELETE',
    path: '/phone/auto_receptionists/{autoReceptionistId}/phone_numbers/{phoneNumberId}',
    tags: ['Phone Auto Receptionists'],
    summary: 'Unassign a phone number',
    description:
      'Unassign a specific phone number that was previously assigned to an [auto receptionist](https://support.zoom.us/hc/en-us/articles/360021121312-Managing-Auto-Receptionists-and-Interactive-Voice-Response-IVR-). \n\n**Prerequisites:**\n* Pro or higher account plan with Zoom Phone License\n* Account owner or admin permissions<br>\n**Scopes:** `phone:write:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
    successStatus: 204,
    successDescription:
      '**HTTP Status Code:** `204` **No Content**<br>\nPhone number unassigned successfully.',
  })
  .input(z.object({ autoReceptionistId: z.string(), phoneNumberId: z.string() }))
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPhoneBlockedList = os
  .route({
    method: 'GET',
    path: '/phone/blocked_list',
    tags: ['Phone Blocked List'],
    summary: 'List blocked lists',
    description:
      "A Zoom account owner or a user with admin privilege can block phone numbers for phone users in an account. Blocked numbers can be inbound (numbers will be blocked from calling in) and outbound (phone users in your account won't be able to dial those numbers). Blocked callers will hear a generic message stating that the person they are calling is not available.<br>Use this API to list all the blocked lists in an acccount.<br>\n**Prerequisites:**\n* Pro or higher account plan with Zoom phone license<br>\n**Scope:** `phone:read:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`",
    successDescription:
      '**HTTP Status Code:** `200` **OK**<br>\nBlocked list returned successfully.',
  })
  .input(
    z.object({
      next_page_token: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(100),
        )
        .default(30)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      blocked_list: z
        .array(
          z.object({
            block_type: z
              .enum(['inbound', 'outbound'])
              .meta({
                description:
                  'Block type.<br>\n`inbound`: The blocked number or numbers with the specifie prefix are prevented from calling in to phone users.<br><br>\n`outbound`: The phone users  are prevented from calling the blocked number or numbers with the specified prefix.',
              })
              .exactOptional(),
            comment: z
              .string()
              .max(255)
              .meta({
                description: 'Provide a comment to help you identify the blocked number or prefix.',
              })
              .exactOptional(),
            id: z
              .string()
              .meta({ description: 'Unique identifier of the blocked list.' })
              .exactOptional(),
            match_type: z
              .enum(['phoneNumber', 'prefix'])
              .meta({
                description:
                  'Indicates the match type for the blocked list. The values can be one of the following:<br>\n`phoneNumber`: Indicates that only a specific phone number that is shown in the `phone_number` field is blocked.<br><br>\n`prefix`: Indicates that all numbers starting with prefix that is shown in the `phone_number` field are blocked.',
              })
              .exactOptional(),
            phone_number: z
              .string()
              .max(50)
              .meta({
                description:
                  'The phone number to be blocked if you passed "phoneNumber" as the value for the `match_type` field. If you passed "prefix" as the value for the `match_type` field, provide the prefix of the phone number here including the country code. For example, entering 1905 blocks numbers with country code 1 and area code 905. ',
              })
              .exactOptional(),
            status: z
              .enum(['active', 'inactive'])
              .meta({
                description:
                  'Indicates whether the blocking is active or inactive. <br>\n`active`: The blocked list is active.<br>\n`inactive`: The blocked list is inactive.',
              })
              .exactOptional(),
          }),
        )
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
        .meta({ description: 'The total number of records returned from a single API call.' })
        .exactOptional(),
      total_records: z
        .int()
        .meta({ description: 'The total number of records found for this query.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPhoneBlockedList = os
  .route({
    method: 'POST',
    path: '/phone/blocked_list',
    tags: ['Phone Blocked List'],
    summary: 'Create a blocked list',
    description:
      "A Zoom account owner or a user with admin privilege can block phone numbers for phone users in an account. Blocked numbers can be inbound (numbers will be blocked from calling in) and outbound (phone users in your account won't be able to dial those numbers). Blocked callers will hear a generic message stating that the person they are calling is not available.<br>Use this API to create a blocked list and add a number to that blocked list.<br>\n**Prerequisites:**\n* Pro or higher account plan with Zoom phone license<br>\n**Scope:** `phone:write:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
    successStatus: 201,
    successDescription:
      '**HTTP Status Code:** `201` **Created**<br>\nNumber added to the blocked list successfully.',
  })
  .input(
    z.object({
      block_type: z
        .enum(['inbound', 'outbound'])
        .meta({
          description:
            'State whether you want the block type to be inbound or outbound.<br>\n`inbound`: Pass this value to prevent the blocked number or prefix from calling in to phone users.<br>\n`outbound`: Pass this value to prevent phone users from calling the blocked number or prefix.',
        })
        .exactOptional(),
      comment: z
        .string()
        .max(255)
        .meta({
          description: 'Provide a comment to help you identify the blocked number or prefix.',
        })
        .exactOptional(),
      match_type: z
        .enum(['phoneNumber', 'prefix'])
        .meta({
          description:
            'Specify the match type for the blocked list. The values can be one of the following:<br><br>\n`phoneNumber`: Choose this option (Phone Number Match) if you want to block a specific phone number. Then, in the `phone_number` field, provide the phone number along with the country code.<br><br>\n`prefix`: Choose this option (Prefix Match) if you want to block all numbers with a specific country code and area code. Next, in the `phone_number` field, enter a country code as part of the prefix. For example, entering 1907 blocks numbers with country code 1 and area code 907.',
        })
        .exactOptional(),
      phone_number: z
        .string()
        .max(50)
        .meta({
          description:
            'The phone number to be blocked if you passed "phoneNumber" as the value for the `match_type` field. If you passed "prefix" as the value for the `match_type` field, provide the prefix of the phone number here including the country code. For example, entering 1905 blocks numbers with country code 1 and area code 905. ',
        })
        .exactOptional(),
      status: z
        .enum(['active', 'inactive'])
        .meta({
          description:
            'Enable or disable the blocking. One of the following values are allowed:<br>\n`active`: Keep the blocking active.<br>\n`inactive`: Disable the blocking.',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      id: z
        .string()
        .meta({ description: 'Unique identifier of the blocked list.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPhoneBlockedListBlockedListId = os
  .route({
    method: 'GET',
    path: '/phone/blocked_list/{blockedListId}',
    tags: ['Phone Blocked List'],
    summary: 'Get blocked list details',
    description:
      "A Zoom account owner or a user with admin privilege can block phone numbers for phone users in an account. Blocked numbers can be inbound (numbers will be blocked from calling in) and outbound (phone users in your account won't be able to dial those numbers). Blocked callers will hear a generic message stating that the person they are calling is not available.<br>Use this API to get information about a specific blocked list.<br>\n**Prerequisites:**\n* Pro or higher account plan with Zoom phone license<br>\n**Scope:** `phone:read:admin`<br> \n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
    successDescription:
      '**HTTP Status Code:** `200` **OK**<br>\nBlocked list retrieved successfully.',
  })
  .input(z.object({ blockedListId: z.string() }))
  .output(
    z.object({
      block_type: z
        .enum(['inbound', 'outbound'])
        .meta({
          description:
            'Block type.<br>\n`inbound`: The blocked number or numbers with the specifie prefix are prevented from calling in to phone users.<br><br>\n`outbound`: The phone users  are prevented from calling the blocked number or numbers with the specified prefix.',
        })
        .exactOptional(),
      comment: z
        .string()
        .max(255)
        .meta({
          description: 'Provide a comment to help you identify the blocked number or prefix.',
        })
        .exactOptional(),
      id: z
        .string()
        .meta({ description: 'Unique identifier of the blocked list.' })
        .exactOptional(),
      match_type: z
        .enum(['phoneNumber', 'prefix'])
        .meta({
          description:
            'Indicates the match type for the blocked list. The values can be one of the following:<br>\n`phoneNumber`: Indicates that only a specific phone number that is shown in the `phone_number` field is blocked.<br><br>\n`prefix`: Indicates that all numbers starting with prefix that is shown in the `phone_number` field are blocked.',
        })
        .exactOptional(),
      phone_number: z
        .string()
        .max(50)
        .meta({
          description:
            'The phone number or the prefix number that is blocked based on the `match_type`.',
        })
        .exactOptional(),
      status: z
        .enum(['active', 'inactive'])
        .meta({
          description:
            'Indicates whether the blocking is active or inactive. <br>\n`active`: The blocked list is active.<br>\n`inactive`: The blocked list is inactive.',
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePhoneBlockedListBlockedListId = os
  .route({
    method: 'DELETE',
    path: '/phone/blocked_list/{blockedListId}',
    tags: ['Phone Blocked List'],
    summary: 'Delete a blocked list',
    description:
      "A Zoom account owner or a user with admin privilege can block phone numbers for phone users in an account. Blocked numbers can be inbound (numbers will be blocked from calling in) and outbound (phone users in your account won't be able to dial those numbers).\n<br>Use this API to delete a blocked list and therefore removing the associated number from the blocked list. The number will be unblocked after the deletion.<br>\n**Prerequisites:**\n* Pro or higher account plan with Zoom phone license<br>\n**Scope:** `phone:write:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
    successStatus: 204,
    successDescription:
      '**HTTP Status Code:** `204` **No Content**<br>\nBlocked list deleted successfully.',
  })
  .input(z.object({ blockedListId: z.string() }))
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPhoneBlockedListBlockedListId = os
  .route({
    method: 'PATCH',
    path: '/phone/blocked_list/{blockedListId}',
    tags: ['Phone Blocked List'],
    summary: 'Update a blocked list',
    description:
      "A Zoom account owner or a user with admin privilege can block phone numbers for phone users in an account. Blocked numbers can be inbound (numbers will be blocked from calling in) and outbound (phone users in your account won't be able to dial those numbers). Blocked callers will hear a generic message stating that the person they are calling is not available.<br>Use this API to update information on the blocked list.<br>\n**Prerequisites:**\n* Pro or higher account plan with Zoom phone license<br>\n**Scope:** `phone:write:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n",
    successStatus: 204,
    successDescription:
      '**HTTP Status Code:** `204` **No Content**<br>\nBlocked list updated successfully.\n',
  })
  .input(
    z.object({
      blockedListId: z.string(),
      block_type: z
        .enum(['inbound', 'outbound'])
        .meta({
          description:
            'State whether you want the block type to be inbound or outbound.<br>\n`inbound`: Pass this value to prevent the blocked number or prefix from calling in to phone users.<br>\n`outbound`: Pass this value to prevent phone users from calling the blocked number or prefix.',
        })
        .exactOptional(),
      comment: z
        .string()
        .max(255)
        .meta({
          description: 'Provide a comment to help you identify the blocked number or prefix.',
        })
        .exactOptional(),
      match_type: z
        .enum(['phoneNumber', 'prefix'])
        .meta({
          description:
            'Specify the match type for the blocked list. The values can be one of the following:<br><br>\n`phoneNumber`: Choose this option (Phone Number Match) if you want to block a specific phone number. Then, in the `phone_number` field, provide the phone number along with the country code.<br><br>\n`prefix`: Choose this option (Prefix Match) if you want to block all numbers with a specific country code and area code. Next, in the `phone_number` field, enter a country code as part of the prefix. For example, entering 1907 blocks numbers with country code 1 and area code 907.',
        })
        .exactOptional(),
      phone_number: z
        .string()
        .max(50)
        .meta({
          description:
            'The phone number to be blocked if you passed "phoneNumber" as the value for the `match_type` field. If you passed "prefix" as the value for the `match_type` field, provide the prefix of the phone number here including the country code. For example, entering 1905 blocks numbers with country code 1 and area code 905. ',
        })
        .exactOptional(),
      status: z
        .enum(['active', 'inactive'])
        .meta({
          description:
            'Enable or disable the blocking. One of the following values are allowed:<br>\n`active`: Keep the blocking active.<br>\n`inactive`: Disable the blocking.',
        })
        .exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPhoneByocNumbers = os
  .route({
    method: 'POST',
    path: '/phone/byoc_numbers',
    tags: ['Phone'],
    summary: 'Add BYOC phone numbers',
    description:
      'Use this API to add BYOC phone numbers(provided to you by your carrier) to Zoom.\n\n**Scope:** `phone:write:admin` or `phone:write` or `phone:master`\n\n**Prerequisites:**<br>\n* The account must hold a business or enterprise plan and Zoom Phone license.\n\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n\n',
    successStatus: 201,
    successDescription: '**HTTP Status Code:** `201` **Created**',
  })
  .input(
    z.object({
      carrier: z.string().meta({ description: 'Name of the carrier.' }),
      phone_numbers: z
        .array(z.string())
        .meta({
          description: 'Phone number(s) to be added to Zoom. The value should be in e164 format.',
        }),
      site_id: z
        .string()
        .meta({
          description:
            'Unique identifier of the site. This field is only required if you have enabled multiple sites in the account. See [Managing multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) or [Adding a site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites#h_05c88e35-1593-491f-b1a8-b7139a75dc15) for details.',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      phone_numbers: z
        .array(
          z.object({
            id: z
              .string()
              .meta({ description: 'Unique identifier of the phone number.' })
              .exactOptional(),
            number: z
              .string()
              .meta({ description: 'Phone number in e164 format.' })
              .exactOptional(),
          }),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPhoneCallLogs = os
  .route({
    method: 'GET',
    path: '/phone/call_logs',
    tags: ['Phone'],
    summary: "Get account's call logs",
    description:
      'Retrieve [call logs](https://support.zoom.us/hc/en-us/articles/360021114452-Viewing-Call-Logs) for an account. \n\n**Scopes**: `phone:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Prerequisite:**<br>\n1. Business or Enterprise account<br>\n2. A Zoom Phone license<br>\n3. Account Owner and a [role](https://support.zoom.us/hc/en-us/articles/115001078646-Role-Based-Access-Control) with Zoom Phone Management<br>',
    successDescription: "**HTTP Status Code:** `200`<br>\nAccount's call logs returned.",
  })
  .input(
    z.object({
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(300),
        )
        .default(30)
        .exactOptional(),
      from: z.string().exactOptional(),
      to: z.string().exactOptional(),
      type: z.string().exactOptional(),
      next_page_token: z.string().exactOptional(),
      path: z.string().exactOptional(),
      time_type: z.enum(['startTime', 'endTime']).default('startTime').exactOptional(),
      site_id: z.string().exactOptional(),
    }),
  )
  .output(
    z
      .object({
        call_logs: z
          .array(
            z.object({
              answer_start_time: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    "GMT date and time at which the inbound call was answered. The value of this field is in `yyyy-MM-dd'T'HH:mm:ss'Z'` format.\n\t\t",
                })
                .exactOptional(),
              call_id: z
                .string()
                .meta({ description: 'Unique identifier of the phone call.' })
                .exactOptional(),
              call_type: z
                .enum(['voip', 'pstn', 'tollfree', 'international', 'contactCenter'])
                .meta({
                  description:
                    'The type of call:\n*`voip` (Voice over IP)\n*`pstn` (Public Switched Telephone Network)\n*`tollfree`\n*`international`\n*`contactCenter`',
                })
                .exactOptional(),
              callee_name: z
                .string()
                .meta({ description: 'Contact name of callee' })
                .exactOptional(),
              callee_number: z.string().meta({ description: 'Number of callee' }).exactOptional(),
              callee_number_type: z
                .string()
                .meta({ description: "Type of callee's number. 1 - internal | 2 - external" })
                .exactOptional(),
              caller_name: z
                .string()
                .meta({ description: 'Contact name of caller' })
                .exactOptional(),
              caller_number: z.string().meta({ description: 'Number of caller' }).exactOptional(),
              caller_number_type: z
                .string()
                .meta({ description: "Type of caller's number. 1 - internal | 2 - external" })
                .exactOptional(),
              charge: z
                .string()
                .meta({ description: 'Billing charge for the call.' })
                .exactOptional(),
              client_code: z.string().meta({ description: 'Client code.' }).exactOptional(),
              date_time: z.string().meta({ description: 'Start time of the call' }).exactOptional(),
              direction: z
                .string()
                .meta({ description: 'Direction of the call. "inbound" | "outbound"' })
                .exactOptional(),
              duration: z
                .int()
                .meta({ description: 'Duration of the call in seconds.' })
                .exactOptional(),
              id: z.string().meta({ description: 'Call Log ID' }).exactOptional(),
              owner: z
                .object({
                  extension_number: z
                    .int()
                    .meta({ description: "The owner's extension number." })
                    .exactOptional(),
                  id: z.string().meta({ description: 'The owner ID.' }).exactOptional(),
                  name: z.string().meta({ description: 'The owner name.' }).exactOptional(),
                  type: z
                    .enum([
                      'user',
                      'callQueue',
                      'autoReceptionist',
                      'commonAreaPhone',
                      'sharedLineGroup',
                    ])
                    .meta({
                      description:
                        'The owner type:\n*`user`\n*`callQueue`\n*`autoReceptionist`\n*`commonAreaPhone`\n*`sharedLineGroup`',
                    })
                    .exactOptional(),
                })
                .exactOptional(),
              path: z.string().meta({ description: 'Path of the call. ' }).exactOptional(),
              rate: z.string().meta({ description: 'Billing rate for the call.' }).exactOptional(),
              recording_id: z
                .string()
                .meta({ description: 'Unique identifier of the call recording.' })
                .exactOptional(),
              recording_type: z
                .union([z.literal(1), z.literal(2)])
                .meta({
                  description: 'Type of call recording:<br>\n`1` OnDemand<br>\n`2` Automatic',
                })
                .exactOptional(),
              result: z
                .string()
                .meta({
                  description: 'Result of the call. "call_connected" | "recorded" | "no_answer"',
                })
                .exactOptional(),
              site: z
                .object({
                  id: z
                    .string()
                    .meta({
                      description:
                        'Target [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) in which the phone number was assigned. Sites allow you to organize the phone users in your organization. For example, you sites could be created based on different office locations.',
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ description: 'Name of the site where the phone number is assigned.' })
                    .exactOptional(),
                })
                .exactOptional(),
              user_id: z
                .string()
                .meta({ description: 'User ID of the call log owner.' })
                .exactOptional(),
              waiting_time: z
                .string()
                .meta({
                  description:
                    'Duration that a  **call queue member** takes to answer a call from the time it started ringing. The value of the duration is in seconds.\n\t\t\t',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Call Log' })
          .exactOptional(),
        from: z
          .string()
          .meta({ description: 'Date from which you would like to view the logs.' })
          .exactOptional(),
        next_page_token: z
          .string()
          .meta({
            description:
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          })
          .exactOptional(),
        page_count: z.int().meta({ description: 'Total number of pages' }).exactOptional(),
        page_size: z
          .int()
          .meta({
            description: 'The number of records returned within a single API call for each page.',
          })
          .exactOptional(),
        to: z
          .string()
          .meta({ description: 'Date up to which you would like to view the phone log.' })
          .exactOptional(),
        total_records: z
          .int()
          .meta({ description: 'The total number of records returned.' })
          .exactOptional(),
      })
      .meta({ description: 'Account Call Logs' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPhoneCallQueues = os
  .route({
    method: 'GET',
    path: '/phone/call_queues',
    tags: ['Phone Call Queues'],
    summary: 'List call queues',
    description:
      'Call queues allow you to route incoming calls to a group of users. For instance, you can use call queues to route calls to various departments in your organization such as sales, engineering, billing, customer service etc.<br> Use this API to list Call queues.<br><br>\n**Prerequisites:**<br>\n* Pro, Business, or Education account\n* Account owner or admin permissions\n* Zoom Phone license<br>\n**Scopes:** `phone:read:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n',
    successDescription: '**HTTP Status Code:** `200` **OK**<br>\nCall Queues listed successfully.',
  })
  .input(
    z.object({
      next_page_token: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(100),
        )
        .default(30)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      call_queues: z
        .array(
          z.object({
            extension_number: z
              .int()
              .meta({ description: 'Extension number assigned to the queue.' })
              .exactOptional(),
            id: z
              .string()
              .meta({ description: 'Unique Identifier of the Call Queue.' })
              .exactOptional(),
            name: z.string().meta({ description: 'Name of the Call Queue.' }).exactOptional(),
            phone_numbers: z
              .array(
                z.object({
                  id: z
                    .string()
                    .meta({ description: 'Unique Identifier of the Phone number assigned.' })
                    .exactOptional(),
                  number: z.string().meta({ description: 'Phone number.' }).exactOptional(),
                  source: z
                    .enum(['internal', 'external'])
                    .meta({ description: 'Source' })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Phone number(s) assigned to the call queue.' })
              .exactOptional(),
            site: z
              .object({
                id: z
                  .string()
                  .meta({
                    description:
                      'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) where the Call Queue is assigned. ',
                  })
                  .exactOptional(),
                name: z
                  .string()
                  .meta({
                    description:
                      'Name of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites).',
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            status: z
              .enum(['active', 'inactive'])
              .meta({
                description:
                  'Status of the Call Queue.<br>`active`: Call queue is enabled and active.<br>`inactive`: Call queue is inactive. Inactive call queues cannot be called but will retain its settings and appear in the [Call Queues](https://zoom.us/pbx/page/telephone/groups#/groups) page.',
              })
              .exactOptional(),
          }),
        )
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
        .meta({ description: 'The number of records returned from a single API call.' })
        .exactOptional(),
      total_records: z
        .int()
        .meta({ description: 'The total number of records found for this query.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPhoneCallQueues = os
  .route({
    method: 'POST',
    path: '/phone/call_queues',
    tags: ['Phone Call Queues'],
    summary: 'Create a call queue',
    description:
      'Call queues allow you to route incoming calls to a group of users. For instance, you can use call queues to route calls to various departments in your organization such as sales, engineering, billing, customer service etc.<br> Use this API to [create a call queue](https://support.zoom.us/hc/en-us/articles/360021524831-Managing-Call-Queues#h_e81faeeb-9184-429a-aaea-df49ff5ff413).<br> You can add phone users or common area phones to call queues.\n\n**Prerequisites:**<br>\n* Pro, Business, or Education account\n* Account owner or admin permissions\n* Zoom Phone license<br>\n**Scopes:** `phone:write:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
    successStatus: 201,
    successDescription:
      '**HTTP Status Code:** `201` **Created**<br>\nCall Queue created successfully.',
  })
  .input(
    z.object({
      description: z
        .string()
        .max(32)
        .meta({ description: 'Description for the Call Queue.' })
        .exactOptional(),
      extension_number: z
        .int()
        .meta({
          description:
            'Phone extension number for the site.<br>\n\nIf a site code has been [assigned](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b) to the site, provide the short extension number instead of the original extension number..',
        })
        .exactOptional(),
      members: z
        .object({
          common_area_phone_ids: z
            .array(z.string())
            .meta({
              description:
                '**Optional**<br>\nUnique identifier of the [Common Area Phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones). This can be retrieved from the List Common Area Phones API.',
            })
            .exactOptional(),
          users: z
            .array(
              z.object({
                email: z
                  .email()
                  .meta({
                    description:
                      'Email address of the user. This can be retrieved from the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
                  })
                  .exactOptional(),
                id: z
                  .string()
                  .meta({
                    description:
                      'User Id of the user. This can be retrieved from the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
                  })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                'Users object. Provide either the id (userId) field or the email address of the user.',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'A list of one or more phone users to be included in the call queue. Provide either users or common area phone(s). Provide at least one user in the users object.',
        })
        .exactOptional(),
      name: z.string().min(1).max(32).meta({ description: 'Name of the Call Queue.' }),
      site_id: z
        .string()
        .meta({
          description:
            'Unique identifier of the site. Required only if [multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) have been enabled. This can be retrieved from the [List Phone Sites](https://marketplace.zoom.us/docs/api-reference/zoom-api/phone-site/listphonesites) API.',
        }),
    }),
  )
  .output(
    z.object({
      extension_number: z
        .int()
        .meta({ description: 'Extension number assigned for the Call Queue.' })
        .exactOptional(),
      id: z.string().meta({ description: 'Unique Identifier of the Call Queue.' }).exactOptional(),
      name: z.string().meta({ description: 'Name of the Call Queue.' }).exactOptional(),
      status: z
        .string()
        .meta({
          description:
            'Status of the Call Queue.<br>\n`active`: Call queue is enabled and active.<br>\n`inactive`: Call queue is inactive. Inactive call queues cannot be called but will retain its settings and appear in the [Call Queues](https://zoom.us/pbx/page/telephone/groups#/groups) page.',
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPhoneCallQueuesCallQueueId = os
  .route({
    method: 'GET',
    path: '/phone/call_queues/{callQueueId}',
    tags: ['Phone Call Queues'],
    summary: 'Get call queue details',
    description:
      'Call queues allow you to route incoming calls to a group of users. For instance, you can use call queues to route calls to various departments in your organization such as sales, engineering, billing, customer service etc.<br> Use this API to get information on a specific Call Queue.<br><br> \n**Prerequisites:**<br>\n* Pro, Business, or Education account\n* Account owner or admin permissions\n* Zoom Phone license<br>\n**Scopes:** `phone:read:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
    successDescription:
      '**HTTP Status Code:** `200` **OK**<br>\nCall Queue details retrieved successfully. ',
  })
  .input(z.object({ callQueueId: z.string() }))
  .output(
    z.object({
      extension_number: z
        .int()
        .meta({ description: 'Extension number assigned to the Call Queue.' })
        .exactOptional(),
      id: z.string().meta({ description: 'Unique Identifier of the Call Queue.' }).exactOptional(),
      members: z
        .object({
          common_area_phones: z
            .array(
              z.object({
                id: z
                  .string()
                  .meta({
                    description:
                      'Unique Identifier of the [Common Area Phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones).',
                  })
                  .exactOptional(),
                name: z
                  .string()
                  .meta({
                    description:
                      'Name of the [Common Area Phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones).',
                  })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          users: z
            .array(
              z.object({
                id: z
                  .string()
                  .meta({ description: 'User ID: Unique Identifier of the user.' })
                  .exactOptional(),
                level: z
                  .enum(['manager', 'user'])
                  .meta({
                    description:
                      'Level of the user. The value can be one of the following:<br>\n`manager`: A call queue manager has the privilege to change call queue settings, policy settings and manage recordings and voicemail inbox. There can only be one manager for each call queue.<br><br>\n`user`: Regular user without the privileges of a manager.',
                  })
                  .exactOptional(),
                name: z.string().meta({ description: 'Name of the user.' }).exactOptional(),
                receive_call: z
                  .boolean()
                  .meta({ description: 'Determines whether the user can receive calls or not.' })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
        })
        .exactOptional(),
      name: z.string().meta({ description: 'Name of the Call Queue.' }).exactOptional(),
      phone_numbers: z
        .array(
          z.object({
            id: z
              .string()
              .meta({ description: 'Unique Identifier of the number.' })
              .exactOptional(),
            number: z.string().meta({ description: 'Phone number.' }).exactOptional(),
            source: z
              .enum(['internal', 'external'])
              .meta({ description: 'Source' })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      site: z
        .object({
          id: z
            .string()
            .meta({
              description:
                'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) where the Call Queue is assigned.',
            })
            .exactOptional(),
          name: z
            .string()
            .meta({
              description:
                'Name of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites).',
            })
            .exactOptional(),
        })
        .exactOptional(),
      status: z
        .enum(['active', 'inactive'])
        .meta({ description: 'Status of the Call Queue.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePhoneCallQueuesCallQueueId = os
  .route({
    method: 'DELETE',
    path: '/phone/call_queues/{callQueueId}',
    tags: ['Phone Call Queues'],
    summary: 'Delete a call queue',
    description:
      'Call queues allow you to route incoming calls to a group of users. For instance, you can use call queues to route calls to various departments in your organization such as sales, engineering, billing, customer service etc.<br> Use this API to delete a Call Queue.<br> \n**Prerequisites:**<br>\n* Pro, Business, or Education account\n* Account owner or admin permissions\n* Zoom Phone license<br>\n**Scopes:** `phone:write:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n',
    successStatus: 204,
    successDescription:
      '**HTTP Status Code:** `204` **No Content**<br>\nCall Queue deleted successfully. ',
  })
  .input(z.object({ callQueueId: z.string() }))
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPhoneCallQueuesCallQueueId = os
  .route({
    method: 'PATCH',
    path: '/phone/call_queues/{callQueueId}',
    tags: ['Phone Call Queues'],
    summary: 'Update call queue details',
    description:
      'Call queues allow you to route incoming calls to a group of users. For instance, you can use call queues to route calls to various departments in your organization such as sales, engineering, billing, customer service etc.<br> Use this API to update information of a specific Call Queue.<br> \n**Prerequisites:**<br>\n* Pro, Business, or Education account\n* Account owner or admin permissions\n* Zoom Phone license<br>\n**Scopes:** `phone:write:admin`<br> \n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n',
    successStatus: 204,
    successDescription:
      '**HTTP Status Code:** `204` **No Content**<br>\nCall Queue details updated successfully.',
  })
  .input(
    z.object({
      callQueueId: z.string(),
      description: z
        .string()
        .max(32)
        .meta({ description: 'Description for the Call Queue.' })
        .exactOptional(),
      extension_number: z
        .int()
        .meta({
          description:
            'Phone extension number for the site.<br>\n\nIf a site code has been [assigned](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b) to the site, provide the short extension number instead of the original extension number.',
        })
        .exactOptional(),
      name: z.string().max(32).meta({ description: 'Name of the Call Queue.' }).exactOptional(),
      site_id: z
        .string()
        .meta({
          description:
            'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) where the Call Queue is assigned.',
        })
        .exactOptional(),
      status: z
        .enum(['active', 'inactive'])
        .meta({
          description: 'Status of the Call Queue. Allowed values:<br>\n`active`<br>\n`inactive`',
        })
        .exactOptional(),
      timezone: z
        .string()
        .meta({
          description:
            '[Timezone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) of the Call Queue.',
        })
        .exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPhoneCallQueuesCallQueueIdManager = os
  .route({
    method: 'PUT',
    path: '/phone/call_queues/{callQueueId}/manager',
    tags: ['Phone Call Queues'],
    summary: 'Change call queue manager',
    description:
      "A call queue manager has the privileges to maanage the call queue's voicemail inbox and recordings, change all call queue settings and call queue policy settings.<br><br> Use this API to to set another phone user as the [call queue manager](https://support.zoom.us/hc/en-us/articles/360021524831-Managing-Call-Queues#h_db06854b-e6a3-4afe-ba15-baf58f31f90c).\n**Prerequisites:**<br>\n* Pro or higher account plan.\n* Account owner or admin permissions\n* Zoom Phone license<br>\n**Scopes:** `phone:write:admin`<br> \n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n",
    successStatus: 204,
    successDescription:
      '**HTTP Status Code:** `204` **No Content**<br>\nCall queue manager changed successfully.',
  })
  .input(
    z.object({
      callQueueId: z.string(),
      member_id: z
        .string()
        .meta({
          description:
            'Unique Identifier (userId) or email address of the user who will be the new call queue manager.',
        })
        .exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPhoneCallQueuesCallQueueIdMembers = os
  .route({
    method: 'POST',
    path: '/phone/call_queues/{callQueueId}/members',
    tags: ['Phone Call Queues'],
    summary: 'Add members to a call queue',
    description:
      'Add phone users and/or [common area phones](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones) as members to a specific Call Queue.<br><br>\n**Prerequisites:**<br>\n* Pro or higher account plan.\n* Zoom Phone license<br>\n**Scopes:** `phone:write:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
    successStatus: 201,
    successDescription: '**HTTP Status Code:** `201` **Created**<br>\nMembers added successfully.',
  })
  .input(
    z.object({
      callQueueId: z.string(),
      members: z
        .object({
          common_area_phone_ids: z
            .array(z.string())
            .meta({
              description:
                'Array of one or more Common Area Phone Ids of the Common Area Phone(s) that you would like to add to the Call Queue.',
            })
            .exactOptional(),
          users: z
            .array(
              z.object({
                email: z
                  .email()
                  .meta({ description: 'Email address of the user.' })
                  .exactOptional(),
                id: z
                  .string()
                  .meta({ description: 'User ID: Unique Identifier of the user.' })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
        })
        .meta({ description: 'A maximum of 10 members can be added at a time.' })
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePhoneCallQueuesCallQueueIdMembers = os
  .route({
    method: 'DELETE',
    path: '/phone/call_queues/{callQueueId}/members',
    tags: ['Phone Call Queues'],
    summary: 'Unassign all members',
    description:
      'Use this API to remove all members from a Call Queue who were previously assigned to that Call Queue. The members could be phone users or [common area phones](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones).\n**Prerequisites:**<br>\n* Pro or higher account plan.\n* Zoom Phone license<br>\n**Scopes:** `phone:write:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
    successStatus: 204,
    successDescription:
      '**HTTP Status Code:** `204` **No Content**<br>\nMember unassigned successfully.',
  })
  .input(z.object({ callQueueId: z.string() }))
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePhoneCallQueuesCallQueueIdMembersMemberId = os
  .route({
    method: 'DELETE',
    path: '/phone/call_queues/{callQueueId}/members/{memberId}',
    tags: ['Phone Call Queues'],
    summary: 'Unassign a member',
    description:
      'Use this API to remove a member from a Call Queue who was previously added to that Call Queue. The member could be a phone user or a [common area phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones). A member who is a Call Queue Manager cannot be unassigned from the Call Queue using this API. \n**Prerequisites:**<br>\n* Pro or higher account plan.\n* Zoom Phone license<br>\n**Scopes:** `phone:write:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n',
    successStatus: 204,
    successDescription:
      '**HTTP Status Code:** `204` **No Content**<br>\nMember unassigned successfully.',
  })
  .input(z.object({ callQueueId: z.string(), memberId: z.string() }))
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPhoneCallQueuesCallQueueIdPhoneNumbers = os
  .route({
    method: 'POST',
    path: '/phone/call_queues/{callQueueId}/phone_numbers',
    tags: ['Phone Call Queues'],
    summary: 'Assign numbers to a call queue',
    description:
      'After [buying phone number(s)](https://support.zoom.us/hc/en-us/articles/360020808292#h_007ec8c2-0914-4265-8351-96ab23efa3ad), you can assign it, allowing callers to directly dial a number to reach a [call queue](https://support.zoom.us/hc/en-us/articles/360021524831-Managing-Call-Queues).<br><br>\n**Prerequisites:**<br>\n* Pro or higher account plan.\n* Account owner or admin permissions\n* Zoom Phone license<br>\n**Scopes:** `phone:write:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n',
    successStatus: 204,
    successDescription: '**HTTP Status Code:** `204` **No Content**<br>\n',
  })
  .input(
    z.object({
      callQueueId: z.string(),
      phone_numbers: z
        .array(
          z.object({
            id: z
              .string()
              .meta({ description: 'Unique Identifier of the phone number.' })
              .exactOptional(),
            number: z.string().meta({ description: 'Phone number.' }).exactOptional(),
          }),
        )
        .meta({
          description:
            'Provide either the `id` or the `number` field. Only a max of 5 numbers can be assigned to a call queue at a time.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePhoneCallQueuesCallQueueIdPhoneNumbers = os
  .route({
    method: 'DELETE',
    path: '/phone/call_queues/{callQueueId}/phone_numbers',
    tags: ['Phone Call Queues'],
    summary: 'Unassign all phone numbers',
    description:
      'Use this API to unbind all phone numbers that are assigned to a [Call Queue](https://support.zoom.us/hc/en-us/articles/360021524831-Managing-Call-Queues) After successful unbinding, the numbers will appear in the [Unassigned tab](https://zoom.us/signin#/numbers/unassigned).<br> If you only need to unassign a specific phone number, use the Unassign a Phone Number API instead. <br>\n**Prerequisites:**\n* Pro or higher account palan\n* Account owner or admin permissions\n* Zoom Phone license <br> **Scopes:** `phone:write:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n',
    successStatus: 204,
    successDescription:
      '**HTTP Status Code:** `204` **No Content**<br>\nPhone numbers unassigned successfully.',
  })
  .input(z.object({ callQueueId: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePhoneCallQueuesCallQueueIdPhoneNumbersPhoneNumberId = os
  .route({
    method: 'DELETE',
    path: '/phone/call_queues/{callQueueId}/phone_numbers/{phoneNumberId}',
    tags: ['Phone Call Queues'],
    summary: 'Unassign a phone number',
    description:
      "After assigning a phone number, you can unbind it if you don't want it to be assigned to a [Call Queue](https://support.zoom.us/hc/en-us/articles/360021524831-Managing-Call-Queues). Use this API to unbind a phone number from a Call Queue. After successful unbinding, the number will appear in the [Unassigned tab](https://zoom.us/signin#/numbers/unassigned).<br><br>\n**Prerequisites:**\n* Pro or higher account palan\n* Account owner or admin permissions\n* Zoom Phone license <br> **Scopes:** `phone:write:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n",
    successStatus: 204,
    successDescription:
      '**HTTP Status Code:** `204` **No Content**<br>\nPhone Number unassigned successfuly.',
  })
  .input(z.object({ callQueueId: z.string(), phoneNumberId: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPhoneCallQueuesCallQueueIdRecordings = os
  .route({
    method: 'GET',
    path: '/phone/call_queues/{callQueueId}/recordings',
    tags: ['Phone Call Queues'],
    summary: 'Get call queue recordings',
    description:
      'Use this API to view [call recordings](https://support.zoom.us/hc/en-us/articles/360038521091#h_cbc9f2a3-e06c-4daa-83d4-ddbceef9c77b) from the call queue.<br><br>\n**Prerequisites:**<br>\n* Pro or higher account with Zoom Phone license.\n* [Automatic call recordings](https://support.zoom.us/hc/en-us/articles/360033511872#h_fcb297bb-14e8-4094-91ca-dc61e1a18734) must be enabled in the Policy Settings for call queues. <br> **Scope:** `phone:read:admin`<br> **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n\n\n\n',
  })
  .input(
    z.object({
      callQueueId: z.string(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(300),
        )
        .default(30)
        .exactOptional(),
      next_page_token: z.string().exactOptional(),
      from: z.iso.date().exactOptional(),
      to: z.iso.date().exactOptional(),
    }),
  )
  .output(
    z.object({
      from: z.string().meta({ description: 'Start date.' }).exactOptional(),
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
      recordings: z
        .array(
          z.object({
            callee_name: z
              .string()
              .meta({ description: 'Contact name of the callee.' })
              .exactOptional(),
            callee_number: z.string().meta({ description: 'Name of the callee.' }).exactOptional(),
            callee_number_type: z
              .string()
              .meta({
                description: 'Phone number type of the callee.<br>`1`- Internal<br>`2`- External',
              })
              .exactOptional(),
            caller_name: z.string().meta({ description: 'Name of the caller.' }).exactOptional(),
            caller_number: z
              .string()
              .meta({ description: 'Phone number of the caller.' })
              .exactOptional(),
            caller_number_type: z
              .string()
              .meta({
                description: 'Phone number type of the caller.<br>`1`- Internal<br>`2`- External',
              })
              .exactOptional(),
            date_time: z.iso.date().meta({ description: 'Date of the recording.' }).exactOptional(),
            direction: z
              .string()
              .meta({
                description:
                  'Direction of call. The value of this field can be either `outbound` or `inbound`.',
              })
              .exactOptional(),
            download_url: z
              .string()
              .meta({ description: 'URL using which the recording can be downloaded.' })
              .exactOptional(),
            duration: z.int().meta({ description: 'Duration of the call.' }).exactOptional(),
            id: z
              .string()
              .meta({ description: 'Unique Identifier of the recording.' })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      to: z.string().meta({ description: 'End date.' }).exactOptional(),
      total_records: z
        .string()
        .meta({ description: 'The total number of records returned for this API call.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPhoneCallingPlans = os
  .route({
    method: 'GET',
    path: '/phone/calling_plans',
    tags: ['Phone'],
    summary: 'List calling plans',
    description:
      'List all Zoom Phone [calling plans](https://marketplace.zoom.us/docs/api-reference/other-references/plans#zoom-phone-calling-plans) that are enabled for a Zoom account.<br><br>\n**Prerequisites:**<br>\n* Pro or a higher account with Zoom phone license. <br>\n**Scope:** `phone:read:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
    successDescription:
      '**HTTP Status Code:** `200` **OK**<br>\nCalling plans listed successfully.\n',
  })
  .output(
    z.object({
      calling_plans: z
        .array(
          z.object({
            assigned: z.int().meta({ description: 'Total number of plan used.' }).exactOptional(),
            available: z
              .int()
              .meta({ description: 'Remaining number of calling plans that can be assigned.' })
              .exactOptional(),
            name: z.string().meta({ description: 'Name of the plan.' }).exactOptional(),
            subscribed: z
              .int()
              .meta({ description: 'Total number of plan subscriptions bought.' })
              .exactOptional(),
            type: z
              .int()
              .meta({
                description:
                  'Plan type. Refer to the Plan Number section [here](https://marketplace.zoom.us/docs/api-reference/other-references/plans#zoom-phone-calling-plans).',
              })
              .exactOptional(),
          }),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPhoneCommonAreaPhones = os
  .route({
    method: 'GET',
    path: '/phone/common_area_phones',
    tags: ['Common Area Phones'],
    summary: 'List common area phones',
    description:
      "A common area phone can be provisioned by a Zoom account owner or a Zoom admin so that anyone in an organization can use it. For example, if your office has shared desks that don't belong to a specific employees, you could add a common area phone so that any person can use it.<br> Use this API to [list all common area phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones) in an account.<br><br>**Prerequisites:**<br>\n* Pro or a higher account with Zoom Phone license.\n* Account owner or admin permissions.\n* [Supported device](https://support.zoom.us/hc/en-us/articles/360001299063-Zoom-Voice-Supported-Devices)<br><br>\n**Scope:** `phone:read:admin`<br> \n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`",
    successDescription:
      '**HTTP Status Code:** `200` **OK**<br>\nList of Common Area Phones retrieved successfully.',
  })
  .input(
    z.object({
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(100),
        )
        .default(30)
        .exactOptional(),
      next_page_token: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      common_area_phones: z
        .array(
          z.object({
            calling_plans: z
              .array(
                z.object({
                  name: z.string().meta({ description: 'Plan name.' }).exactOptional(),
                  type: z
                    .string()
                    .meta({
                      description:
                        '[Plan Number](https://marketplace.zoom.us/docs/api-reference/other-references/plans#zoom-phone-calling-plans).',
                    })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            device_type: z
              .string()
              .meta({
                description:
                  'Type of device (manufacturer name + model name). Refer to the table here for a list of [supported devices](https://marketplace.zoom.us/docs/api-reference/other-references/zoomphone-supporteddevice).',
              })
              .exactOptional(),
            display_name: z
              .string()
              .meta({ description: 'Display name of the common area phone.' })
              .exactOptional(),
            id: z
              .string()
              .meta({ description: 'Unique Identifier of the common area phone.' })
              .exactOptional(),
            mac_address: z
              .string()
              .meta({ description: ' Mac address or serial number.' })
              .exactOptional(),
            phone_numbers: z
              .array(
                z.object({
                  id: z
                    .string()
                    .meta({ description: 'Unique Identifier of the Phone number.' })
                    .exactOptional(),
                  number: z.string().meta({ description: 'Phone number.' }).exactOptional(),
                  source: z
                    .enum(['internal', 'external'])
                    .meta({
                      description:
                        'Phone number source. The value can be either `internal` or `external`.',
                    })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            site: z
              .object({
                id: z
                  .string()
                  .meta({
                    description:
                      'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) to which the common area desk phone is assigned.',
                  })
                  .exactOptional(),
                name: z.string().meta({ description: 'Name of the site.' }).exactOptional(),
              })
              .exactOptional(),
            status: z
              .string()
              .meta({
                description:
                  'Status of the common area phone. It can be either `online` or `offline`.',
              })
              .exactOptional(),
          }),
        )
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
        .meta({ description: 'Total number of records returned from a single API call.' })
        .exactOptional(),
      total_records: z
        .int()
        .max(100)
        .default(30)
        .meta({ description: 'Total number of records found for this query.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPhoneCommonAreaPhones = os
  .route({
    method: 'POST',
    path: '/phone/common_area_phones',
    tags: ['Common Area Phones'],
    summary: 'Add a common area phone',
    description:
      "A common area phone can be provisioned by a Zoom account owner or a Zoom admin so that anyone in an organization can use it. For example, if your office has shared desks that don't belong to a specific employees, you could add a common area phone so that any person can use it.<br> Use this API to [add a common area phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones#h_2d0da347-c35a-4993-9771-e21aaa568deb).<br><br>\n**Prerequisites:**<br>\n* Pro or a higher account with Zoom Phone license.\n* Account owner or admin permissions.\n* [Supported device](https://support.zoom.us/hc/en-us/articles/360001299063-Zoom-Voice-Supported-Devices)<br>\n**Scope:** `phone:write:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
    successStatus: 201,
    successDescription:
      '**HTTP Status Code:** `201` **Created**<br>\n\nCommon area phone added successfully.',
  })
  .input(
    z.object({
      description: z
        .string()
        .meta({ description: 'Description for the common area phone.' })
        .exactOptional(),
      display_name: z.string().meta({ description: 'Display name of the Common area phone.' }),
      extension_number: z
        .int()
        .meta({
          description:
            'Extension number assigned to the common area phone. If site code is enabled, provide the short extension number instead.',
        }),
      mac_address: z
        .string()
        .meta({
          description:
            'Mac Address (serial number) of the common area desk phone. These examples show the formats supported: `64-16-7f-37-90-92` or `64167f379092`',
        }),
      model: z
        .string()
        .min(1)
        .max(50)
        .meta({
          description:
            'Device Model name. Refer to the "Model Name" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/zoomphone-supporteddevice) table.',
        })
        .exactOptional(),
      site_id: z
        .string()
        .meta({
          description:
            'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672). This can be retrieved from the [List Phone Sites](https://marketplace.zoom.us/docs/api-reference/zoom-api/phone-site/listphonesites) API.',
        })
        .exactOptional(),
      time_zone: z
        .string()
        .meta({
          description:
            '[Timezone ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists) for the common area phone.',
        })
        .exactOptional(),
      type: z
        .string()
        .min(1)
        .max(50)
        .meta({
          description:
            'Phone device manufacturer name. Refer to the "Manufacturer Name" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/zoomphone-supporteddevice) table.',
        }),
    }),
  )
  .output(
    z.object({
      display_name: z
        .string()
        .meta({ description: 'Display name of the common area phone.' })
        .exactOptional(),
      id: z
        .string()
        .meta({ description: 'Unique Identifier of the common area phone.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPhoneCommonAreaPhonesCommonAreaPhoneId = os
  .route({
    method: 'GET',
    path: '/phone/common_area_phones/{commonAreaPhoneId}',
    tags: ['Common Area Phones'],
    summary: 'Get common area phone details',
    description:
      "A common area phone can be provisioned by a Zoom account owner or a Zoom admin so that anyone in an organization can use it. For example, if your office has shared desks that don't belong to a specific employees, you could add a common area phone so that any person can use it.<br> Use this API to get details on a specific [common area phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones) in an account.<br>For the `commonAreaPhoneId`, use the unique identifier or the Mac address of the common area phone. The Mac address can be hyphenated (00-04-f2-5e-ec-3c) or not hyphenated (0004f25eec3c).<br><br>**Prerequisites:**<br>\n* Pro or a higher account with Zoom Phone license.\n* Account owner or admin permissions.\n* [Supported device](https://support.zoom.us/hc/en-us/articles/360001299063-Zoom-Voice-Supported-Devices)<br>\n**Scopes:** `phone:read:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
    successDescription:
      '**HTTP Status Code:** `200` **OK**<br>\nCommon Area Phone details returned successfully.',
  })
  .input(z.object({ commonAreaPhoneId: z.string() }))
  .output(
    z.object({
      device_type: z
        .string()
        .meta({ description: 'Type of device (manufacturer name + model name).' })
        .exactOptional(),
      id: z
        .string()
        .meta({ description: 'Unique Identifier of the common area phone.' })
        .exactOptional(),
      mac_address: z
        .string()
        .meta({ description: ' Mac address or serial number.' })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'Display name of the common area phone.' })
        .exactOptional(),
      provision: z
        .object({
          sip_accounts: z
            .array(
              z.object({
                authorization_id: z
                  .string()
                  .meta({
                    description:
                      'Authorization ID of the SIP account provided in the provisioning process.',
                  })
                  .exactOptional(),
                outbound_proxy: z
                  .string()
                  .meta({ description: 'Outbound proxy provided in the provisioning process.' })
                  .exactOptional(),
                password: z
                  .string()
                  .meta({ description: 'Password entered during the  provisioning process. ' })
                  .exactOptional(),
                sip_domain: z
                  .string()
                  .meta({ description: 'SIP Domain provided in the provisioning process.<br> \n ' })
                  .exactOptional(),
                user_name: z
                  .string()
                  .meta({
                    description:
                      'User name of the SIP account provided in the provisioning process.',
                  })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                'SIP Account details registered during the device provisioning process. This object will only be returned if manual provisioning was used for the device.  ',
            })
            .exactOptional(),
          type: z
            .enum(['assisted', 'ztp', 'manual'])
            .meta({
              description:
                '[Provisioning type](https://support.zoom.us/hc/en-us/articles/360033223411). The value can be one of the following:\n\n* `ztp` : Zero touch provisioning.\n* `assisted`: Assisted provisioning.\n* `manual`: Manual provisioning. \n\n',
            })
            .exactOptional(),
          url: z
            .string()
            .meta({
              description:
                'Provisioning URL. This field will only be returned for devices that were provisioned via `assisted` provisioning type.',
            })
            .exactOptional(),
        })
        .meta({ description: 'Provisioning information of the common area phone.' })
        .exactOptional(),
      site: z
        .object({
          id: z
            .string()
            .meta({
              description:
                'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) to which the common area desk phone is assigned.',
            })
            .exactOptional(),
          name: z.string().meta({ description: 'Name of the site.' }).exactOptional(),
        })
        .exactOptional(),
      status: z
        .string()
        .meta({
          description: 'Status of the common area phone. It can be either `online` or `offline`.',
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePhoneCommonAreaPhonesCommonAreaPhoneId = os
  .route({
    method: 'DELETE',
    path: '/phone/common_area_phones/{commonAreaPhoneId}',
    tags: ['Common Area Phones'],
    summary: 'Delete a common area phone',
    description:
      "A common area phone can be provisioned by a Zoom account owner or a Zoom admin so that anyone in an organization can use it. For example, if your office has shared desks that don't belong to a specific employees, you could add a common area phone so that any person can use it.<br> Use this API to remove the [common area phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones) from Zoom Phone System in an account.<br><br>**Prerequisites:**<br>\n* Pro or a higher account with Zoom Phone license.\n* Account owner or admin permissions.\n* [Supported device](https://support.zoom.us/hc/en-us/articles/360001299063-Zoom-Voice-Supported-Devices)<br>\n**Scopes:** `phone:write:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
    successStatus: 204,
    successDescription:
      '**HTTP Status Code:** `204` **No Content**<br>\nCommon Area Phone deleted successfully.',
  })
  .input(z.object({ commonAreaPhoneId: z.string() }))
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPhoneCommonAreaPhonesCommonAreaPhoneId = os
  .route({
    method: 'PATCH',
    path: '/phone/common_area_phones/{commonAreaPhoneId}',
    tags: ['Common Area Phones'],
    summary: 'Update common area phone',
    description:
      "A common area phone can be provisioned by a Zoom account owner or a Zoom admin so that anyone in an organization can use it. For example, if your office has shared desks that don't belong to a specific employees, you could add a common area phone so that any person can use it.<br> Use this API to update details on a specific [common area phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones) in an account.<br><br>**Prerequisites:**<br>\n* Pro or a higher account with Zoom Phone license.\n* Account owner or admin permissions.\n* [Supported device](https://support.zoom.us/hc/en-us/articles/360001299063-Zoom-Voice-Supported-Devices)<br>\n**Scopes:** `phone:write:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
    successStatus: 204,
    successDescription:
      '**HTTP Status Code:** `204` **No Content**<br>\nCommon Area Phone information updated successfully.',
  })
  .input(
    z.object({
      commonAreaPhoneId: z.string(),
      display_name: z
        .string()
        .meta({ description: 'Display name of the common area phone.' })
        .exactOptional(),
      extension_number: z
        .int()
        .meta({
          description:
            'Extension number of the phone. If site code is enabled, provide short extension number instead.',
        })
        .exactOptional(),
      mac_address: z
        .string()
        .meta({
          description:
            ' Mac address or serial number of the device. Examples of supported format: "64-16-7f-37-90-92" or "64167f379092".',
        })
        .exactOptional(),
      site_id: z
        .string()
        .meta({
          description:
            'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) to which the common area desk phone is assigned.',
        })
        .exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPhoneCompanyNumber = os
  .route({
    method: 'PUT',
    path: '/phone/company_number',
    tags: ['Phone'],
    summary: 'Change main company number',
    description:
      "The [main company number](https://support.zoom.us/hc/en-us/articles/360028553691) can be used by external callers to reach your phone users (by dialing the main company number and the user's extension). It can also be used by phone users in your account as their caller ID while making calls.<br><br> Use this API to [change the main company number](https://support.zoom.us/hc/en-us/articles/360028553691#h_82414c34-9df2-428a-85a4-efcf7f9e0d72) of an account.<br><br>\n**Prerequisites:**<br>\n* Pro or higher account plan.\n* Account owner or admin permissions<br>\n**Scopes:** `phone:write:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
    successStatus: 204,
    successDescription:
      '**HTTP Status Code:** `204` **No Content**<br>\nMain company number updated successfully.',
  })
  .input(
    z.object({
      phone_number: z
        .string()
        .meta({
          description:
            'Provide either the unique identifier of the phone number (id) or the phone number itself in e164 format (e.g: +199955500123).',
        })
        .exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPhoneDevices = os
  .route({
    method: 'GET',
    path: '/phone/devices',
    tags: ['Phone Devices'],
    summary: 'List devices',
    description:
      'List all the [desk phone devices](https://support.zoom.us/hc/en-us/articles/360021119092) that are configured with Zoom Phone on an account. To view devices that have not yet been assigned to a user, set the value of the `type` query parameter as `unassigned` and to view devices that have been assigned, set the value as `assigned`.<br><br>\n**Scopes:** `phone:read:admin`\n <br>\n**Prerequisites:**<br>\n* Pro or a higher account with Zoom Phone license\n* Account owner or admin permissions<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
    successDescription: '**HTTP Status Code:** `200`<br>\nDevices listed successfully. ',
  })
  .input(
    z.object({
      type: z.enum(['assigned', 'unassigned']),
      next_page_token: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(300),
        )
        .default(30)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      devices: z
        .array(
          z.object({
            assignee: z
              .object({
                extension_number: z
                  .int()
                  .meta({ description: 'Extension number of the Zoom Phone used by the user.' })
                  .exactOptional(),
                id: z
                  .string()
                  .meta({
                    description: 'User ID of the user to whom the device has been assigned.',
                  })
                  .exactOptional(),
                name: z.string().meta({ description: 'Name of the user.' }).exactOptional(),
              })
              .exactOptional(),
            device_type: z
              .string()
              .meta({ description: 'Includes manufacturer name and the model name.' })
              .exactOptional(),
            display_name: z
              .string()
              .meta({ description: 'Display name of the device.' })
              .exactOptional(),
            id: z
              .string()
              .meta({ description: 'Device ID - Unique Identifier of the Device.' })
              .exactOptional(),
            mac_address: z
              .string()
              .meta({ description: 'MAC address or serial number of the device.' })
              .exactOptional(),
            site: z
              .object({
                id: z
                  .string()
                  .meta({
                    description:
                      'The [site](https://support.zoom.us/hc/en-us/articles/360020809672) of the phone user.',
                  })
                  .exactOptional(),
                name: z
                  .string()
                  .meta({
                    description:
                      'Name of the [site](https://support.zoom.us/hc/en-us/articles/360020809672).',
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            status: z
              .enum(['online', 'offline'])
              .meta({
                description: 'Status of the device. The value is either `online` or `offline`.',
              })
              .exactOptional(),
          }),
        )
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
        .meta({ description: 'The number of records returned with a single API call.' })
        .exactOptional(),
      total_records: z
        .string()
        .meta({ description: 'The total number of records found for the query across all pages.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPhoneDevices = os
  .route({
    method: 'POST',
    path: '/phone/devices',
    tags: ['Phone Devices'],
    summary: 'Add a device',
    description:
      'By default, all Zoom Phone users can make and receive calls using the Zoom desktop and mobile applications. Additionally, if a desk phone is required, use this API to [add a desk phone and assign it](https://support.zoom.us/hc/en-us/articles/360021119092#h_5ca07504-68a8-4c3d-ad0e-c1d3594436da) to a user.\n\n**Prerequisites:**<br>\n* Pro or a higher account with Zoom Phone license\n* Account owner or admin permissions\n* [Supported device](https://support.zoom.us/hc/en-us/articles/360001299063-Zoom-Voice-Supported-Devices)<br>\n**Scopes:** `phone:write:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
    successStatus: 201,
    successDescription: '**HTTP Status Code:** `201` **Created**<br>\nDevice added successfully.  ',
  })
  .input(
    z.object({
      assigned_to: z
        .string()
        .meta({
          description:
            'User ID or email address of the user to whom this device is to be assigned. The User ID and the email of the user can be retrieved using the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
        })
        .exactOptional(),
      display_name: z.string().max(255).meta({ description: 'Display name of the desk phone.' }),
      mac_address: z
        .string()
        .regex(/^([0-9A-Fa-f]{2}[:-]?){5}([0-9A-Fa-f]{2})$/)
        .meta({
          description:
            "The MAC address of the desk phone.<br> \nNote: If you're using a wireless phone, enter the wired MAC address, not the wireless MAC address.",
        }),
      model: z.string().max(50).meta({ description: 'Model name of the device.' }).exactOptional(),
      type: z
        .string()
        .max(50)
        .meta({ description: 'Manufacturer (brand) name of the device.' })
        .exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPhoneDevicesDeviceId = os
  .route({
    method: 'GET',
    path: '/phone/devices/{deviceId}',
    tags: ['Phone Devices'],
    summary: 'Get device details',
    description:
      'Get detailed information about a specific [desk phone device](https://support.zoom.us/hc/en-us/articles/360021119092).<br><br>\n**Prerequisites:**<br>\n* Pro or a higher account with Zoom Phone license\n* Account owner or admin permissions<br>\n**Scopes:** `phone:write:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
    successDescription:
      '**HTTP Status Code:** `200` **OK**<br>\nDevice information retrieved successfully.',
  })
  .input(z.object({ deviceId: z.string() }))
  .output(
    z.object({
      assignee: z
        .object({
          extension_number: z
            .int()
            .meta({ description: 'Extension number of the Zoom Phone used by the user.' })
            .exactOptional(),
          id: z
            .string()
            .meta({ description: 'User ID of the user to whom the device has been assigned.' })
            .exactOptional(),
          name: z.string().meta({ description: 'Name of the user.' }).exactOptional(),
        })
        .meta({ description: 'User to whom the device has been assigned.' })
        .exactOptional(),
      device_type: z
        .string()
        .meta({ description: 'Includes manufacturer name and the model name.' })
        .exactOptional(),
      display_name: z.string().meta({ description: 'Display name of the device.' }).exactOptional(),
      id: z
        .string()
        .meta({ description: 'Device ID - Unique Identifier of the Device.' })
        .exactOptional(),
      mac_address: z
        .string()
        .meta({ description: 'MAC address or serial number of the device.' })
        .exactOptional(),
      provision: z
        .object({
          sip_accounts: z
            .array(
              z.object({
                authorization_id: z
                  .string()
                  .meta({
                    description:
                      'Authorization ID of the SIP account provided in the provisioning process.',
                  })
                  .exactOptional(),
                outbound_proxy: z
                  .string()
                  .meta({ description: 'Outbound proxy provided in the provisioning process.' })
                  .exactOptional(),
                password: z
                  .string()
                  .meta({ description: 'Password entered during the  provisioning process. ' })
                  .exactOptional(),
                shared_line: z
                  .object({
                    alias: z.string().meta({ description: 'Alias.' }).exactOptional(),
                    line_subscription: z
                      .object({
                        display_name: z
                          .string()
                          .meta({ description: 'Display name.' })
                          .exactOptional(),
                        extension_number: z
                          .int()
                          .meta({ description: 'Extension number.' })
                          .exactOptional(),
                        phone_number: z
                          .string()
                          .meta({ description: 'Phone number.' })
                          .exactOptional(),
                      })
                      .meta({ description: 'Line subscription.' })
                      .exactOptional(),
                    outbound_caller_id: z
                      .string()
                      .meta({ description: 'Outbound caller ID.' })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'Return additional provisioning information with generic device SIP credentials.',
                  })
                  .exactOptional(),
                sip_domain: z
                  .string()
                  .meta({ description: 'SIP Domain provided in the provisioning process.<br> \n ' })
                  .exactOptional(),
                user_name: z
                  .string()
                  .meta({
                    description:
                      'User name of the SIP account provided in the provisioning process.',
                  })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                'SIP Account details registered during the device provisioning process. This object will only be returned if manual provisioning was used for the device.  ',
            })
            .exactOptional(),
          type: z
            .enum(['assisted', 'ztp', 'manual'])
            .meta({
              description:
                '[Provisioning type](https://support.zoom.us/hc/en-us/articles/360033223411). The value can be one of the following:\n\n* `ztp` : Zero touch provisioning.\n* `assisted`: Assisted provisioning.\n* `manual`: Manual provisioning. \n\n',
            })
            .exactOptional(),
          url: z
            .string()
            .meta({
              description:
                'Provisioning URL. This field will only be returned for devices that were provisioned via `assisted` provisioning type.',
            })
            .exactOptional(),
        })
        .meta({ description: 'Provisioning information of a device.' })
        .exactOptional(),
      site: z
        .object({
          id: z
            .string()
            .meta({
              description:
                'The [site](https://support.zoom.us/hc/en-us/articles/360020809672) of the phone user.',
            })
            .exactOptional(),
          name: z
            .string()
            .meta({
              description:
                'Name of the [site](https://support.zoom.us/hc/en-us/articles/360020809672).',
            })
            .exactOptional(),
        })
        .exactOptional(),
      status: z
        .enum(['online', 'offline'])
        .meta({ description: 'Status of the device. The value is either `online` or `offline`.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePhoneDevicesDeviceId = os
  .route({
    method: 'DELETE',
    path: '/phone/devices/{deviceId}',
    tags: ['Phone Devices'],
    summary: 'Delete a device',
    description:
      'Remove a [desk phone device](https://support.zoom.us/hc/en-us/articles/360021119092) from the Zoom Phone System Management.<br><br>\n**Prerequisites:**<br>\n* Pro or a higher account with Zoom Phone license\n* Account owner or admin permissions\n* Device must not have been assigned to a user.<br>\n**Scopes:** `phone:write:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
    successStatus: 204,
    successDescription:
      '**HTTP Status Code:** `204` **No Content**<br>\nDevice deleted successfully.',
  })
  .input(z.object({ deviceId: z.string() }))
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPhoneDevicesDeviceId = os
  .route({
    method: 'PATCH',
    path: '/phone/devices/{deviceId}',
    tags: ['Phone Devices'],
    summary: 'Update a device',
    description:
      'Update information of a [desk phone device](https://support.zoom.us/hc/en-us/articles/360021119092).<br><br>\n**Prerequisites:**<br>\n* Pro or a higher account with Zoom Phone license\n* Account owner or admin permissions<br>\n**Scopes:** `phone:write:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
    successStatus: 204,
    successDescription:
      '**HTTP Status Code:** `204` **No Content**<br>\nDevice updated successfully.',
  })
  .input(
    z.object({
      deviceId: z.string(),
      assigned_to: z
        .string()
        .meta({
          description:
            'User ID or email address of the user to whom this device is to be assigned. The User ID and the email of the user can be retrieved using the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
        })
        .exactOptional(),
      display_name: z
        .string()
        .max(255)
        .meta({ description: 'Display name of the desk phone.' })
        .exactOptional(),
      mac_address: z
        .string()
        .regex(/^([0-9A-Fa-f]{2}[:-]?){5}([0-9A-Fa-f]{2})$/)
        .meta({
          description:
            "The MAC address of the desk phone.<br> \nNote: If you're using a wireless phone, enter the wired MAC address, not the wireless MAC address.",
        })
        .exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPhoneMetricsCallLogs = os
  .route({
    method: 'GET',
    path: '/phone/metrics/call_logs',
    tags: ['Dashboards'],
    summary: 'List call logs',
    description:
      'Call logs provide a record of all incoming and outgoing calls over Zoom Phone in an account. \n\nUse this API to list monthly call logs metrics. You can use query parameters to filter the response by date, site and MOS(Mean Opinion Score) of the call. \n\n**Prerequisites:**\n* Business, or Education account\n* Zoom Phone license <br><br>\n\n**Scopes:** `phone:read:admin`, `phone:write:admin`<br>\n**Rate Limit Label:** `Heavy`',
  })
  .input(
    z.object({
      from: z.string().exactOptional(),
      to: z.string().exactOptional(),
      site_id: z.string().exactOptional(),
      quality_type: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(100),
        )
        .default(30)
        .exactOptional(),
      next_page_token: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      call_logs: z
        .array(
          z.object({
            call_id: z
              .string()
              .meta({ description: 'Unique identifier of the phone call.' })
              .exactOptional(),
            callee: z
              .object({
                codec: z.string().meta({ description: 'Audio codec.' }).exactOptional(),
                device_type: z.string().meta({ description: 'Device type.' }).exactOptional(),
                extension_number: z
                  .string()
                  .meta({ description: 'Full extension number of the callee.' })
                  .exactOptional(),
                headset: z
                  .string()
                  .meta({ description: 'Headset used for the call by the callee.' })
                  .exactOptional(),
                isp: z.string().meta({ description: 'ISP.' }).exactOptional(),
                microphone: z
                  .string()
                  .meta({ description: 'Microphone used for the call by the callee.' })
                  .exactOptional(),
                phone_number: z
                  .string()
                  .meta({ description: 'Phone number of the callee in E164 format.' })
                  .exactOptional(),
                site_id: z
                  .string()
                  .meta({
                    description:
                      'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites).',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Callee object contains information of the calee.' })
              .exactOptional(),
            caller: z
              .object({
                codec: z.string().meta({ description: 'Audio codec.' }).exactOptional(),
                device_type: z.string().meta({ description: 'Device type.' }).exactOptional(),
                extension_number: z
                  .string()
                  .meta({ description: 'Full extension number of the caller.' })
                  .exactOptional(),
                headset: z
                  .string()
                  .meta({ description: 'Headset used for the call by the caller.' })
                  .exactOptional(),
                isp: z.string().meta({ description: 'ISP.' }).exactOptional(),
                microphone: z
                  .string()
                  .meta({ description: 'Microphone used for the call by the caller.' })
                  .exactOptional(),
                phone_number: z
                  .string()
                  .meta({ description: 'Phone number of the caller in E164 format.' })
                  .exactOptional(),
                site_id: z
                  .string()
                  .meta({
                    description:
                      'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites).',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Caller object contains information of the caller.' })
              .exactOptional(),
            date_time: z
              .string()
              .meta({ description: 'Date and time at which the call started.' })
              .exactOptional(),
            direction: z
              .string()
              .meta({
                description:
                  'Direction of the call. The value of this field can be either `internal` or `outbound`.',
              })
              .exactOptional(),
            duration: z
              .int()
              .meta({ description: 'Duration of the call in seconds.' })
              .exactOptional(),
            mos: z
              .string()
              .meta({
                description:
                  'Zoom uses Mean Opinion Score (MOS) as the main measurement to report on voice quality. MOS measures voice quality on a scale of 1 to 5. A score of 1 indicates unacceptable voice quality for all users. A score of 5 is the best voice quality.',
              })
              .exactOptional(),
          }),
        )
        .meta({ description: 'Call logs.' })
        .exactOptional(),
      from: z
        .string()
        .meta({ description: 'Start date for the report in `yyyy-mm-dd` format.' })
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
        .meta({ description: 'The number of records returned within a single call.' })
        .exactOptional(),
      to: z
        .string()
        .meta({ description: 'End date for the report in `yyyy-mm-dd` format.' })
        .exactOptional(),
      total_records: z
        .int()
        .meta({ description: 'The total number of records available across all pages.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPhoneMetricsCallLogsCallIdQos = os
  .route({
    method: 'GET',
    path: '/phone/metrics/call_logs/{callId}/qos',
    tags: ['Dashboards'],
    summary: 'Get call QoS',
    description:
      'Get call quality of service(QoS) data for a call made or received by a Zoom phone user in the account. \n\n**Prerequisites:**\n* Business, or Education account\n* Zoom Phone license <br><br>\n**Scopes:** `phone:read:admin`, `phone:write:admin`<br>\n**Rate Limit Label:** `Light`',
  })
  .input(z.object({ callId: z.string() }))
  .output(
    z.object({
      call_id: z
        .string()
        .meta({ description: 'Unique identifier of the phone call.' })
        .exactOptional(),
      callee_qos: z
        .object({
          receiving: z
            .array(
              z.object({
                date_time: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Date and time at which the QoS was received.' })
                  .exactOptional(),
                qos: z
                  .object({
                    avg_loss: z
                      .string()
                      .meta({
                        description:
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination.',
                      })
                      .exactOptional(),
                    bitrate: z
                      .string()
                      .meta({
                        description:
                          'The number of bits per second in kbps that can be transmitted along a digital network.',
                      })
                      .exactOptional(),
                    jitter: z
                      .string()
                      .meta({
                        description:
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds.',
                      })
                      .exactOptional(),
                    max_loss: z
                      .string()
                      .meta({
                        description:
                          'The max amount of packet loss, i.e., the max percentage of packets that fail to arrive at their destination.',
                      })
                      .exactOptional(),
                    mos: z
                      .string()
                      .meta({
                        description:
                          'Mean Opinion Score(MOS) measures voice quality on a scale of 1 to 5. A MOS greater than or equal to 3.5 means good quality, while below 3.5 means poor quality.',
                      })
                      .exactOptional(),
                    network_delay: z
                      .string()
                      .meta({
                        description:
                          'The amount of time(in milliseconds) it takes for a VoIP packet to travel from one point to another.',
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'QoS received by the callee.' })
            .exactOptional(),
          sending: z
            .array(
              z.object({
                date_time: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Date and time at which the QoS was delivered.' })
                  .exactOptional(),
                qos: z
                  .object({
                    avg_loss: z
                      .string()
                      .meta({
                        description:
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination.',
                      })
                      .exactOptional(),
                    bitrate: z
                      .string()
                      .meta({
                        description:
                          'The number of bits per second expressed in kbps that can be transmitted along a digital network.',
                      })
                      .exactOptional(),
                    jitter: z
                      .string()
                      .meta({
                        description:
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds.',
                      })
                      .exactOptional(),
                    max_loss: z
                      .string()
                      .meta({
                        description:
                          'The max amount of packet loss, i.e., the max percentage of packets that fail to arrive at their destination.',
                      })
                      .exactOptional(),
                    mos: z
                      .string()
                      .meta({
                        description:
                          'Mean Opinion Score(MOS) measures voice quality on a scale of 1 to 5. A MOS greater than or equal to 3.5 means good quality, while below 3.5 means poor quality.',
                      })
                      .exactOptional(),
                    network_delay: z
                      .string()
                      .meta({
                        description:
                          'The amount of time(in milliseconds) it takes for a VoIP packet to travel from one point to another.',
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'QoS sent by the callee.' })
            .exactOptional(),
        })
        .exactOptional(),
      caller_qos: z
        .object({
          receiving: z
            .array(
              z.object({
                date_time: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Date and time at which the QoS was received.' })
                  .exactOptional(),
                qos: z
                  .object({
                    avg_loss: z
                      .string()
                      .meta({
                        description:
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination.',
                      })
                      .exactOptional(),
                    bitrate: z
                      .string()
                      .meta({
                        description:
                          'The number of bits per second in kbps that can be transmitted along a digital network.',
                      })
                      .exactOptional(),
                    jitter: z
                      .string()
                      .meta({
                        description:
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds.',
                      })
                      .exactOptional(),
                    max_loss: z
                      .string()
                      .meta({
                        description:
                          'The max amount of packet loss, i.e., the max percentage of packets that fail to arrive at their destination.',
                      })
                      .exactOptional(),
                    mos: z
                      .string()
                      .meta({
                        description:
                          'Mean Opinion Score(MOS) measures voice quality on a scale of 1 to 5. A MOS greater than or equal to 3.5 means good quality, while below 3.5 means poor quality.',
                      })
                      .exactOptional(),
                    network_delay: z
                      .string()
                      .meta({
                        description:
                          'The amount of time(in milliseconds) it takes for a VoIP packet to travel from one point to another.',
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'QoS received by the caller.' })
            .exactOptional(),
          sending: z
            .array(
              z.object({
                date_time: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Date and time at which the QoS was delivered.' })
                  .exactOptional(),
                qos: z
                  .object({
                    avg_loss: z
                      .string()
                      .meta({
                        description:
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination.',
                      })
                      .exactOptional(),
                    bitrate: z
                      .string()
                      .meta({
                        description:
                          'The number of bits per second in kbps that can be transmitted along a digital network.',
                      })
                      .exactOptional(),
                    jitter: z
                      .string()
                      .meta({
                        description:
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds.',
                      })
                      .exactOptional(),
                    max_loss: z
                      .string()
                      .meta({
                        description:
                          'The max amount of packet loss, i.e., the max percentage of packets that fail to arrive at their destination.',
                      })
                      .exactOptional(),
                    mos: z
                      .string()
                      .meta({
                        description:
                          'Mean Opinion Score(MOS) measures voice quality on a scale of 1 to 5. A MOS greater than or equal to 3.5 means good quality, while below 3.5 means poor quality.',
                      })
                      .exactOptional(),
                    network_delay: z
                      .string()
                      .meta({
                        description:
                          'The amount of time(in milliseconds) it takes for a VoIP packet to travel from one point to another.',
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'QoS sent by the caller.' })
            .exactOptional(),
        })
        .meta({
          description:
            'Quality of Service object that represents the call quality data of the caller.',
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPhoneMetricsCallLogsCallId = os
  .route({
    method: 'GET',
    path: '/phone/metrics/call_logs/{call_id}',
    tags: ['Dashboards'],
    summary: 'Get call details from call log',
    description:
      'Call logs provide a record of all incoming and outgoing calls over Zoom Phone in an account. \n\nUse this API to list call log details of a specific call. \n\n**Prerequisites:**\n* Business, or Education account\n* Zoom Phone license <br><br>\n\n**Scopes:** `phone:read:admin`, `phone:write:admin`<br>\n**Rate Limit Label:** `Light`\n',
  })
  .input(z.object({ call_id: z.string() }))
  .output(
    z.object({
      call_id: z
        .string()
        .meta({ description: 'Unique identifier of the phone call.' })
        .exactOptional(),
      callee: z
        .object({
          codec: z.string().meta({ description: 'Audio codec.' }).exactOptional(),
          device_type: z.string().meta({ description: 'Device type.' }).exactOptional(),
          extension_number: z
            .string()
            .meta({ description: 'Full extension number of the callee.' })
            .exactOptional(),
          headset: z
            .string()
            .meta({ description: 'Headset used for the call by the callee.' })
            .exactOptional(),
          isp: z.string().meta({ description: 'ISP.' }).exactOptional(),
          microphone: z
            .string()
            .meta({ description: 'Microphone used for the call by the callee.' })
            .exactOptional(),
          phone_number: z
            .string()
            .meta({ description: 'Phone number of the callee in E164 format.' })
            .exactOptional(),
          site_id: z
            .string()
            .meta({
              description:
                'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites).',
            })
            .exactOptional(),
        })
        .meta({ description: 'Callee object contains information of the calee.' })
        .exactOptional(),
      caller: z
        .object({
          codec: z.string().meta({ description: 'Audio codec.' }).exactOptional(),
          device_type: z.string().meta({ description: 'Device type.' }).exactOptional(),
          extension_number: z
            .string()
            .meta({ description: 'Full extension number of the caller.' })
            .exactOptional(),
          headset: z
            .string()
            .meta({ description: 'Headset used for the call by the caller.' })
            .exactOptional(),
          isp: z.string().meta({ description: 'ISP.' }).exactOptional(),
          microphone: z
            .string()
            .meta({ description: 'Microphone used for the call by the caller.' })
            .exactOptional(),
          phone_number: z
            .string()
            .meta({ description: 'Phone number of the caller in E164 format.' })
            .exactOptional(),
          site_id: z
            .string()
            .meta({
              description:
                'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites).',
            })
            .exactOptional(),
        })
        .meta({ description: 'Caller object contains information of the caller.' })
        .exactOptional(),
      date_time: z
        .string()
        .meta({ description: 'Date and time at which the call started.' })
        .exactOptional(),
      direction: z
        .string()
        .meta({
          description:
            'Direction of the call. The value of this field can be either `internal` or `outbound`.',
        })
        .exactOptional(),
      duration: z.int().meta({ description: 'Duration of the call in seconds.' }).exactOptional(),
      mos: z
        .string()
        .meta({
          description:
            'Zoom uses Mean Opinion Score (MOS) as the main measurement to report on voice quality. MOS measures voice quality on a scale of 1 to 5. A score of 1 indicates unacceptable voice quality for all users. A score of 5 is the best voice quality.',
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPhoneNumbers = os
  .route({
    method: 'GET',
    path: '/phone/numbers',
    tags: ['Phone'],
    summary: 'List phone numbers',
    description:
      'A Zoom account owner or admin can purchase phone numbers and assign them to Zoom phone users. Use this API to list all Zoom Phone numbers in a Zoom account. You can filter the response based on your needs by using query parameters.\n\n**Prerequisites:**<br>\n* Pro or higher plan with Zoom phone license<br>\n**Scope:** `phone:read:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
    successDescription:
      '**HTTP Status Code:** `200` **OK**<br>\nPhone numbers listed successfully.',
  })
  .input(
    z.object({
      next_page_token: z.string().exactOptional(),
      type: z.enum(['assigned', 'unassigned', 'all']).exactOptional(),
      extension_type: z
        .enum(['user', 'callQueue', 'autoReceptionist', 'commonAreaPhone'])
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(100),
        )
        .default(30)
        .exactOptional(),
      number_type: z.enum(['toll', 'tollfree']).exactOptional(),
      pending_numbers: z.stringbool().exactOptional(),
      site_id: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      next_page_token: z
        .string()
        .meta({
          description:
            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.)',
        })
        .exactOptional(),
      page_size: z
        .int()
        .meta({ description: 'The number of records returned within a single API call.' })
        .exactOptional(),
      phone_numbers: z
        .array(
          z.object({
            assignee: z
              .object({
                extension_number: z
                  .int()
                  .meta({ description: 'Extension number of the Phone.' })
                  .exactOptional(),
                id: z
                  .string()
                  .meta({
                    description:
                      'Unique Identifier of the user to whom the number has been assigned.',
                  })
                  .exactOptional(),
                name: z
                  .string()
                  .meta({ description: 'Name of the user to whom the number has been assigned.' })
                  .exactOptional(),
                type: z
                  .enum(['user', 'callQueue', 'autoReceptionist', 'commonAreaPhone'])
                  .meta({
                    description:
                      'Indicates who the phone number belongs to.<br>\n`user`: Number has been assigned to an existing phone user allowing them to receive calls through their extension number or direct phone number.<br> `callQueue`: Phone number has been assigned to a [call queue](https://support.zoom.us/hc/en-us/articles/360021524831-Managing-Call-Queues).<br> `commonAreaPhone`: Phone number has been assigned to a [ provisioned common area desk phone](https://support.zoom.us/hc/en-us/articles/360021119092-Provisioning-Phones-and-Devices).\n`autoReceptionist`: Phone number has been assigned to an [auto receptionist](https://support.zoom.us/hc/en-us/articles/360021121312-Managing-Auto-Receptionists-and-Integrated-Voice-Response-IVR-).<br>',
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            capability: z
              .array(z.string())
              .meta({
                description:
                  'The capability for the phone number, whether it can take incoming calls, make outgoing calls, or both. Values include `incoming`, `outgoing`, or both of these values.',
              })
              .exactOptional(),
            carrier: z
              .object({
                code: z.string().meta({ description: 'The carrier code.' }).exactOptional(),
                name: z
                  .string()
                  .meta({
                    description: 'Name of the carrier to which the phone number is assigned.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Displayed when the `type` request parameter is `byoc`.' })
              .exactOptional(),
            display_name: z
              .string()
              .meta({ description: 'The display name for the phone number.' })
              .exactOptional(),
            id: z
              .string()
              .meta({ description: 'Unique Identifier of the Phone Number.' })
              .exactOptional(),
            location: z
              .string()
              .meta({
                description:
                  'Location (city, state and country) where the Phone number is assigned.',
              })
              .exactOptional(),
            number: z
              .string()
              .meta({ description: 'Phone number in E164 format.' })
              .exactOptional(),
            number_type: z
              .enum(['toll', 'tollfree'])
              .meta({
                description:
                  'The type of number. Values can be one of the following:<br>\n`toll`, `tollfree`',
              })
              .exactOptional(),
            sip_group: z
              .object({
                id: z
                  .string()
                  .meta({
                    description:
                      'The ID of the SIP group. See the **Creating SIP groups** section in [Creating a shared directory of external contacts](https://support.zoom.us/hc/en-us/articles/360037050092-Creating-a-shared-directory-of-external-contacts) for details.',
                  })
                  .exactOptional(),
                name: z
                  .string()
                  .meta({
                    description: 'Name of the SIP group for which the phone number is assigned.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Displayed when the `type` request parameter is `byoc`.' })
              .exactOptional(),
            site: z
              .object({
                id: z
                  .string()
                  .meta({
                    description:
                      'Target [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) in which the phone number was assigned. Sites allow you to organize the phone users in your organization. For example, you sites could be created based on different office locations.',
                  })
                  .exactOptional(),
                name: z
                  .string()
                  .meta({ description: 'Name of the site where the phone number is assigned.' })
                  .exactOptional(),
              })
              .exactOptional(),
            source: z
              .enum(['internal', 'external'])
              .meta({ description: 'Source of phone number.' })
              .exactOptional(),
            status: z
              .enum(['pending', 'available'])
              .meta({ description: 'Status of the number.' })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      total_records: z
        .int()
        .meta({ description: 'The total number of records returned.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPhoneNumbersNumberId = os
  .route({
    method: 'GET',
    path: '/phone/numbers/{numberId}',
    tags: ['Phone'],
    summary: 'Get phone number details',
    description:
      'A Zoom account owner or admin can purchase phone numbers and assign them to Zoom phone users. Use this API to get details on a specific Phone number in a Zoom account.<br><br>\n**Prerequisites:**<br>\n* Pro or higher plan with Zoom phone license<br>\n**Scope:** `phone:read:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
    successDescription:
      '**HTTP Status Code:** `200` **OK**<br>\nPhone number details retrieved successfully.',
  })
  .input(z.object({ numberId: z.string() }))
  .output(
    z.object({
      assignee: z
        .object({
          extension_number: z
            .int()
            .meta({ description: 'Extension number of the Phone.' })
            .exactOptional(),
          id: z
            .string()
            .meta({
              description: 'Unique Identifier of the user to whom the number has been assigned.',
            })
            .exactOptional(),
          name: z
            .string()
            .meta({ description: 'Name of the user to whom the number has been assigned.' })
            .exactOptional(),
          type: z
            .enum(['user', 'callQueue', 'autoReceptionist', 'commonAreaPhone'])
            .meta({
              description:
                'Indicates who the phone number belongs to.<br>\n`user`: Number has been assigned to an existing phone user allowing them to receive calls through their extension number or direct phone number.<br> `callQueue`: Phone number has been assigned to a [call queue](https://support.zoom.us/hc/en-us/articles/360021524831-Managing-Call-Queues).<br> `commonAreaPhone`: Phone number has been assigned to a [ provisioned common area desk phone](https://support.zoom.us/hc/en-us/articles/360021119092-Provisioning-Phones-and-Devices).<br>\n`autoReceptionist`: Phone number has been assigned to an [auto receptionist](https://support.zoom.us/hc/en-us/articles/360021121312-Managing-Auto-Receptionists-and-Integrated-Voice-Response-IVR-).<br>',
            })
            .exactOptional(),
        })
        .exactOptional(),
      capability: z
        .array(z.string())
        .meta({
          description:
            'The capability for the phone number, whether it can take incoming calls, make outgoing calls, or both. Values include `incoming`, `outgoing`, or both of these values.',
        })
        .exactOptional(),
      display_name: z
        .string()
        .meta({ description: 'The display name for the phone number.' })
        .exactOptional(),
      id: z
        .string()
        .meta({ description: 'Unique Identifier of the Phone Number.' })
        .exactOptional(),
      location: z
        .string()
        .meta({
          description: 'Location (city, state and country) where the Phone number is assigned.',
        })
        .exactOptional(),
      number: z.string().meta({ description: 'Phone number in E164 format.' }).exactOptional(),
      number_type: z
        .enum(['toll', 'tollfree'])
        .meta({
          description:
            'The type of number. Values can be one of the following:<br>\n`toll`, `tollfree`',
        })
        .exactOptional(),
      site: z
        .object({
          id: z
            .string()
            .meta({
              description:
                'Target [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) in which the phone number was assigned. Sites allow you to organize the phone users in your organization. For example, you sites could be created based on different office locations.',
            })
            .exactOptional(),
          name: z
            .string()
            .meta({ description: 'Name of the site where the phone number is assigned.' })
            .exactOptional(),
        })
        .exactOptional(),
      source: z
        .enum(['internal', 'external'])
        .meta({ description: 'Source of phone number.' })
        .exactOptional(),
      status: z
        .enum(['pending', 'available'])
        .meta({ description: 'Status of the number.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPhoneNumbersNumberId = os
  .route({
    method: 'PATCH',
    path: '/phone/numbers/{numberId}',
    tags: ['Phone'],
    summary: 'Update phone number details',
    description:
      'Update phone number details.\n\n**Scopes:**\n* `phone:write` `phone:write:admin`\n* `phone:master`\n\n**Prerequisite:**\n* Paid account\n\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
    successStatus: 204,
    successDescription: '**HTTP Status Code:** `204`<br>\nNo Content',
  })
  .input(
    z.object({
      numberId: z.string(),
      capability: z
        .array(z.string())
        .meta({
          description:
            'Phone number capability. Values: `outgoing` or `incoming`. Add one or both.',
        })
        .exactOptional(),
      display_name: z.string().meta({ description: 'Phone number display name.' }).exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPhoneRecordings = os
  .route({
    method: 'GET',
    path: '/phone/recordings',
    tags: ['Phone'],
    summary: 'Get call recordings',
    description:
      'List [call recordings](https://support.zoom.us/hc/en-us/articles/360038521091-Accessing-and-sharing-call-recordings) of an account.<br>\n\n**Scopes:**<br>\n* `phone:read:admin` `phone:write:admin`\n\n**Prerequisties:** <br>\n* Pro or higher account with Zoom Phone license.\n* Account owner or admin privileges.\n\n',
    successDescription: '**HTTP Status Code** `200`<br>\nOK.',
  })
  .input(
    z.object({
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      next_page_token: z.string().exactOptional(),
      from: z.string().exactOptional(),
      to: z.string().exactOptional(),
      owner_type: z.string().default('all').exactOptional(),
      recording_type: z.string().exactOptional(),
      site_id: z.string().default('All sites').exactOptional(),
    }),
  )
  .output(
    z.object({
      next_page_token: z
        .string()
        .meta({ description: 'The current page number of returned records.' })
        .exactOptional(),
      page_size: z
        .int()
        .meta({
          description:
            'The number of records returned within a single API call. The default is **30**, and the maximum is **100**.',
        })
        .exactOptional(),
      recordings: z
        .array(
          z.object({
            callee_name: z
              .string()
              .meta({ description: 'The contact name of the callee.' })
              .exactOptional(),
            callee_number: z
              .string()
              .meta({ description: 'The phone number of the callee.' })
              .exactOptional(),
            callee_number_type: z
              .union([z.literal(1), z.literal(2)])
              .meta({
                description:
                  "Specifies the callee' number type.<br>\n`1` - internal<br>\n`2` - external<br>",
              })
              .exactOptional(),
            caller_name: z
              .string()
              .meta({ description: 'The contact name of the caller.' })
              .exactOptional(),
            caller_number: z
              .string()
              .meta({ description: 'The phone number associated to the caller.' })
              .exactOptional(),
            caller_number_type: z
              .union([z.literal(1), z.literal(2)])
              .meta({
                description:
                  'Specifies the type of the caller number.<br>\n\n`1` - internal<br>\n`2` - external<br>',
              })
              .exactOptional(),
            date_time: z.iso
              .datetime({ offset: true })
              .meta({ description: 'The date and time when the recording was received.' })
              .exactOptional(),
            direction: z
              .enum(['inbound', 'outbound'])
              .meta({ description: 'The direction of the call. Values: `inbound` or `outbound`.' })
              .exactOptional(),
            download_url: z
              .string()
              .meta({ description: 'The download URL for the recording.' })
              .exactOptional(),
            duration: z
              .int()
              .meta({ description: 'The duration of the recording.' })
              .exactOptional(),
            id: z
              .string()
              .meta({ description: 'Unique identifier of the recording.' })
              .exactOptional(),
            owner: z
              .object({
                extension_number: z
                  .string()
                  .meta({ description: 'The extension number associated to the call number.' })
                  .exactOptional(),
                id: z.string().meta({ description: "The owner's ID." }).exactOptional(),
                name: z.string().meta({ description: 'Name of the owner.' }).exactOptional(),
                type: z
                  .enum(['user', 'call queue'])
                  .meta({ description: 'The owner type: `user` or `call queue`.' })
                  .exactOptional(),
              })
              .meta({ description: 'The owner of the recording.' })
              .exactOptional(),
            recording_type: z
              .string()
              .meta({
                description:
                  'The recording type. The allowed values are `OnDemand` or `Automatic`.',
              })
              .exactOptional(),
            site: z
              .object({
                id: z.string().meta({ description: 'The site ID.' }).exactOptional(),
                name: z.string().meta({ description: 'The site name.' }).exactOptional(),
              })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      total_records: z
        .int()
        .meta({ description: 'Total number of records returned.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPhoneReportsOperationlogs = os
  .route({
    method: 'GET',
    path: '/phone/reports/operationlogs',
    tags: ['Phone Reports'],
    summary: 'Get operation logs report',
    description:
      'The **Phone System operation logs report** allows account owners and admins to view monthly Zoom phone related admin operation details. \n\nUse this API to retrieve the **Phone System Operation Logs Report**. Account owners and admins can also access this information by logging into their Zoom accounts and navigating to [Phone System Operation Logs](https://zoom.us/pbx/page/report/operations#/report/operation-logs).<br><br> **Scopes:** `phone:read:admin`, `phone:write:admin` <br> **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n<br> **Prerequisites:** <br>\n* Account must be enrollled in Pro or a higher plan\n* Account must be enrolled in a [Zoom Phone](https://zoom.us/pricing/zoom-phone) plan\n\n',
    successDescription: '**HTTP Status Code:** `200`<br>\nReport returned.',
  })
  .input(
    z.object({
      from: z.string().exactOptional(),
      to: z.string().exactOptional(),
      category_type: z.string().default('all').exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(300),
        )
        .default(30)
        .exactOptional(),
      next_page_token: z.string().exactOptional(),
    }),
  )
  .output(
    z.intersection(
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
      z.object({
        operation_logs: z
          .array(
            z.object({
              action: z
                .string()
                .meta({ description: 'Action that was performed.' })
                .exactOptional(),
              category_type: z
                .string()
                .meta({ description: 'Category type of the operation.' })
                .exactOptional(),
              operation_detail: z
                .string()
                .meta({ description: 'Operation detail.' })
                .exactOptional(),
              operator: z
                .string()
                .meta({ description: 'The user who performed the operation.' })
                .exactOptional(),
              time: z.iso
                .datetime({ offset: true })
                .meta({ description: 'The time at which the operation was performed.' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Array of operation log objects' })
          .exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPhoneSettingTemplates = os
  .route({
    method: 'GET',
    path: '/phone/setting_templates',
    tags: ['Phone'],
    summary: 'List setting templates',
    description:
      'This API lets you retrieve a list of all the phone template settings previously created. \n<br>\n**Scope**:<br>\n* `phone:read:admin` or `phone:read`\n<br>**Prerequisites**: <br>\n1. Business or enterprise Account\n2. A Zoom Phone license\n\n<br>**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n',
    successDescription: '**HTTP Status Code:** `200`<br>\nOK',
  })
  .input(
    z.object({
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(300),
        )
        .default(30)
        .exactOptional(),
      next_page_token: z.string().exactOptional(),
      site_id: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      next_page_token: z
        .string()
        .meta({
          description:
            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes',
        })
        .exactOptional(),
      page_size: z
        .int()
        .meta({
          description:
            'The number of records returned within a single API call. The default is **30** and the maximum is **300**.',
        })
        .exactOptional(),
      templates: z
        .array(
          z.object({
            description: z.string().meta({ description: 'Template description.' }).exactOptional(),
            id: z
              .string()
              .meta({ description: 'Unique identifier of the template.' })
              .exactOptional(),
            name: z.string().meta({ description: 'Template name.' }).exactOptional(),
            type: z
              .enum(['user', 'group', 'autReceptionist', 'commonArea', 'zr', 'interop'])
              .meta({
                description:
                  'Template type.<br>\nThe value of this field can be one of the following:<br>\n* `user`<br>\n* `group`<br>\n* `autReceptionist`<br>\n* `commonArea`<br>\n* `zr`<br>\n* `interop`<br>',
              })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      total_records: z
        .int()
        .meta({ description: 'The total number of records returned.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPhoneSettingTemplates = os
  .route({
    method: 'POST',
    path: '/phone/setting_templates',
    tags: ['Phone'],
    summary: 'Add a setting template',
    description:
      'This API lets you create a Zoom Phone setting template for an account. Template type includes **User**, **Auto Receptionist**, or **Call Queue**. Settings include profile, policy and user settings. After creating a phone template, the settings defined via this request will become the default settings for an account.\n<br><br>\n**Scope**: \n* `phone:write:admin` `phone:write`\n\n\n**Prerequisites**:\n1. Business or enterprise Zoom account\n2. A Zoom Phone license\n\n<br>**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n\n<br>',
    successStatus: 201,
    successDescription: '**HTTP Status Code:** `201`<br>\nCreated Successfully.',
  })
  .input(
    z.object({
      description: z
        .string()
        .meta({ description: 'A description of the template.' })
        .exactOptional(),
      name: z.string().meta({ description: 'The name of the template.' }),
      site_id: z
        .string()
        .meta({
          description:
            'Unique identifier of the site. Required only when multiple sites are enabled. See [Managing multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) for details.',
        })
        .exactOptional(),
      type: z
        .enum(['user', 'group', 'autoReceptionist', 'commonarea', 'interop'])
        .meta({
          description:
            'The type of template. Values include `user`, `group`, `autoReceptionist`, `commonarea`, or `interop`.',
        }),
    }),
  )
  .output(
    z.object({
      description: z.string().meta({ description: 'Template description.' }).exactOptional(),
      id: z.string().meta({ description: 'Template ID.' }).exactOptional(),
      name: z.string().meta({ description: 'Template name.' }).exactOptional(),
      type: z
        .string()
        .meta({
          description:
            'The type of template. Values include: `user`, `group`, `autoReceptionist`, `commonArea`, `zr`, or `interop`.',
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPhoneSettingTemplatesTemplateId = os
  .route({
    method: 'GET',
    path: '/phone/setting_templates/{templateId}',
    tags: ['Phone'],
    summary: 'Get setting template details',
    description:
      'This API lets you retrieve a specific account phone template previously created. <br>\n\n**Scope**: <br>\n* `phone:write:admin` or `phone:write`\n\n**Prerequisites**: <br>\n1. Business or Enterprise Account\n2. A Zoom Phone license\n<br>**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n',
    successDescription: '**HTTP Status Code:** `200`<br>\nOK',
  })
  .input(z.object({ templateId: z.string(), custom_query_fields: z.string().exactOptional() }))
  .output(
    z.object({
      description: z
        .string()
        .meta({ description: 'The description of the template.' })
        .exactOptional(),
      id: z.string().meta({ description: 'Specify the template ID.' }).exactOptional(),
      name: z.string().meta({ description: 'Specify the name of the template.' }).exactOptional(),
      policy: z
        .object({
          ad_hoc_call_recording: z
            .object({
              enable: z
                .boolean()
                .meta({
                  description: 'Allow current extension to record and save calls in the cloud.',
                })
                .exactOptional(),
              recording_start_prompt: z
                .boolean()
                .meta({
                  description: 'Play a prompt to call participants when the recording has started.',
                })
                .exactOptional(),
              recording_transcription: z
                .boolean()
                .meta({ description: 'Allow call recording transcription.' })
                .exactOptional(),
            })
            .exactOptional(),
          auto_call_recording: z
            .object({
              enable: z
                .boolean()
                .meta({ description: 'Enable automatic call recording.' })
                .exactOptional(),
              recording_calls: z
                .string()
                .meta({ description: 'Values: inbound, outbound, both.' })
                .exactOptional(),
              recording_start_prompt: z
                .boolean()
                .meta({
                  description: 'Play a prompt to call participants when the recording has started.',
                })
                .exactOptional(),
              recording_transcription: z
                .boolean()
                .meta({ description: 'Allow call recording transcription.' })
                .exactOptional(),
            })
            .exactOptional(),
          sms: z
            .object({
              enable: z
                .boolean()
                .meta({ description: 'Allow user to send and receive messages.' })
                .exactOptional(),
              international_sms: z.boolean().exactOptional(),
            })
            .exactOptional(),
          voicemail: z
            .object({
              allow_transcription: z
                .boolean()
                .meta({ description: 'Allow voicemail transcription.' })
                .exactOptional(),
              enable: z
                .boolean()
                .meta({
                  description: 'Allow current extension to access, receive, or share voicemail.',
                })
                .exactOptional(),
            })
            .exactOptional(),
        })
        .exactOptional(),
      profile: z
        .object({
          area_code: z
            .string()
            .meta({ description: 'The area code from which the phone account was created.' })
            .exactOptional(),
          country: z
            .string()
            .meta({ description: 'Name of the country where the template was created.' })
            .exactOptional(),
        })
        .exactOptional(),
      type: z
        .enum(['user', 'group', 'autoReceptionist', 'commonArea', 'zr', 'interop'])
        .meta({
          description:
            'The type of template being queried. Values: `user`, `group`, `auto receptionist` `common area`,`zr`, `interop`.',
        })
        .exactOptional(),
      user_settings: z
        .object({
          audio_prompt_language: z
            .string()
            .meta({
              description:
                'Audio prompt language code.<br> American English: `en-US`<br>\nBritish English: `en-GB`<br>\nEspañol americano: `es-US`<br>\nFrançais canadien: `fr-CA`<br>\nDansk: `da-DK`<br>\nDeutsch: `de-DE`<br>\nEspañol: `es-ES`<br>\nFrançais: `fr-FR`<br>\nItaliano: `it-IT`<br>\nNederlands: `nl-NL`<br>\nPortugues portugal: `pt-PT`<br>\nJapanese: `ja-JP`<br>\nKorean: `ko-KO`<br>\nPortugues brasil: `pt-BR`<br>\nChinese: `zh-CN`<br>\nTaiwanese: `zh-TW`<br>',
            })
            .exactOptional(),
          block_calls_without_caller_id: z
            .boolean()
            .meta({ description: 'Block Calls without Caller ID.' })
            .exactOptional(),
          call_handling: z
            .object({
              business_hours: z
                .object({
                  business_hour_action: z
                    .union([z.literal(0), z.literal(1), z.literal(9), z.literal(26), z.literal(50)])
                    .meta({
                      description:
                        'When a call is not answered:<br>\n0-Forward to voicemail;<br>\n1-Play a message, then disconnect; <br>\n9-Disconnect; <br>\n26-Forward to External Contacts; <br>\n50-Forward to another extension',
                    })
                    .exactOptional(),
                  connect_to_operator: z
                    .object({
                      enable: z
                        .boolean()
                        .meta({ description: 'Enable connect to operator.' })
                        .exactOptional(),
                      id: z
                        .string()
                        .meta({
                          description:
                            'Phone extension ID of the user, zoomRoom, commonAreaPhone, autoReceptionist, callQueue or sharedLineGroup.',
                        })
                        .exactOptional(),
                      type: z
                        .enum([
                          'user',
                          'zoomRoom',
                          'commonAreaPhone',
                          'autoReceptionist',
                          'callQueue',
                          'sharedLineGroup',
                        ])
                        .meta({
                          description:
                            'Values:<br>\n1-user,<br>\n2-callQueue, <br>\n3-autoReceptionist,<br>\n4-commonAreaPhone,<br>\n5-zoomRoom, <br>\n7-sharedLineGroup',
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'Allow callers to press Zero to reach an operator or press One to leave a message, or allow neither of these options.',
                    })
                    .exactOptional(),
                  custom_hours: z
                    .array(
                      z.object({
                        from: z
                          .string()
                          .regex(
                            /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
                          )
                          .meta({ description: 'Values:<br> \nhh:mm' })
                          .exactOptional(),
                        to: z
                          .string()
                          .regex(
                            /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
                          )
                          .meta({ description: 'Values:<br> \nhh:mm' })
                          .exactOptional(),
                        type: z
                          .union([z.literal(1), z.literal(2)])
                          .meta({ description: 'Values:<br>\n1-24 Hours,<br>\n2-customized hours' })
                          .exactOptional(),
                        weekday: z
                          .union([
                            z.literal(1),
                            z.literal(2),
                            z.literal(3),
                            z.literal(4),
                            z.literal(5),
                            z.literal(6),
                            z.literal(7),
                          ])
                          .meta({ description: 'Values: 1-7 sun-sat' })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  ring_type: z
                    .union([z.literal(0), z.literal(1)])
                    .meta({
                      description:
                        'Call Handling Ring Mode:<br>\n0-Simultaneous,<br>\n1-Sequential',
                    })
                    .exactOptional(),
                  ringing_duration: z
                    .union([
                      z.literal(15),
                      z.literal(20),
                      z.literal(25),
                      z.literal(30),
                      z.literal(35),
                      z.literal(40),
                      z.literal(45),
                      z.literal(50),
                      z.literal(55),
                      z.literal(60),
                    ])
                    .meta({
                      description:
                        'Ringing Duration for Each Device in seconds. Values:<br>\n15,20,25,30,35,40,45,50,55,60',
                    })
                    .exactOptional(),
                  type: z
                    .union([z.literal(1), z.literal(2)])
                    .meta({
                      description: 'Values:<br>\n1-24 Hours, 7 Days a Week;<br>\n2-Custom Hours',
                    })
                    .exactOptional(),
                })
                .exactOptional(),
              close_hours: z
                .object({
                  close_hour_action: z
                    .union([z.literal(0), z.literal(1), z.literal(9), z.literal(26), z.literal(50)])
                    .meta({
                      description:
                        'Action to take when a call is not answered:<br>\n0-Forward to voicemail; <br>\n1-Play a message, then disconnect; <br>\n9-Disconnect; <br>\n26-Forward to External Contacts; <br>\n50-Forward to another extension\n',
                    })
                    .exactOptional(),
                  connect_to_operator: z
                    .object({
                      enable: z.boolean().exactOptional(),
                      id: z
                        .string()
                        .meta({
                          description:
                            'Phone extension ID of the user, zoomRoom, commonAreaPhone, autoReceptionist, callQueue or sharedLineGroup.',
                        })
                        .exactOptional(),
                      type: z
                        .enum([
                          'user',
                          'zoomRoom',
                          'commonAreaPhone',
                          'autoReceptionist',
                          'callQueue',
                          'sharedLineGroup',
                        ])
                        .meta({
                          description:
                            'Values:<br>\n1-user,<br>\n2-callQueue, <br>\n3-autoReceptionist,<br>\n4-commonAreaPhone,<br>\n5-zoomRoom, <br>\n7-sharedLineGroup',
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'Allow callers to press Zero to reach an operator or press One to leave a message, or allow neither of these options.',
                    })
                    .exactOptional(),
                  max_wait_time: z
                    .union([
                      z.literal(15),
                      z.literal(20),
                      z.literal(25),
                      z.literal(30),
                      z.literal(35),
                      z.literal(40),
                      z.literal(45),
                      z.literal(50),
                      z.literal(55),
                      z.literal(60),
                    ])
                    .meta({
                      description:
                        'Max Wait Time in seconds. Values:<br>\n15,20,25,30,35,40,45,50,55,60',
                    })
                    .exactOptional(),
                })
                .exactOptional(),
            })
            .exactOptional(),
          desk_phone: z
            .object({ pin_code: z.string().meta({ description: 'Pin code.' }).exactOptional() })
            .exactOptional(),
          hold_music: z
            .enum(['default', 'disable'])
            .meta({
              description:
                'The value of this field can be either `default` or `disable`.\n\n* `default`: This means that the hold music can be set using the [audio library](https://support.zoom.us/hc/en-us/articles/360028212652-Using-the-audio-library-to-customize-greetings-and-hold-music).\n\n* `disable`: This means that the hold music is disabled.',
            })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPhoneSettingTemplatesTemplateId = os
  .route({
    method: 'PATCH',
    path: '/phone/setting_templates/{templateId}',
    tags: ['Phone'],
    summary: 'Update a setting template',
    description:
      "Use this API to update or modify profile settings for the phone template. Template type includes **User**, **Auto Receptionist**, or **Call Queue**. After you've modified a template, click **User Settings** to set up settings for Call Handling, Desk Phone, and Others. <br>\n\n**Scope**:<br>\n* `phone:write:admin` or `phone:write`\n\n**Prerequisites**: <br>\n1. Business or Enterprise Account\n2. A Zoom Phone license\n<br>**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n",
    successStatus: 204,
    successDescription: '**HTTP Status Code:** `204`<br>\nNo Content. Request was successful.',
  })
  .input(
    z.object({
      templateId: z.string(),
      description: z
        .string()
        .meta({ description: 'The description of the template.' })
        .exactOptional(),
      name: z.string().meta({ description: 'Specify the name of the template.' }).exactOptional(),
      policy: z
        .object({
          ad_hoc_call_recording: z
            .object({
              enable: z
                .boolean()
                .meta({
                  description: 'Allow current extension to record and save calls in the cloud.',
                })
                .exactOptional(),
              recording_start_prompt: z
                .boolean()
                .meta({
                  description: 'Play a prompt to call participants when the recording has started.',
                })
                .exactOptional(),
              recording_transcription: z
                .boolean()
                .meta({ description: 'Allow call recording transcription.' })
                .exactOptional(),
            })
            .exactOptional(),
          auto_call_recording: z
            .object({
              enable: z
                .boolean()
                .meta({ description: 'Automatic call recording.' })
                .exactOptional(),
              recording_calls: z
                .enum(['inbound', 'outbound', 'both'])
                .meta({ description: 'Values: inbound, outbound, both.' })
                .exactOptional(),
              recording_start_prompt: z
                .boolean()
                .meta({
                  description: 'Play a prompt to call participants when the recording has started.',
                })
                .exactOptional(),
              recording_transcription: z
                .boolean()
                .meta({ description: 'Allow call recording transcription.' })
                .exactOptional(),
            })
            .exactOptional(),
          sms: z
            .object({
              enable: z
                .boolean()
                .meta({ description: 'Allow user to send and receive messages.' })
                .exactOptional(),
              international_sms: z
                .boolean()
                .meta({ description: 'Whether or not SMS is international.' })
                .exactOptional(),
            })
            .exactOptional(),
          voicemail: z
            .object({
              allow_transcription: z
                .boolean()
                .meta({ description: 'Allow voicemail transcription.' })
                .exactOptional(),
              enable: z
                .boolean()
                .meta({
                  description: 'Allow current extension to access, receive, or share voicemail.',
                })
                .exactOptional(),
            })
            .exactOptional(),
        })
        .exactOptional(),
      profile: z
        .object({
          area_code: z
            .string()
            .meta({ description: 'The area code from which the phone account was created.' })
            .exactOptional(),
          country: z
            .string()
            .meta({ description: 'Name of the country where the template was created.' })
            .exactOptional(),
        })
        .exactOptional(),
      user_settings: z
        .object({
          audio_prompt_language: z
            .string()
            .meta({
              description:
                'Audio prompt language code.<br> American English: `en-US`<br>\nBritish English: `en-GB`<br>\nEspañol americano: `es-US`<br>\nFrançais canadien: `fr-CA`<br>\nDansk: `da-DK`<br>\nDeutsch: `de-DE`<br>\nEspañol: `es-ES`<br>\nFrançais: `fr-FR`<br>\nItaliano: `it-IT`<br>\nNederlands: `nl-NL`<br>\nPortugues portugal: `pt-PT`<br>\nJapanese: `ja-JP`<br>\nKorean: `ko-KO`<br>\nPortugues brasil: `pt-BR`<br>\nChinese: `zh-CN`<br>\nTaiwanese: `zh-TW`<br>',
            })
            .exactOptional(),
          block_calls_without_caller_id: z
            .boolean()
            .meta({ description: 'Block Calls without Caller ID.' })
            .exactOptional(),
          call_handling: z
            .object({
              business_hours: z
                .object({
                  business_hour_action: z
                    .union([z.literal(0), z.literal(1), z.literal(9), z.literal(26), z.literal(50)])
                    .meta({
                      description:
                        'When a call is not answered:<br>\n0-Forward to voicemail;<br>\n1-Play a message, then disconnect; <br>\n9-Disconnect; <br>\n26-Forward to External Contacts; <br>\n50-Forward to another extension',
                    })
                    .exactOptional(),
                  connect_to_operator: z
                    .object({
                      enable: z
                        .boolean()
                        .meta({ description: 'Enable connect to operator.' })
                        .exactOptional(),
                      id: z
                        .string()
                        .meta({
                          description:
                            'Extension ID of user, zoomRoom, commonAreaPhone, autoReceptionist, callQueue or sharedLineGroup. This ID is passed along with the `type` if the `close_hour_action` was not set with a value of *26*.',
                        })
                        .exactOptional(),
                      type: z
                        .enum([
                          'user',
                          'zoomRoom',
                          'commonAreaPhone',
                          'autoReceptionist',
                          'callQueue',
                          'sharedLineGroup',
                        ])
                        .meta({
                          description:
                            'Values:<br>\n1-user,<br>\n2-callQueue, <br>\n3-autoReceptionist,<br>\n4-commonAreaPhone,<br>\n5-zoomRoom, <br>\n7-sharedLineGroup',
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'Allow callers to press Zero to reach an operator or press One to leave a message, or allow neither of these options.',
                    })
                    .exactOptional(),
                  custom_hours: z
                    .array(
                      z.object({
                        from: z
                          .string()
                          .regex(
                            /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
                          )
                          .meta({ description: 'Values:<br> \nhh:mm' })
                          .exactOptional(),
                        to: z
                          .string()
                          .regex(
                            /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
                          )
                          .meta({ description: 'Values:<br> \nhh:mm' })
                          .exactOptional(),
                        type: z
                          .union([z.literal(1), z.literal(2)])
                          .meta({ description: 'Values:<br>\n1-24 Hours,<br>\n2-customized hours' })
                          .exactOptional(),
                        weekday: z
                          .union([
                            z.literal(1),
                            z.literal(2),
                            z.literal(3),
                            z.literal(4),
                            z.literal(5),
                            z.literal(6),
                            z.literal(7),
                          ])
                          .meta({ description: 'Values: 1-7 sun-sat' })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  ring_type: z
                    .union([z.literal(0), z.literal(1)])
                    .meta({
                      description:
                        'Call Handling Ring Mode:<br>\n0-Simultaneous,<br>\n1-Sequential',
                    })
                    .exactOptional(),
                  ringing_duration: z
                    .union([
                      z.literal(15),
                      z.literal(20),
                      z.literal(25),
                      z.literal(30),
                      z.literal(35),
                      z.literal(40),
                      z.literal(45),
                      z.literal(50),
                      z.literal(55),
                      z.literal(60),
                    ])
                    .meta({
                      description:
                        'Ringing Duration for Each Device, in seconds. Values:<br>\n15,20,25,30,35,40,45,50,55,60',
                    })
                    .exactOptional(),
                  type: z
                    .union([z.literal(1), z.literal(2)])
                    .meta({
                      description: 'Values:<br>\n1-24 Hours, 7 Days a Week;<br>\n2-Custom Hours',
                    })
                    .exactOptional(),
                })
                .exactOptional(),
              close_hours: z
                .object({
                  close_hour_action: z
                    .union([z.literal(0), z.literal(1), z.literal(9), z.literal(26), z.literal(50)])
                    .meta({
                      description:
                        'Action to take when a call is not answered:<br>\n0-Forward to voicemail; <br>\n1-Play a message, then disconnect; <br>\n9-Disconnect; <br>\n26-Forward to External Contacts; <br>\n50-Forward to another extension\n',
                    })
                    .exactOptional(),
                  connect_to_operator: z
                    .object({
                      enable: z
                        .boolean()
                        .meta({ description: 'Enable connect to operator.' })
                        .exactOptional(),
                      id: z
                        .string()
                        .meta({
                          description:
                            'Extension ID of user, zoomRoom, commonAreaPhone, autoReceptionist, callQueue or sharedLineGroup. This ID is passed along with the `type` if the `close_hour_action` was not set with a value of *26*.',
                        })
                        .exactOptional(),
                      type: z
                        .enum([
                          'user',
                          'zoomRoom',
                          'commonAreaPhone',
                          'autoReceptionist',
                          'callQueue',
                          'sharedLineGroup',
                        ])
                        .meta({
                          description:
                            'Values:<br>\n1-user,<br>\n2-callQueue, <br>\n3-autoReceptionist,<br>\n4-commonAreaPhone,<br>\n5-zoomRoom, <br>\n7-sharedLineGroup',
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'Allow callers to press Zero to reach an operator or press One to leave a message, or allow neither of these options.',
                    })
                    .exactOptional(),
                  max_wait_time: z
                    .union([
                      z.literal(15),
                      z.literal(20),
                      z.literal(25),
                      z.literal(30),
                      z.literal(35),
                      z.literal(40),
                      z.literal(45),
                      z.literal(50),
                      z.literal(55),
                      z.literal(60),
                    ])
                    .meta({
                      description:
                        'Maximum wait time, in seconds. Values:<br>\n15,20,25,30,35,40,45,50,55,60',
                    })
                    .exactOptional(),
                })
                .exactOptional(),
            })
            .exactOptional(),
          desk_phone: z
            .object({ pin_code: z.string().meta({ description: 'Pin code.' }).exactOptional() })
            .exactOptional(),
          hold_music: z
            .enum(['default', 'disable'])
            .meta({
              description:
                'The value of this field can be either `default` or `disable`.\n\n* `default`: This means that the hold music can be set using the [audio library](https://support.zoom.us/hc/en-us/articles/360028212652-Using-the-audio-library-to-customize-greetings-and-hold-music).\n\n* `disable`: This means that the hold music is disabled.',
            })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPhoneSharedLineGroups = os
  .route({
    method: 'GET',
    path: '/phone/shared_line_groups',
    tags: ['Phone Shared Line Groups'],
    summary: 'List shared line groups',
    description:
      "A [shared line group](https://support.zoom.us/hc/en-us/articles/360038850792) allows Zoom Phone admins to share a phone number and extension with a group of phone users or common area phones. This gives members of the shared line group access to the group's direct phone number and voicemail. Use this API to list all the Shared Line Groups.\n\n**Prerequisties:** <br>\n* Pro or higher account with Zoom Phone license.\n* Account owner or admin privileges  <br>\n\n**Scopes:** `phone:read:admin`, `phone:write:admin`\n\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`",
    successDescription: '**HTTP Status Code:** `200` **OK** <br>\nShared Line Groups returned.',
  })
  .input(
    z.object({
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(300),
        )
        .default(30)
        .exactOptional(),
      next_page_token: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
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
        .meta({ description: 'The number of records returned within a single API call.' })
        .exactOptional(),
      shared_line_groups: z
        .array(
          z.object({
            display_name: z
              .string()
              .meta({ description: 'Display Name of the Shared Line Group.' })
              .exactOptional(),
            extension_number: z
              .int()
              .meta({ description: 'Extension number assigned to the Shared Line Group.' })
              .exactOptional(),
            id: z
              .string()
              .meta({ description: 'Unique Identifier of the Shared Line Group.' })
              .exactOptional(),
            phone_numbers: z
              .array(
                z.object({
                  id: z
                    .string()
                    .meta({ description: 'Unique identifier of the phone number.' })
                    .exactOptional(),
                  number: z
                    .string()
                    .meta({ description: 'Phone number in E164 format.' })
                    .exactOptional(),
                  status: z
                    .enum(['pending', 'available'])
                    .meta({ description: 'Status of the number.' })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Phone Numbers Assigned to the Shared Line Group.' })
              .exactOptional(),
            site: z
              .object({
                id: z
                  .string()
                  .meta({
                    description:
                      'Unique Identifier of the [Site](https://marketplace.zoom.us/docs/api-reference/zoom-api/phone-site/getasite).',
                  })
                  .exactOptional(),
                name: z.string().meta({ description: 'Name of the Site.' }).exactOptional(),
              })
              .exactOptional(),
            status: z
              .enum(['active', 'inactive'])
              .meta({ description: 'Status of the Shared Line Group.' })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      total_records: z
        .int()
        .meta({ description: 'Total records found in the response for this request.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPhoneSharedLineGroups = os
  .route({
    method: 'POST',
    path: '/phone/shared_line_groups',
    tags: ['Phone Shared Line Groups'],
    summary: 'Create a shared line group',
    description:
      "A [shared line group](https://support.zoom.us/hc/en-us/articles/360038850792) allows Zoom Phone admins to share a phone number and extension with a group of phone users or common area phones. This gives members of the shared line group access to the group's direct phone number and voicemail. Use this API to create a shared line group.\n\n**Prerequisties:** <br>\n* Pro or higher account with Zoom Phone license.\n* Account owner or admin privileges \n\n**Scopes:** `phone:write:admin`\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
    successDescription:
      '**HTTP Status Code:** `200` **OK** <br>\nShared Line Group created successfully.\n',
  })
  .input(
    z.object({
      description: z
        .string()
        .max(255)
        .meta({ description: 'Provide a description for the shared line group.' })
        .exactOptional(),
      display_name: z
        .string()
        .max(200)
        .meta({ description: 'Provide a name to help identify the shared line group.' }),
      extension_number: z
        .int()
        .meta({
          description:
            'Extension number to be assigned to the shared line group. If a [site code has been assigned](https://support.zoom.us/hc/en-us/articles/360020809672#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b) to the site, provide the short extension number ',
        })
        .exactOptional(),
      site_id: z
        .string()
        .meta({
          description:
            'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) that you would like to use for the shared line group. You will only be able to add members that belong to this site to the shared line group.\n\nThis field is required only if the [multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) option has been enabled for the account.',
        })
        .exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPhoneSharedLineGroupsSharedLineGroupId = os
  .route({
    method: 'GET',
    path: '/phone/shared_line_groups/{sharedLineGroupId}',
    tags: ['Phone Shared Line Groups'],
    summary: 'Get a shared line group',
    description:
      "A [shared line group](https://support.zoom.us/hc/en-us/articles/360038850792) allows Zoom Phone admins to share a phone number and extension with a group of phone users or common area phones. This gives members of the shared line group access to the group's direct phone number and voicemail. Use this API to list all the Shared Line Groups.\n\n**Prerequisties:** <br>\n* Pro or higher account with Zoom Phone license.\n* Account owner or admin privileges \n\n**Scopes:** `phone:read:admin` or `phone:write:admin`\n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
  })
  .input(z.object({ sharedLineGroupId: z.string() }))
  .output(
    z.object({
      display_name: z
        .string()
        .meta({ description: 'Display Name of the Shared Line Group.' })
        .exactOptional(),
      extension_number: z
        .int()
        .meta({ description: 'Extension number assigned to the Shared Line Group.' })
        .exactOptional(),
      id: z
        .string()
        .meta({ description: 'Unique Identifier of the Shared Line Group.' })
        .exactOptional(),
      members: z
        .object({
          common_area_phones: z
            .array(
              z.object({
                id: z
                  .string()
                  .meta({
                    description:
                      'Unique identifier of the [Common Area Phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones). ',
                  })
                  .exactOptional(),
                name: z
                  .string()
                  .meta({
                    description:
                      'Name of the [Common Area Phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones). ',
                  })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                '[Common Area Phones](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones) that are members of the shared line group.',
            })
            .exactOptional(),
          users: z
            .array(
              z.object({
                id: z
                  .string()
                  .meta({ description: 'Unique identifier of the user.' })
                  .exactOptional(),
                name: z.string().meta({ description: 'Name of the user.' }).exactOptional(),
              }),
            )
            .meta({ description: 'Users who are members of the Shared Line Group.' })
            .exactOptional(),
        })
        .meta({
          description:
            'View current [members](https://support.zoom.us/hc/en-us/articles/360038850792-Setting-up-shared-line-groups#h_3ffbbb77-a009-4c09-91e4-81fc264b61d6) of the shared line group.',
        })
        .exactOptional(),
      phone_numbers: z
        .array(
          z.object({
            id: z
              .string()
              .meta({ description: 'Unique identifier of the phone number.' })
              .exactOptional(),
            number: z
              .string()
              .meta({ description: 'Phone number in E164 format.' })
              .exactOptional(),
          }),
        )
        .meta({
          description:
            'Object representing information about phone number(s) assigned to the group.',
        })
        .exactOptional(),
      primary_number: z
        .string()
        .meta({
          description:
            'If you have multiple direct phone numbers assigned to the shared line group, this is the primary number selected for desk phones. The primary number shares the same line as the extension number. This means if a caller is routed to the shared line group through an auto receptionist, the line associated with the primary number will be used.',
        })
        .exactOptional(),
      site: z
        .object({
          id: z
            .string()
            .meta({
              description:
                'Unique Identifier of the [Site](https://marketplace.zoom.us/docs/api-reference/zoom-api/phone-site/getasite).',
            })
            .exactOptional(),
          name: z.string().meta({ description: 'Name of the Site.' }).exactOptional(),
        })
        .meta({ description: 'Site assigned to the Shared Line Group.' })
        .exactOptional(),
      status: z
        .enum(['active', 'inactive'])
        .meta({ description: 'Status of the Shared Line Group.' })
        .exactOptional(),
      timezone: z
        .string()
        .meta({ description: 'Timezone used for the Business Hours.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePhoneSharedLineGroupsSharedLineGroupId = os
  .route({
    method: 'DELETE',
    path: '/phone/shared_line_groups/{sharedLineGroupId}',
    tags: ['Phone Shared Line Groups'],
    summary: 'Delete a shared line group',
    description:
      'A [shared line group](https://support.zoom.us/hc/en-us/articles/360038850792) allows Zoom Phone admins to share a phone number and extension with a group of phone users or common area phones. Use this API to delete a Shared Line Group. \n**Prerequisties:** <br>\n* Pro or higher account with Zoom Phone license.\n* Account owner or admin privileges \n\n**Scopes:** `phone:write:admin`\n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
    successStatus: 204,
    successDescription:
      '**HTTP Status Code:** `204` **No Content** <br>\nShared Line Group Deleted.',
  })
  .input(z.object({ sharedLineGroupId: z.string() }))
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPhoneSharedLineGroupsSharedLineGroupId = os
  .route({
    method: 'PATCH',
    path: '/phone/shared_line_groups/{sharedLineGroupId}',
    tags: ['Phone Shared Line Groups'],
    summary: 'Update a shared line group',
    description:
      "A [shared line group](https://support.zoom.us/hc/en-us/articles/360038850792) allows Zoom Phone admins to share a phone number and extension with a group of phone users or common area phones. This gives members of the shared line group access to the group's direct phone number and voicemail. Use this API to update information of a Shared Line Group. \n**Prerequisties:** <br>\n* Pro or higher account with Zoom Phone license.\n* Account owner or admin privileges \n\n**Scopes:** `phone:write:admin`\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
    successStatus: 204,
    successDescription:
      '**HTTP Status Code:** `204` **No Content** \n\nShared Line Group Updated Successfully.',
  })
  .input(
    z.object({
      sharedLineGroupId: z.string(),
      display_name: z
        .string()
        .meta({ description: 'Display Name of the Shared Line Group.' })
        .exactOptional(),
      extension_number: z
        .int()
        .meta({ description: 'Extension number assigned to the Shared Line Group.' })
        .exactOptional(),
      primary_number: z
        .object({
          id: z
            .string()
            .meta({ description: 'Phone Number ID. Unique Identifier of the Phone Number.' })
            .exactOptional(),
          number: z
            .string()
            .meta({
              description:
                'Phone Number that you would like to assign as the primary number for this Shared Line Group.',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'If you have multiple direct phone numbers assigned to the shared line group, select a number from those numbers as the primary number. The primary number shares the same line as the extension number. This means if a caller is routed to the shared line group through an auto receptionist, the line associated with the primary number will be used. A pending number cannot be used as a Primary Number.',
        })
        .exactOptional(),
      status: z
        .enum(['active', 'inactive'])
        .meta({ description: 'Status of the Shared Line Group.' })
        .exactOptional(),
      timezone: z
        .string()
        .meta({
          description:
            'Timezone to be used for the Business Hours. A value should be provided from the IDs listed [here](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones).',
        })
        .exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPhoneSharedLineGroupsSharedLineGroupIdMembers = os
  .route({
    method: 'POST',
    path: '/phone/shared_line_groups/{sharedLineGroupId}/members',
    tags: ['Phone Shared Line Groups'],
    summary: 'Add members to a shared line group',
    description:
      "A [shared line group](https://support.zoom.us/hc/en-us/articles/360038850792) allows Zoom Phone admins to share a phone number and extension with a group of phone users or common area phones. This gives members of the shared line group access to the group's direct phone number and voicemail. Use this API to [add members](https://support.zoom.us/hc/en-us/articles/360038850792-Setting-up-shared-line-groups#h_7cb42370-48f6-4a8f-84f4-c6eee4d9f0ca) to a Shared Line Group. Note that a member can only be added to one shared line group. \n\n**Prerequisties:** <br>\n* Pro or higher account with Zoom Phone license.\n* A valid Shared Line Group\n* Account owner or admin privileges \n\n**Scopes:** `phone:write:admin`\n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
    successStatus: 201,
    successDescription: '**HTTP Status Code:** `201` **Created** \nMembers added successfully.',
  })
  .input(
    z.object({
      sharedLineGroupId: z.string(),
      members: z
        .object({
          common_area_phone_ids: z
            .array(z.string())
            .meta({ description: 'Unique identifier(s) of the Common Area Phone. ' })
            .exactOptional(),
          users: z
            .array(
              z.object({
                email: z
                  .string()
                  .meta({ description: 'Email address of the user.' })
                  .exactOptional(),
                id: z
                  .string()
                  .meta({ description: 'Unique identifier of the user.' })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Zoom Phone users on the account.' })
            .exactOptional(),
        })
        .meta({
          description:
            'Members can comprise of users on the account as well as common area phones. You can add a maximum of 10 members at once.',
        })
        .exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePhoneSharedLineGroupsSharedLineGroupIdMembers = os
  .route({
    method: 'DELETE',
    path: '/phone/shared_line_groups/{sharedLineGroupId}/members',
    tags: ['Phone Shared Line Groups'],
    summary: 'Unassign members of a shared line group',
    description:
      "Members of the [shared line group](https://support.zoom.us/hc/en-us/articles/360038850792) have access to the group's phone number and voicemail. Use this API to unassign **all** the existing members from a Shared Line Group.\n**Prerequisties:** <br>\n* Pro or higher account with Zoom Phone license.\n* A valid Shared Line Group\n* Account owner or admin privileges\n\n**Scopes:** `phone:write:admin`\n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
    successStatus: 204,
    successDescription:
      '**HTTP Status Code:** `204` **No Content**<br>\n\nMembers unassigned successfully.',
  })
  .input(z.object({ sharedLineGroupId: z.string() }))
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePhoneSharedLineGroupsSharedLineGroupIdMembersMemberId = os
  .route({
    method: 'DELETE',
    path: '/phone/shared_line_groups/{sharedLineGroupId}/members/{memberId}',
    tags: ['Phone Shared Line Groups'],
    summary: 'Unassign a member from a shared line group',
    description:
      "Members of the [shared line group](https://support.zoom.us/hc/en-us/articles/360038850792) have access to the group's phone number and voicemail. Use this API to unassign **a specific member** from a Shared Line Group.\n**Prerequisties:** <br>\n* Pro or higher account with Zoom Phone license.\n* A valid Shared Line Group\n* Account owner or admin privileges\n\n**Scopes:** `phone:write:admin`\n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
    successStatus: 204,
    successDescription:
      '**HTTP Status Code:** `204` **No Content**<br>\n\nMembers unassigned successfully.',
  })
  .input(z.object({ sharedLineGroupId: z.string(), memberId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPhoneSharedLineGroupsSharedLineGroupIdPhoneNumbers = os
  .route({
    method: 'POST',
    path: '/phone/shared_line_groups/{sharedLineGroupId}/phone_numbers',
    tags: ['Phone Shared Line Groups'],
    summary: 'Assign phone numbers',
    description:
      'Use this API to assign phone numbers to a shared line groups. These direct phone numbers will be shared among members of the [shared line group](https://support.zoom.us/hc/en-us/articles/360038850792-Setting-up-shared-line-groups).\n**Prerequisties:** <br>\n* Pro or higher account with Zoom Phone license.\n* A valid Shared Line Group\n* Account owner or admin privileges\n\n**Scopes:** `phone:write:admin`\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
    successStatus: 201,
    successDescription:
      '**HTTP Status Code:** `201` **Created**<br>\nPhone number(s) assigned successfully.',
  })
  .input(
    z.object({
      sharedLineGroupId: z.string(),
      phone_numbers: z
        .array(
          z.object({
            id: z
              .string()
              .meta({ description: 'Unique Identifier of the phone number.' })
              .exactOptional(),
            number: z.string().meta({ description: 'Phone number.' }).exactOptional(),
          }),
        )
        .meta({ description: 'Phone number(s) to be assigned to the Shared Line Group.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePhoneSharedLineGroupsSharedLineGroupIdPhoneNumbersPhoneNumberId = os
  .route({
    method: 'DELETE',
    path: '/phone/shared_line_groups/{sharedLineGroupId}/phone_numbers/{phoneNumberId}',
    tags: ['Phone Shared Line Groups'],
    summary: 'Unassign a phone number',
    description:
      'Use this API to unassign a specific phone number that was assigned to the [shared line group](https://support.zoom.us/hc/en-us/articles/360038850792-Setting-up-shared-line-groups).\n**Prerequisties:** <br>\n* Pro or higher account with Zoom Phone license.\n* A valid Shared Line Group\n* Account owner or admin privileges\n\n**Scopes:** `phone:write:admin`\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
    successStatus: 204,
    successDescription:
      '**HTTP Status Code:** `204` **No Content**<br>\nPhone Numbers unassigned successfully.',
  })
  .input(z.object({ sharedLineGroupId: z.string(), phoneNumberId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPhoneSipTrunkTrunks = os
  .route({
    method: 'GET',
    path: '/phone/sip_trunk/trunks',
    tags: ['Phone'],
    summary: 'List BYOC SIP trunks',
    description:
      'List [BYOC SIP trunks](https://zoom.us/docs/doc/Zoom-Bring%20Your%20Own%20Carrier.pdf) that are assigned to an account. \n\n**Scopes**:<br>\n* `phone:write:admin` or `phone:master`<br>\n\n**Prerequisites**:<br>\n* Business or Enterprise Account\n<br>**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n',
    successDescription: '**HTTP Status Codes**: `200`<br>\nOK.',
  })
  .input(
    z.object({
      next_page_token: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(300),
        )
        .default(30)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      byoc_sip_trunk: z
        .array(
          z.object({
            carrier: z.string().meta({ description: 'Name of the carrier.' }).exactOptional(),
            carrier_account: z
              .string()
              .meta({ description: 'The account associated to the carrier.' })
              .exactOptional(),
            id: z.string().meta({ description: 'The unique SIP Trunk ID.' }).exactOptional(),
            name: z
              .string()
              .meta({ description: 'The display name of the SIP Trunk.' })
              .exactOptional(),
            region: z.string().meta({ description: 'The region of the carrier.' }).exactOptional(),
            sbc_label: z
              .string()
              .meta({ description: 'The Session Border Controller (SBC) routing label.' })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      next_page_token: z
        .string()
        .meta({
          description:
            'Used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is **15 minutes**.',
        })
        .exactOptional(),
      page_size: z
        .int()
        .default(30)
        .meta({
          description:
            'The number of records returned within a single API call. The default is **30**, and the maximum is **100**.',
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPhoneSites = os
  .route({
    method: 'GET',
    path: '/phone/sites',
    tags: ['Phone Site'],
    summary: 'List phone sites',
    description:
      'Sites allow you to organize Zoom Phone users in your organization. Use this API to list all the [sites](https://support.zoom.us/hc/en-us/articles/360020809672) that have been created for an account.<br>\n**Prerequisites:**<br>\n* Multiple Sites must be [enabled](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_05c88e35-1593-491f-b1a8-b7139a75dc15).\n* Pro or a higher account with Zoom Phone enabled.\n\n**Scope:** `phone:read:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
  })
  .input(
    z.object({
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(300),
        )
        .default(30)
        .exactOptional(),
      next_page_token: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      next_page_token: z
        .string()
        .meta({
          description:
            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
        })
        .exactOptional(),
      page_size: z
        .string()
        .meta({ description: 'The number of records returned within a single API call.' })
        .exactOptional(),
      sites: z
        .array(
          z.object({
            country: z
              .object({
                code: z
                  .string()
                  .meta({
                    description:
                      'Two lettered country [code](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries).',
                  })
                  .exactOptional(),
                name: z.string().meta({ description: 'Name of the country.' }).exactOptional(),
              })
              .meta({ description: 'Site country' })
              .exactOptional(),
            id: z
              .string()
              .meta({ description: 'Site ID. Unique Identifier of the site.' })
              .exactOptional(),
            main_auto_receptionist: z
              .object({
                extension_id: z.string().meta({ description: 'Extension ID' }).exactOptional(),
                extension_number: z
                  .string()
                  .meta({ description: 'Extension number' })
                  .exactOptional(),
                id: z
                  .string()
                  .meta({
                    description:
                      'Identifier of the [auto receptionist](https://support.zoom.us/hc/en-us/articles/360021121312-Managing-Auto-Receptionists-and-Interactive-Voice-Response-IVR-).',
                  })
                  .exactOptional(),
                name: z
                  .string()
                  .meta({ description: 'Name of the auto receptionist.' })
                  .exactOptional(),
              })
              .meta({ description: 'Auto Receptionist for each site.' })
              .exactOptional(),
            name: z.string().meta({ description: 'Name of the Site.' }).exactOptional(),
            site_code: z.string().meta({ description: 'Site Code' }).exactOptional(),
          }),
        )
        .meta({ description: 'List of site(s).' })
        .exactOptional(),
      total_records: z
        .string()
        .meta({ description: 'Total number of records returned.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPhoneSites = os
  .route({
    method: 'POST',
    path: '/phone/sites',
    tags: ['Phone Site'],
    summary: 'Create a phone site',
    description:
      'Sites allow you to organize Zoom Phone users in your organization. Use this API to create a [Site](https://support.zoom.us/hc/en-us/articles/360020809672).<br>\n**Prerequisites:**<br>\n* Multiple Sites must be [enabled](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_05c88e35-1593-491f-b1a8-b7139a75dc15).\n* Pro or a higher account with Zoom Phone enabled.\n**Scope:** `phone:write:admin`<br> \n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n',
    successStatus: 204,
    successDescription:
      '**HTTP Status Code:** `204` **No Content**<br>\nSite created successfully.',
  })
  .input(
    z.object({
      auto_receptionist_name: z
        .string()
        .meta({
          description:
            'Display name of the [auto-receptionist](https://support.zoom.us/hc/en-us/articles/360021121312-Managing-Auto-Receptionists-and-Integrated-Voice-Response-IVR-) for the site.',
        }),
      default_emergency_address: z
        .object({
          address_line1: z
            .string()
            .meta({
              description:
                'Address Line 1 of the  [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address) consisting of house number and street name.',
            }),
          address_line2: z
            .string()
            .meta({
              description:
                'Address Line 2 of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address) consisting of Building number, floor number, unit, etc.',
            })
            .exactOptional(),
          city: z
            .string()
            .meta({
              description:
                'City of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).',
            }),
          country: z
            .string()
            .length(2)
            .meta({
              description:
                "Two lettered country code (Aplha-2 code in ISO-3166) standard of the Site's [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).",
            }),
          state_code: z
            .string()
            .meta({
              description:
                'State Code of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).',
            }),
          zip: z
            .string()
            .meta({
              description:
                'Zip Code of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).',
            }),
        })
        .exactOptional(),
      name: z.string().min(1).max(255).meta({ description: 'Name of the Site.' }),
      short_extension: z
        .object({
          length: z
            .int()
            .default(3)
            .meta({
              description:
                'Specify the length of short extension numbers for the site.\n\nSince there is a default 6-digit limit on extensions, the short extension can be 2 to 5 digits and the length of site code added to the length of short extension can not exceed a value of `6` (i.e., length of `site_code`+ length of `short_extension` should always be less than or equal to 6).',
            })
            .exactOptional(),
        })
        .meta({ description: 'Short extension of the phone site.' })
        .exactOptional(),
      site_code: z
        .int()
        .meta({
          description:
            'Identifier for a site. If site code is enabled, this field is required.\n\n',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      id: z.string().meta({ description: 'Site ID: Unique Identifier of a site.' }).exactOptional(),
      name: z.string().meta({ description: 'Name of the site.' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPhoneSitesSiteId = os
  .route({
    method: 'GET',
    path: '/phone/sites/{siteId}',
    tags: ['Phone Site'],
    summary: 'Get phone site details',
    description:
      'Sites allow you to organize Zoom Phone users in your organization. Use this API to get information about a specific [site](https://support.zoom.us/hc/en-us/articles/360020809672).\n\n\n**Prerequisites:** <br>\n* Account must have a Pro or a higher plan with Zoom Phone license.\n* Multiple Sites must be [enabled](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_05c88e35-1593-491f-b1a8-b7139a75dc15).<br>\n**Scope:** `phone:read:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n',
    successDescription: '**HTTP Status Code:** `200`<br>\nSite information retrieved successfully.',
  })
  .input(z.object({ siteId: z.string() }))
  .output(
    z.object({
      country: z
        .object({
          code: z
            .string()
            .meta({
              description:
                'Two lettered country [code](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries).',
            })
            .exactOptional(),
          name: z.string().meta({ description: 'Name of the country.' }).exactOptional(),
        })
        .meta({ description: 'Site country' })
        .exactOptional(),
      id: z
        .string()
        .meta({ description: 'Site ID. Unique Identifier of the site.' })
        .exactOptional(),
      main_auto_receptionist: z
        .object({
          extension_id: z.string().meta({ description: 'Extension ID' }).exactOptional(),
          extension_number: z.int().meta({ description: 'Extension number' }).exactOptional(),
          id: z
            .string()
            .meta({ description: 'Unique Identifier of the Auto Receptionist.' })
            .exactOptional(),
          name: z.string().meta({ description: 'Name of the auto receptionist.' }).exactOptional(),
        })
        .meta({
          description:
            '[Main Auto Receptionist](https://support.zoom.us/hc/en-us/articles/360021121312#h_bc7ff1d5-0e6c-40cd-b889-62010cb98c57) for each site.',
        })
        .exactOptional(),
      name: z.string().meta({ description: 'Name of the Site.' }).exactOptional(),
      short_extension: z
        .object({
          length: z
            .int()
            .default(3)
            .meta({ description: 'The length of short extension number for the site.' })
            .exactOptional(),
        })
        .meta({ description: 'Short extension of the phone site.' })
        .exactOptional(),
      site_code: z
        .int()
        .meta({
          description:
            '[Site Code](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b)',
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePhoneSitesSiteId = os
  .route({
    method: 'DELETE',
    path: '/phone/sites/{siteId}',
    tags: ['Phone Site'],
    summary: 'Delete a phone site',
    description:
      'Sites allow you to organize Zoom Phone users in your organization. Use this API to delete a specific [site](https://support.zoom.us/hc/en-us/articles/360020809672) in a Zoom account. To delete a site, in the query parameter, you must provide the Site ID of another site where the assets of current site (users, numbers and phones) can be transferred to.  You cannot use this API to delete the main site.\n\n**Prerequisites:** <br>\n* Account must have a Pro or a higher plan with Zoom Phone license. \n* [Multiple Sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) must be enabled.<br>\n**Scope:** `phone:write:admin`\n<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n',
    successStatus: 204,
    successDescription: '**HTTP Status Code:** `204`<br>\nPhone Site deleted.',
  })
  .input(z.object({ siteId: z.string(), transfer_site_id: z.string() }))
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPhoneSitesSiteId = os
  .route({
    method: 'PATCH',
    path: '/phone/sites/{siteId}',
    tags: ['Phone Site'],
    summary: 'Update phone site details',
    description:
      'Sites allow you to organize Zoom Phone users in your organization. Use this API to update information about a specific [site](https://support.zoom.us/hc/en-us/articles/360020809672).\n\n\n**Prerequisites:** <br>\n* Account must have a Pro or a higher plan with Zoom Phone license.\n* **Scope:** `phone:write:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n',
    successStatus: 204,
    successDescription:
      '**HTTP Status Code:** `204` **No Content**<br>\nSite details updated successfully.',
  })
  .input(
    z.object({
      siteId: z.string(),
      name: z.string().meta({ description: 'Name of the site.' }).exactOptional(),
      site_code: z
        .int()
        .meta({
          description:
            '[Site Code](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b).',
        })
        .exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPhoneUsers = os
  .route({
    method: 'GET',
    path: '/phone/users',
    tags: ['Phone'],
    summary: 'List phone users',
    description:
      'List all the users on an account who have been assigned Zoom Phone licenses.<br><br>\n**Prerequisites:**<br>\n* Pro or higher plan with Zoom phone license<br>\n**Scope:** `phone:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
    successDescription:
      '**HTTP Status Code:** `200` **OK**<br>\nPhone users retrieved successfully.',
  })
  .input(
    z.object({
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(100),
        )
        .default(30)
        .exactOptional(),
      next_page_token: z.string().exactOptional(),
      site_id: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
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
        .meta({ description: 'The number of records returned from a single API call.' })
        .exactOptional(),
      total_records: z
        .int()
        .meta({ description: 'The total records found for this query.' })
        .exactOptional(),
      users: z
        .array(
          z.object({
            calling_plans: z
              .array(
                z.object({
                  name: z
                    .string()
                    .meta({ description: 'Name of the calling plan that user is enrolled in.' })
                    .exactOptional(),
                  type: z
                    .string()
                    .meta({ description: 'Type of calling plan that user is enrolled in.' })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            email: z.email().meta({ description: 'Email address of the user.' }).exactOptional(),
            extension_number: z
              .int()
              .meta({ description: "Extension number assigned to the user's Zoom phone number." })
              .exactOptional(),
            id: z
              .string()
              .meta({ description: 'Unique Identifier of the user (userId).' })
              .exactOptional(),
            name: z.string().meta({ description: 'Name of the user.' }).exactOptional(),
            phone_user_id: z
              .string()
              .meta({ description: 'Zoom Phone Identifier of the user.' })
              .exactOptional(),
            site: z
              .object({
                id: z
                  .string()
                  .meta({
                    description:
                      'Unique Identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites).',
                  })
                  .exactOptional(),
                name: z.string().meta({ description: 'Name of the site.' }).exactOptional(),
              })
              .exactOptional(),
            status: z
              .string()
              .meta({
                description:
                  "Displays the status of the user's Zoom Phone license. The value can be either of the following:<br>\n`activate`: Active Zoom phone user.<br>\n`deactivate`: User with Zoom phone license disabled. This type of user can't make or receive calls.",
              })
              .exactOptional(),
          }),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPhoneUsersUserId = os
  .route({
    method: 'GET',
    path: '/phone/users/{userId}',
    tags: ['Phone'],
    summary: "Get user's profile",
    description:
      "Retrieve a user's [zoom phone](https://support.zoom.us/hc/en-us/articles/360001297663-Quickstart-Guide-for-Zoom-Phone-Administrators) profile.\n\n**Scopes:** `phone:read`, `phone:read:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n\n**Prerequisites** :\n1. Business or Enterprise account \n2. A Zoom Phone license",
    successDescription: '**HTTP Status Code:** `200` <br>User profile object returned. ',
  })
  .input(z.object({ userId: z.string() }))
  .output(
    z
      .object({
        calling_plan: z
          .array(
            z.object({
              type: z
                .int()
                .meta({
                  description:
                    'The [type](https://marketplace.zoom.us/docs/api-reference/other-references/plans#zoom-phone-calling-plans) of calling plan. ',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Calling Plan of the user' })
          .exactOptional(),
        email: z.string().meta({ description: 'Email address of the user.' }).exactOptional(),
        extension_number: z.int().meta({ description: 'Extension number' }).exactOptional(),
        id: z.string().meta({ description: 'Zoom User Id.' }).exactOptional(),
        phone_numbers: z
          .array(
            z.object({
              id: z.string().meta({ description: 'Phone Number Id' }).exactOptional(),
              number: z.string().meta({ description: 'Phone number' }).exactOptional(),
            }),
          )
          .exactOptional(),
        phone_user_id: z.string().meta({ description: 'Zoom Phone User Id.' }).exactOptional(),
        site_admin: z
          .boolean()
          .meta({
            description:
              'Indicates whether the user is a [site admin](https://support.zoom.us/hc/en-us/articles/360042099012) or not.',
          })
          .exactOptional(),
        site_id: z
          .string()
          .meta({
            description:
              'Unique Identifier of a [site](https://support.zoom.us/hc/en-us/articles/360020809672).',
          })
          .exactOptional(),
        status: z
          .enum(['activate', 'deactivate'])
          .meta({
            description:
              'The status of the user.<br>\n`activate`: An active user. <br>\n`deactivate`: User has been deactivated from the ZoomPhone system.',
          })
          .exactOptional(),
      })
      .meta({ description: 'Zoom User Profile' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPhoneUsersUserId = os
  .route({
    method: 'PATCH',
    path: '/phone/users/{userId}',
    tags: ['Phone'],
    summary: "Update user's profile",
    description:
      "Update a [Zoom Phone](https://support.zoom.us/hc/en-us/categories/360001370051-Zoom-Phone) user's profile.\n\n**Scopes:** `phone:write` `phone:write:admin`  <br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisite:** \n1. Business or Enterprise account\n2. A Zoom Phone license",
    successStatus: 204,
    successDescription: '**HTTP Status Code:** `204`<br>\nProfile updated.',
  })
  .input(
    z.object({
      userId: z.string(),
      extension_number: z
        .string()
        .meta({
          description:
            'The extension number of the user. The number must be complete (i.e. site number + short extension).',
        })
        .exactOptional(),
      site_id: z
        .string()
        .meta({
          description:
            'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672) where the user should be moved or assigned. ',
        })
        .exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPhoneUsersUserIdCallLogs = os
  .route({
    method: 'GET',
    path: '/phone/users/{userId}/call_logs',
    tags: ['Phone'],
    summary: "Get user's call logs",
    description:
      "Retrieve a [zoom phone](https://support.zoom.us/hc/en-us/articles/360001297663-Quickstart-Guide-for-Zoom-Phone-Administrators) user's call logs.\n\n**Scopes:** `phone:read`, `phone:read:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Prerequisite:** \n1. Business or Enterprise account\n2. A Zoom Phone license",
    successDescription: "**HTTP Status code:** `200`\nUser's call logs returned.",
  })
  .input(
    z.object({
      userId: z.string(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(300),
        )
        .default(30)
        .exactOptional(),
      from: z.iso.date(),
      to: z.iso.date(),
      type: z.enum(['all', 'missed']).exactOptional(),
      next_page_token: z.string().exactOptional(),
      phone_number: z.string().exactOptional(),
      time_type: z.enum(['startTime', 'endTime']).default('startTime').exactOptional(),
    }),
  )
  .output(
    z
      .object({
        call_logs: z
          .array(
            z.object({
              accepted_by: z
                .object({
                  extension_number: z.string().exactOptional(),
                  location: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                  number_type: z.string().exactOptional(),
                  phone_number: z.string().exactOptional(),
                })
                .meta({ description: 'Indicates who accepted the call.' })
                .exactOptional(),
              call_id: z
                .string()
                .meta({ description: 'Unique identifier of the phone call.' })
                .exactOptional(),
              callee_name: z
                .string()
                .meta({ description: 'Contact name of callee' })
                .exactOptional(),
              callee_number: z.string().meta({ description: 'Number of callee' }).exactOptional(),
              callee_number_type: z
                .string()
                .meta({ description: "Type of callee's number. 1 - internal | 2 - external" })
                .exactOptional(),
              caller_name: z
                .string()
                .meta({ description: 'Contact name of caller' })
                .exactOptional(),
              caller_number: z.string().meta({ description: 'Number of caller' }).exactOptional(),
              caller_number_type: z
                .string()
                .meta({ description: "Type of caller's number. 1 - internal | 2 - external" })
                .exactOptional(),
              charge: z
                .string()
                .meta({ description: 'Billing charge for the call.' })
                .exactOptional(),
              client_code: z.string().meta({ description: 'Client code.' }).exactOptional(),
              date_time: z.string().meta({ description: 'Start time of the call' }).exactOptional(),
              direction: z
                .string()
                .meta({ description: 'Direction of the call. "inbound" | "outbound"' })
                .exactOptional(),
              duration: z
                .int()
                .meta({ description: 'Duration of the call in seconds.' })
                .exactOptional(),
              forwarded_by: z
                .object({
                  extension_number: z.string().exactOptional(),
                  location: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                  number_type: z.string().exactOptional(),
                  phone_number: z.string().exactOptional(),
                })
                .meta({ description: 'Indicates where the call was forwarded from.' })
                .exactOptional(),
              forwarded_to: z
                .object({
                  extension_number: z.string().exactOptional(),
                  location: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                  number_type: z.string().exactOptional(),
                  phone_number: z.string().exactOptional(),
                })
                .meta({ description: 'Indicates who the call was forwarded to.' })
                .exactOptional(),
              has_recording: z
                .boolean()
                .meta({ description: 'Whether the call has a recording or not.' })
                .exactOptional(),
              has_voicemail: z
                .boolean()
                .meta({ description: 'Whether the call has voicemail or not.' })
                .exactOptional(),
              id: z.string().meta({ description: 'Call Log ID' }).exactOptional(),
              outgoing_by: z
                .object({
                  extension_number: z.string().exactOptional(),
                  location: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                  number_type: z.string().exactOptional(),
                  phone_number: z.string().exactOptional(),
                })
                .exactOptional(),
              path: z.string().meta({ description: 'Path of the call log.' }).exactOptional(),
              rate: z.string().meta({ description: 'Billing rate for the call.' }).exactOptional(),
              recording_type: z
                .string()
                .meta({
                  description:
                    'Recording type. <br>\n* `1` - On-demand recording.<br>\n* `2` - Automatic recording.',
                })
                .exactOptional(),
              result: z
                .string()
                .meta({
                  description: 'Result of the call. "call_connected" | "recorded" | "no_answer"',
                })
                .exactOptional(),
              site: z
                .object({
                  id: z
                    .string()
                    .meta({
                      description:
                        'Target [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) in which the phone number was assigned. Sites allow you to organize the phone users in your organization. For example, you sites could be created based on different office locations.',
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ description: 'Name of the site where the phone number is assigned.' })
                    .exactOptional(),
                })
                .exactOptional(),
              user_id: z.string().meta({ description: 'User ID or user email.' }).exactOptional(),
              waiting_time: z
                .int()
                .meta({ description: 'Waiting time for the call, in seconds.' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Call Log' })
          .exactOptional(),
        from: z
          .string()
          .meta({ description: 'Date from which you would like to view the logs.' })
          .exactOptional(),
        next_page_token: z
          .string()
          .meta({
            description:
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          })
          .exactOptional(),
        page_count: z.int().meta({ description: 'Total number of pages' }).exactOptional(),
        page_size: z
          .int()
          .meta({
            description: 'The number of records returned within a single API call for each page.',
          })
          .exactOptional(),
        to: z
          .string()
          .meta({ description: 'Date up to which you would like to view the phone log.' })
          .exactOptional(),
        total_records: z
          .int()
          .meta({ description: 'The total number of records returned.' })
          .exactOptional(),
      })
      .meta({ description: 'Phone User Call Logs' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePhoneUsersUserIdCallLogsCallLogId = os
  .route({
    method: 'DELETE',
    path: '/phone/users/{userId}/call_logs/{callLogId}',
    tags: ['Phone'],
    summary: "Delete a user's call log",
    description:
      "Delete a user's [call log](https://support.zoom.us/hc/en-us/articles/360021114452-Viewing-and-identifying-logs).\n\n**Scopes:** `phone:write`, `phone:write:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n**Prerequisites:** \n1. User must belong to a Business or an Enterprise account.\n2. User must hold a Zoom Phone license.",
    successStatus: 204,
    successDescription: '**HTTP Status Code**: `204` <br>\nLog deleted.\n',
  })
  .input(z.object({ userId: z.string(), callLogId: z.string() }))
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPhoneUsersUserIdCallingPlans = os
  .route({
    method: 'POST',
    path: '/phone/users/{userId}/calling_plans',
    tags: ['Phone'],
    summary: 'Assign calling plan to a user',
    description:
      'Assign [calling plan](https://marketplace.zoom.us/docs/api-reference/other-references/plans#zoom-phone-calling-plans) to a [Zoom Phone](https://support.zoom.us/hc/en-us/categories/360001370051-Zoom-Phone) user.\n\n**Scopes**: `phone:write` `phone:write:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisite:** \n1. Business or Enterprise account\n2. A Zoom Phone license\n\n',
    successDescription: '**HTTP Status code:** `200`<br>\nCalling plan assigned successfully.',
  })
  .input(
    z.object({
      userId: z.string(),
      calling_plans: z
        .array(
          z.object({
            type: z
              .string()
              .meta({
                description:
                  '[Type](https://marketplace.zoom.us/docs/api-reference/other-references/plans#zoom-phone-calling-plans) of the calling plan.',
              })
              .exactOptional(),
          }),
        )
        .exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePhoneUsersUserIdCallingPlansType = os
  .route({
    method: 'DELETE',
    path: '/phone/users/{userId}/calling_plans/{type}',
    tags: ['Phone'],
    summary: "Unassign user's calling plan",
    description:
      'Unassign a [calling plan](https://marketplace.zoom.us/docs/api-reference/other-references/plans#zoom-phone-calling-plans) that was previously assigned to a [Zoom Phone](https://support.zoom.us/hc/en-us/categories/360001370051) user.\n\n**Scopes**: `phone:write` `phone:write:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisite:** \n1. Business or Enterprise account\n2. A Zoom Phone license',
    successStatus: 204,
    successDescription: '**HTTP Status Code:** `204` <br>\nCalling plan unassigned successfully.',
  })
  .input(z.object({ userId: z.string(), type: z.string() }))
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPhoneUsersUserIdPhoneNumbers = os
  .route({
    method: 'POST',
    path: '/phone/users/{userId}/phone_numbers',
    tags: ['Phone'],
    summary: 'Assign phone number to user',
    description:
      'Assign a [phone number](https://support.zoom.us/hc/en-us/articles/360020808292-Managing-Phone-Numbers) to a user who has already enabled Zoom Phone. \n\n**Scopes**: `phone:write` `phone:write:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisite:** \n1. Business or Enterprise account\n2. A Zoom Phone license',
    successDescription: '**HTTP Status Code:** `200` <br>\nPhone number assigned successfully. \n',
  })
  .input(
    z.object({
      userId: z.string(),
      phone_numbers: z
        .array(
          z.object({
            id: z.string().meta({ description: 'ID for phone number' }).exactOptional(),
            number: z
              .string()
              .meta({ description: 'Phone number in E164 format.' })
              .exactOptional(),
          }),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      phone_numbers: z
        .array(
          z.object({
            id: z.string().meta({ description: 'ID of the phone number' }).exactOptional(),
            number: z
              .string()
              .meta({ description: 'The phone number that is assigned to the user.' })
              .exactOptional(),
          }),
        )
        .meta({ description: 'Assigned phone number' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePhoneUsersUserIdPhoneNumbersPhoneNumberId = os
  .route({
    method: 'DELETE',
    path: '/phone/users/{userId}/phone_numbers/{phoneNumberId}',
    tags: ['Phone'],
    summary: 'Unassign phone number',
    description:
      "Unassign [phone number](https://support.zoom.us/hc/en-us/articles/360020808292-Managing-Phone-Numbers#h_38ba8b01-26e3-4b1b-a9b5-0717c00a7ca6) of a Zoom phone user. <br>\n\nAfter assigning a phone number, you can remove it if you don't want it to be assigned to anyone.\n\n**Scopes**: `phone:write` `phone:write:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisite:** \n1. Business or Enterprise account\n2. A Zoom Phone license\n3. User must have been previously assigned a Zoom Phone number.",
    successStatus: 204,
    successDescription:
      '**HTTP Status Code:** `204`\nThe phone number has been unassigned successfully.',
  })
  .input(z.object({ userId: z.string(), phoneNumberId: z.string() }))
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPhoneUsersUserIdRecordings = os
  .route({
    method: 'GET',
    path: '/phone/users/{userId}/recordings',
    tags: ['Phone'],
    summary: "Get user's recordings",
    description:
      "Retrieve a user's zoom [phone recordings](https://support.zoom.us/hc/en-us/articles/360021336671-Viewing-Call-History-and-Recordings).\n**Scopes:** `phone:read`, `phone:read:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n**Prerequisite:**\n1. Business or Enterprise account\n2. A Zoom Phone license",
    successDescription: '**HTTP Status Code:** `200`<br>\nUser object returned.',
  })
  .input(
    z.object({
      userId: z.string(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(300),
        )
        .default(30)
        .exactOptional(),
      next_page_token: z.string().exactOptional(),
      from: z.iso.date().exactOptional(),
      to: z.iso.date(),
    }),
  )
  .output(
    z
      .object({
        from: z.iso.date().meta({ description: 'Start date for the query.' }).exactOptional(),
        next_page_token: z
          .string()
          .meta({
            description:
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          })
          .exactOptional(),
        page_count: z.int().meta({ description: 'Total number of pages.' }).exactOptional(),
        page_size: z
          .int()
          .meta({
            description: 'The number of records returned within a single API call for each page.',
          })
          .exactOptional(),
        recordings: z
          .array(
            z.object({
              callee_name: z
                .string()
                .meta({ description: 'Contact name of callee' })
                .exactOptional(),
              callee_number: z.string().meta({ description: 'Number of callee' }).exactOptional(),
              callee_number_type: z
                .string()
                .meta({ description: "Type of callee's number. 1 - internal | 2 - external" })
                .exactOptional(),
              caller_name: z
                .string()
                .meta({ description: 'Contact name of caller' })
                .exactOptional(),
              caller_number: z.string().meta({ description: 'Number of caller' }).exactOptional(),
              caller_number_type: z
                .string()
                .meta({ description: "Type of caller's number. 1 - internal | 2 - external" })
                .exactOptional(),
              date_time: z
                .string()
                .meta({ description: 'Date and time at which the record is received' })
                .exactOptional(),
              direction: z
                .string()
                .meta({ description: 'Direction of the call. "inbound" | "outbound"' })
                .exactOptional(),
              download_url: z
                .string()
                .meta({
                  description:
                    "Download url for the recording. For security purposes, you must provide an OAuth access token in the auth header to download the recording file using this url. <br>\n\nExample request:<br>\n```\ncurl --request GET \\\n  --url {download_url} \\\n  --header 'authorization: Bearer {access_token} \\\n  --header 'content-type: application/json'\n```\n",
                })
                .exactOptional(),
              duration: z
                .string()
                .meta({
                  description:
                    'Duration of the call formatted as hh:mm:ss, for example: `05:01` for five minutes and one second.',
                })
                .exactOptional(),
              id: z.string().meta({ description: 'ID of recording' }).exactOptional(),
            }),
          )
          .meta({ description: 'Recordings' })
          .exactOptional(),
        to: z.iso.date().meta({ description: 'End date.' }).exactOptional(),
        total_records: z
          .int()
          .meta({ description: 'The total number of records returned.' })
          .exactOptional(),
      })
      .meta({ description: 'Phone User Recordings' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPhoneUsersUserIdSettings = os
  .route({
    method: 'GET',
    path: '/phone/users/{userId}/settings',
    tags: ['Phone'],
    summary: "Get user's settings",
    description:
      "Retrieve a user's zoom phone profile [settings](https://support.zoom.us/hc/en-us/articles/360021325712-Configuring-Settings).\n\n**Scopes:** `phone:read`, `phone:read:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisite:**\n1. Business or Enterprise account\n2. A Zoom Phone license",
    successDescription: '**HTTP Status Code:** `200`<br>\nUser Setting object returned.',
  })
  .input(z.object({ userId: z.string() }))
  .output(
    z
      .object({
        area_code: z.string().meta({ description: 'Area Code of User' }).exactOptional(),
        company_number: z
          .string()
          .meta({
            description:
              "The [company number](https://support.zoom.us/hc/en-us/articles/360028553691) can be used by external callers to reach your phone users (by dialing the main company number and the user's extension). It can also be used by phone users as their caller ID when making calls.",
          })
          .exactOptional(),
        desk_phone: z
          .object({
            keys_positions: z
              .object({
                primary_number: z
                  .string()
                  .meta({ description: 'Primary number of the user.' })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .meta({
            description: 'Contains information on phones or devices provisioned for the user.',
          })
          .exactOptional(),
        outbound_caller: z
          .object({
            number: z.string().meta({ description: 'Outbound calling number' }).exactOptional(),
          })
          .meta({ description: 'Outbound Caller Info' })
          .exactOptional(),
        outbound_caller_ids: z
          .object({
            is_default: z
              .boolean()
              .meta({
                description:
                  'Whether the outbound caller ID is the default or not. If `true`, the outbound caller ID is the default caller ID.',
              })
              .exactOptional(),
            name: z.string().meta({ description: 'Outbound caller name.' }).exactOptional(),
            number: z.string().meta({ description: 'Outbound caller number.' }).exactOptional(),
          })
          .exactOptional(),
        voice_mail: z
          .object({
            access_user_id: z
              .string()
              .meta({
                description:
                  'The user that is allowed to access voicemail messages for the extension.',
              })
              .exactOptional(),
            delete: z
              .boolean()
              .meta({
                description:
                  'Specifies whether the user has delete permissions. The default is **false**.',
              })
              .exactOptional(),
            download: z
              .boolean()
              .meta({
                description:
                  'Specifies whether the user has download permissions. The default is **false**.',
              })
              .exactOptional(),
            shared_id: z
              .string()
              .meta({
                description: 'Unique identifier of the shared voicemail that the user can access.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              '[Shared voicemail access](https://support.zoom.us/hc/en-us/articles/360033863991-Sharing-and-controlling-access-to-a-voicemail-inbox) assigned to user.',
          })
          .exactOptional(),
      })
      .meta({ description: 'Phone User Setting' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPhoneUsersUserIdSettingsSettingType = os
  .route({
    method: 'POST',
    path: '/phone/users/{userId}/settings/{settingType}',
    tags: ['Phone'],
    summary: 'Set up shared access',
    description:
      'Phone users can access [shared voicemail inboxes](https://support.zoom.us/hc/en-us/articles/360033863991-Sharing-and-controlling-access-to-a-voicemail-inbox) in the Zoom desktop client, web portal, or provisioned desk phone. Use this API to define the voicemail access permissions of a user.\n\nTo view these settings in the Zoom web portal, navigate to **Admin >Phone System Management> Users & Rooms**. Click the **Users** tab and select **User Settings**. Scroll down to **Voicemail & Call Recordings**.<br>\n\n**Scope**:`phone:write:admin`<br>\n<br>**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n\n\n**Prerequisites**: <br>\nBusiness or Enterprise Account',
    successStatus: 201,
    successDescription: '**HTTP Status Code** `201` <br>\nCreated Successfully.',
  })
  .input(
    z.object({
      userId: z.string(),
      settingType: z.string(),
      voice_mail: z
        .object({
          access_user_id: z
            .string()
            .meta({
              description:
                'Specify the user ID of a user with whom to share voicemail access permissions. ',
            })
            .exactOptional(),
          delete: z
            .boolean()
            .meta({
              description:
                'Specifies whether the user has delete permissions. The default is **false**.',
            })
            .exactOptional(),
          download: z
            .boolean()
            .meta({
              description:
                'Specifies whether the user has download permissions. The default is **false**.',
            })
            .exactOptional(),
        })
        .meta({ description: 'Update the voicemail setting.' })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      voice_mail: z
        .object({
          access_user_id: z
            .string()
            .meta({
              description:
                'The user that is allowed to access voicemail messages for the extension.',
            })
            .exactOptional(),
          delete: z
            .boolean()
            .meta({
              description:
                'Specifies whether the user has delete permissions. The default is **false**.',
            })
            .exactOptional(),
          download: z
            .boolean()
            .meta({
              description:
                'Specifies whether the user has download permissions. The default is **false**.',
            })
            .exactOptional(),
          shared_id: z
            .string()
            .meta({ description: 'Unique identifier of the voicemail that the user can access.' })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePhoneUsersUserIdSettingsSettingType = os
  .route({
    method: 'DELETE',
    path: '/phone/users/{userId}/settings/{settingType}',
    tags: ['Phone'],
    summary: 'Remove shared access',
    description:
      'Remove the shared voicemail access settings that were previously assigned to a user. \n\nTo view these settings in your Zoom web portal, navigate to **Admin >Phone System Management> Users & Rooms**. Click the **Users** tab and select **User Settings**. Scroll down to **Voicemail & Call Recordings**.<br>\n\n**Scope**: `phone:write:admin`<br><br>\n**Prerequisites**:<br>\n* Business or enterprise Account<br>\n<br>**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n',
    successStatus: 204,
    successDescription: '**HTTP Status Code:** `204`<br>\nNo Content<br>',
  })
  .input(z.object({ userId: z.string(), settingType: z.string(), shared_id: z.string() }))
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPhoneUsersUserIdSettingsSettingType = os
  .route({
    method: 'PATCH',
    path: '/phone/users/{userId}/settings/{settingType}',
    tags: ['Phone'],
    summary: 'Update shared access',
    description:
      'Phone users can access [shared voicemail inboxes](https://support.zoom.us/hc/en-us/articles/360033863991-Sharing-and-controlling-access-to-a-voicemail-inbox) in the Zoom desktop client, web portal, or provisioned desk phone. Use this API to update the voicemail access permissions of a user.\n\nTo view these settings in the Zoom web portal, navigate to **Admin >Phone System Management> Users & Rooms**. Click the **Users** tab and select **User Settings**. Scroll down to **Voicemail & Call Recordings**.<br>\n\n**Scope**: <br>`phone:write:admin`<br>\n<br>**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n\n\n**Prerequisites**:<br>\nBusiness or Enterprise Account',
    successStatus: 204,
    successDescription: '**HTTP Status Code:** `204`<br>\nNo Content<br>',
  })
  .input(
    z.object({
      settingType: z.string(),
      userId: z.string(),
      voice_mail: z
        .object({
          access_user_id: z
            .string()
            .meta({
              description:
                'Specify the user ID of the user whose voicemail permissions need to be updated.',
            })
            .exactOptional(),
          delete: z
            .boolean()
            .meta({
              description:
                'Specify whether the user has delete permissions. The default is **false**.',
            })
            .exactOptional(),
          download: z
            .boolean()
            .meta({
              description:
                'Specify whether the user has download permissions. The default is **false**.',
            })
            .exactOptional(),
          shared_id: z
            .string()
            .meta({ description: '\nSpecify the ID of the voicemail.' })
            .exactOptional(),
        })
        .meta({ description: 'Update the voicemail setting.' })
        .exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPhoneUsersUserIdVoiceMails = os
  .route({
    method: 'GET',
    path: '/phone/users/{userId}/voice_mails',
    tags: ['Phone'],
    summary: "Get user's voicemails",
    description:
      "Retrieve a user's Zoom Phone voicemails. \n\n**Scopes:** `phone:read`, `phone:read:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n**Prerequisite:**\n1. Business or Enterprise account\n2. A Zoom Phone license",
    successDescription: '**HTTP Status Code:** `200`<br>\nUser object returned.',
  })
  .input(
    z.object({
      userId: z.string(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(300),
        )
        .default(30)
        .exactOptional(),
      status: z.enum(['all', 'read', 'unread']).default('all').exactOptional(),
      next_page_token: z.string().exactOptional(),
      from: z.iso.date().exactOptional(),
      to: z.iso.date(),
    }),
  )
  .output(
    z
      .object({
        from: z.iso.date().meta({ description: 'Start date for the query.' }).exactOptional(),
        next_page_token: z
          .string()
          .meta({
            description:
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          })
          .exactOptional(),
        page_count: z.int().meta({ description: 'Total number of page' }).exactOptional(),
        page_size: z.int().meta({ description: 'Size of each page' }).exactOptional(),
        to: z.iso.date().meta({ description: 'End date.' }).exactOptional(),
        total_records: z.int().meta({ description: 'Total number of records' }).exactOptional(),
        voice_mails: z
          .array(
            z.object({
              callee_name: z
                .string()
                .meta({ description: 'Contact name of callee' })
                .exactOptional(),
              callee_number: z.string().meta({ description: 'Number of callee' }).exactOptional(),
              callee_number_type: z
                .string()
                .meta({ description: "Type of callee's number. 1 - internal | 2 - external" })
                .exactOptional(),
              caller_name: z
                .string()
                .meta({ description: 'Contact name of caller' })
                .exactOptional(),
              caller_number: z.string().meta({ description: 'Number of caller ' }).exactOptional(),
              caller_number_type: z
                .string()
                .meta({ description: "Type of caller's number. 1 - internal | 2 - external" })
                .exactOptional(),
              date_time: z
                .string()
                .meta({ description: 'Date the voice mail started' })
                .exactOptional(),
              download_url: z
                .string()
                .meta({ description: 'Download url of attachment' })
                .exactOptional(),
              duration: z
                .string()
                .meta({
                  description:
                    'Duration of the voice mail, formatted as hh:mm:ss, for example: `06:30` for six minutes and thirty seconds.',
                })
                .exactOptional(),
              id: z.string().meta({ description: 'Id of voice mail' }).exactOptional(),
              status: z
                .enum(['read', 'unread'])
                .meta({ description: "Status of the voice mail. Can be either 'read' or 'unread'" })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Voice Mails' })
          .exactOptional(),
      })
      .meta({ description: 'Phone User Voice Mails' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePhoneVoiceMailsVoicemailId = os
  .route({
    method: 'DELETE',
    path: '/phone/voice_mails/{voicemailId}',
    tags: ['Phone'],
    summary: 'Delete a voicemail',
    description:
      'Delete a [voicemail message](https://support.zoom.us/hc/en-us/articles/360021400211-Managing-voicemail-messages) from a Zoom account.\n\n**Scope:** `phone:write:admin` or `phone:write`\n\n\n**Prerequisite**:\n* The account must have activted Zoom Phone license.\n\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n\n',
    successStatus: 204,
    successDescription: '**HTTP Status Code:** `204` **No Content**\n\nVoicemail deleted.',
  })
  .input(z.object({ voicemailId: z.string() }))
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
