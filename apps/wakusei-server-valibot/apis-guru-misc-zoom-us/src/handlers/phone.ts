import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Provide a name to help identify the auto receptionist.'),
      ),
      site_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Unique identifier of the site where the auto receptionist is to be assigned. This field is required only if you have [multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) enabled.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        extension_number: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(' Extension number assigned to the auto receptionist.'),
        ),
        id: v.pipe(
          v.string(),
          v.description('Auto receptionist ID. Unique Identifier of the auto receptionist.'),
        ),
        name: v.pipe(v.string(), v.description(' Name of the auto receptionist.')),
      }),
    ),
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
    v.object({
      autoReceptionistId: v.string(),
      extension_number: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Extension number to be assigned to the auto receptionist. If site code is enabled, provide the short extension number instead.',
          ),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(32)),
          v.description('Display name of the auto receptionist.'),
        ),
      ),
    }),
  )
  .output(v.any())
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
    v.object({
      autoReceptionistId: v.string(),
      phone_numbers: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                id: v.pipe(v.string(), v.description('Unique Identifier of the Phone number.')),
                number: v.pipe(v.string(), v.description('Phone number in e164 format.')),
              }),
            ),
          ),
          v.description(
            'Provide either the unique identifier of the Phone Number  in the `id` field or provide the phone number in the `number` field.',
          ),
        ),
      ),
    }),
  )
  .output(v.any())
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
  .input(v.object({ autoReceptionistId: v.string() }))
  .output(v.any())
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
  .input(v.object({ autoReceptionistId: v.string(), phoneNumberId: v.string() }))
  .output(v.any())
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
    v.object({
      next_page_token: v.optional(v.string()),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(100),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      blocked_list: v.optional(
        v.array(
          v.partial(
            v.object({
              block_type: v.pipe(
                v.picklist(['inbound', 'outbound']),
                v.description(
                  'Block type.<br>\n`inbound`: The blocked number or numbers with the specifie prefix are prevented from calling in to phone users.<br><br>\n`outbound`: The phone users  are prevented from calling the blocked number or numbers with the specified prefix.',
                ),
              ),
              comment: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(255)),
                v.description(
                  'Provide a comment to help you identify the blocked number or prefix.',
                ),
              ),
              id: v.pipe(v.string(), v.description('Unique identifier of the blocked list.')),
              match_type: v.pipe(
                v.picklist(['phoneNumber', 'prefix']),
                v.description(
                  'Indicates the match type for the blocked list. The values can be one of the following:<br>\n`phoneNumber`: Indicates that only a specific phone number that is shown in the `phone_number` field is blocked.<br><br>\n`prefix`: Indicates that all numbers starting with prefix that is shown in the `phone_number` field are blocked.',
                ),
              ),
              phone_number: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(50)),
                v.description(
                  'The phone number to be blocked if you passed "phoneNumber" as the value for the `match_type` field. If you passed "prefix" as the value for the `match_type` field, provide the prefix of the phone number here including the country code. For example, entering 1905 blocks numbers with country code 1 and area code 905. ',
                ),
              ),
              status: v.pipe(
                v.picklist(['active', 'inactive']),
                v.description(
                  'Indicates whether the blocking is active or inactive. <br>\n`active`: The blocked list is active.<br>\n`inactive`: The blocked list is inactive.',
                ),
              ),
            }),
          ),
        ),
      ),
      next_page_token: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          ),
        ),
      ),
      page_size: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.maxValue(100)), 30),
        v.description('The total number of records returned from a single API call.'),
      ),
      total_records: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total number of records found for this query.'),
        ),
      ),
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
    v.partial(
      v.object({
        block_type: v.pipe(
          v.picklist(['inbound', 'outbound']),
          v.description(
            'State whether you want the block type to be inbound or outbound.<br>\n`inbound`: Pass this value to prevent the blocked number or prefix from calling in to phone users.<br>\n`outbound`: Pass this value to prevent phone users from calling the blocked number or prefix.',
          ),
        ),
        comment: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('Provide a comment to help you identify the blocked number or prefix.'),
        ),
        match_type: v.pipe(
          v.picklist(['phoneNumber', 'prefix']),
          v.description(
            'Specify the match type for the blocked list. The values can be one of the following:<br><br>\n`phoneNumber`: Choose this option (Phone Number Match) if you want to block a specific phone number. Then, in the `phone_number` field, provide the phone number along with the country code.<br><br>\n`prefix`: Choose this option (Prefix Match) if you want to block all numbers with a specific country code and area code. Next, in the `phone_number` field, enter a country code as part of the prefix. For example, entering 1907 blocks numbers with country code 1 and area code 907.',
          ),
        ),
        phone_number: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(50)),
          v.description(
            'The phone number to be blocked if you passed "phoneNumber" as the value for the `match_type` field. If you passed "prefix" as the value for the `match_type` field, provide the prefix of the phone number here including the country code. For example, entering 1905 blocks numbers with country code 1 and area code 905. ',
          ),
        ),
        status: v.pipe(
          v.picklist(['active', 'inactive']),
          v.description(
            'Enable or disable the blocking. One of the following values are allowed:<br>\n`active`: Keep the blocking active.<br>\n`inactive`: Disable the blocking.',
          ),
        ),
      }),
    ),
  )
  .output(
    v.partial(
      v.object({ id: v.pipe(v.string(), v.description('Unique identifier of the blocked list.')) }),
    ),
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
  .input(v.object({ blockedListId: v.string() }))
  .output(
    v.partial(
      v.object({
        block_type: v.pipe(
          v.picklist(['inbound', 'outbound']),
          v.description(
            'Block type.<br>\n`inbound`: The blocked number or numbers with the specifie prefix are prevented from calling in to phone users.<br><br>\n`outbound`: The phone users  are prevented from calling the blocked number or numbers with the specified prefix.',
          ),
        ),
        comment: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('Provide a comment to help you identify the blocked number or prefix.'),
        ),
        id: v.pipe(v.string(), v.description('Unique identifier of the blocked list.')),
        match_type: v.pipe(
          v.picklist(['phoneNumber', 'prefix']),
          v.description(
            'Indicates the match type for the blocked list. The values can be one of the following:<br>\n`phoneNumber`: Indicates that only a specific phone number that is shown in the `phone_number` field is blocked.<br><br>\n`prefix`: Indicates that all numbers starting with prefix that is shown in the `phone_number` field are blocked.',
          ),
        ),
        phone_number: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(50)),
          v.description(
            'The phone number or the prefix number that is blocked based on the `match_type`.',
          ),
        ),
        status: v.pipe(
          v.picklist(['active', 'inactive']),
          v.description(
            'Indicates whether the blocking is active or inactive. <br>\n`active`: The blocked list is active.<br>\n`inactive`: The blocked list is inactive.',
          ),
        ),
      }),
    ),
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
  .input(v.object({ blockedListId: v.string() }))
  .output(v.any())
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
    v.object({
      blockedListId: v.string(),
      block_type: v.optional(
        v.pipe(
          v.picklist(['inbound', 'outbound']),
          v.description(
            'State whether you want the block type to be inbound or outbound.<br>\n`inbound`: Pass this value to prevent the blocked number or prefix from calling in to phone users.<br>\n`outbound`: Pass this value to prevent phone users from calling the blocked number or prefix.',
          ),
        ),
      ),
      comment: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('Provide a comment to help you identify the blocked number or prefix.'),
        ),
      ),
      match_type: v.optional(
        v.pipe(
          v.picklist(['phoneNumber', 'prefix']),
          v.description(
            'Specify the match type for the blocked list. The values can be one of the following:<br><br>\n`phoneNumber`: Choose this option (Phone Number Match) if you want to block a specific phone number. Then, in the `phone_number` field, provide the phone number along with the country code.<br><br>\n`prefix`: Choose this option (Prefix Match) if you want to block all numbers with a specific country code and area code. Next, in the `phone_number` field, enter a country code as part of the prefix. For example, entering 1907 blocks numbers with country code 1 and area code 907.',
          ),
        ),
      ),
      phone_number: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(50)),
          v.description(
            'The phone number to be blocked if you passed "phoneNumber" as the value for the `match_type` field. If you passed "prefix" as the value for the `match_type` field, provide the prefix of the phone number here including the country code. For example, entering 1905 blocks numbers with country code 1 and area code 905. ',
          ),
        ),
      ),
      status: v.optional(
        v.pipe(
          v.picklist(['active', 'inactive']),
          v.description(
            'Enable or disable the blocking. One of the following values are allowed:<br>\n`active`: Keep the blocking active.<br>\n`inactive`: Disable the blocking.',
          ),
        ),
      ),
    }),
  )
  .output(v.any())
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
    v.object({
      carrier: v.pipe(v.string(), v.description('Name of the carrier.')),
      phone_numbers: v.pipe(
        v.array(v.string()),
        v.description('Phone number(s) to be added to Zoom. The value should be in e164 format.'),
      ),
      site_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Unique identifier of the site. This field is only required if you have enabled multiple sites in the account. See [Managing multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) or [Adding a site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites#h_05c88e35-1593-491f-b1a8-b7139a75dc15) for details.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        phone_numbers: v.array(
          v.partial(
            v.object({
              id: v.pipe(v.string(), v.description('Unique identifier of the phone number.')),
              number: v.pipe(v.string(), v.description('Phone number in e164 format.')),
            }),
          ),
        ),
      }),
    ),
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
    v.object({
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 300 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(300),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
      from: v.optional(v.string()),
      to: v.optional(v.string()),
      type: v.optional(v.string()),
      next_page_token: v.optional(v.string()),
      path: v.optional(v.string()),
      time_type: v.optional(v.optional(v.picklist(['startTime', 'endTime']), 'startTime')),
      site_id: v.optional(v.string()),
    }),
  )
  .output(
    v.pipe(
      v.partial(
        v.object({
          call_logs: v.pipe(
            v.array(
              v.partial(
                v.object({
                  answer_start_time: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description(
                      "GMT date and time at which the inbound call was answered. The value of this field is in `yyyy-MM-dd'T'HH:mm:ss'Z'` format.\n\t\t",
                    ),
                  ),
                  call_id: v.pipe(
                    v.string(),
                    v.description('Unique identifier of the phone call.'),
                  ),
                  call_type: v.pipe(
                    v.picklist(['voip', 'pstn', 'tollfree', 'international', 'contactCenter']),
                    v.description(
                      'The type of call:\n*`voip` (Voice over IP)\n*`pstn` (Public Switched Telephone Network)\n*`tollfree`\n*`international`\n*`contactCenter`',
                    ),
                  ),
                  callee_name: v.pipe(v.string(), v.description('Contact name of callee')),
                  callee_number: v.pipe(v.string(), v.description('Number of callee')),
                  callee_number_type: v.pipe(
                    v.string(),
                    v.description("Type of callee's number. 1 - internal | 2 - external"),
                  ),
                  caller_name: v.pipe(v.string(), v.description('Contact name of caller')),
                  caller_number: v.pipe(v.string(), v.description('Number of caller')),
                  caller_number_type: v.pipe(
                    v.string(),
                    v.description("Type of caller's number. 1 - internal | 2 - external"),
                  ),
                  charge: v.pipe(v.string(), v.description('Billing charge for the call.')),
                  client_code: v.pipe(v.string(), v.description('Client code.')),
                  date_time: v.pipe(v.string(), v.description('Start time of the call')),
                  direction: v.pipe(
                    v.string(),
                    v.description('Direction of the call. "inbound" | "outbound"'),
                  ),
                  duration: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Duration of the call in seconds.'),
                  ),
                  id: v.pipe(v.string(), v.description('Call Log ID')),
                  owner: v.partial(
                    v.object({
                      extension_number: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description("The owner's extension number."),
                      ),
                      id: v.pipe(v.string(), v.description('The owner ID.')),
                      name: v.pipe(v.string(), v.description('The owner name.')),
                      type: v.pipe(
                        v.picklist([
                          'user',
                          'callQueue',
                          'autoReceptionist',
                          'commonAreaPhone',
                          'sharedLineGroup',
                        ]),
                        v.description(
                          'The owner type:\n*`user`\n*`callQueue`\n*`autoReceptionist`\n*`commonAreaPhone`\n*`sharedLineGroup`',
                        ),
                      ),
                    }),
                  ),
                  path: v.pipe(v.string(), v.description('Path of the call. ')),
                  rate: v.pipe(v.string(), v.description('Billing rate for the call.')),
                  recording_id: v.pipe(
                    v.string(),
                    v.description('Unique identifier of the call recording.'),
                  ),
                  recording_type: v.pipe(
                    v.union([v.literal(1), v.literal(2)]),
                    v.description('Type of call recording:<br>\n`1` OnDemand<br>\n`2` Automatic'),
                  ),
                  result: v.pipe(
                    v.string(),
                    v.description(
                      'Result of the call. "call_connected" | "recorded" | "no_answer"',
                    ),
                  ),
                  site: v.partial(
                    v.object({
                      id: v.pipe(
                        v.string(),
                        v.description(
                          'Target [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) in which the phone number was assigned. Sites allow you to organize the phone users in your organization. For example, you sites could be created based on different office locations.',
                        ),
                      ),
                      name: v.pipe(
                        v.string(),
                        v.description('Name of the site where the phone number is assigned.'),
                      ),
                    }),
                  ),
                  user_id: v.pipe(v.string(), v.description('User ID of the call log owner.')),
                  waiting_time: v.pipe(
                    v.string(),
                    v.description(
                      'Duration that a  **call queue member** takes to answer a call from the time it started ringing. The value of the duration is in seconds.\n\t\t\t',
                    ),
                  ),
                }),
              ),
            ),
            v.description('Call Log'),
          ),
          from: v.pipe(
            v.string(),
            v.description('Date from which you would like to view the logs.'),
          ),
          next_page_token: v.pipe(
            v.string(),
            v.description(
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
            ),
          ),
          page_count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Total number of pages'),
          ),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of records returned within a single API call for each page.'),
          ),
          to: v.pipe(
            v.string(),
            v.description('Date up to which you would like to view the phone log.'),
          ),
          total_records: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The total number of records returned.'),
          ),
        }),
      ),
      v.description('Account Call Logs'),
    ),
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
    v.object({
      next_page_token: v.optional(v.string()),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(100),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        call_queues: v.array(
          v.partial(
            v.object({
              extension_number: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Extension number assigned to the queue.'),
              ),
              id: v.pipe(v.string(), v.description('Unique Identifier of the Call Queue.')),
              name: v.pipe(v.string(), v.description('Name of the Call Queue.')),
              phone_numbers: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      id: v.pipe(
                        v.string(),
                        v.description('Unique Identifier of the Phone number assigned.'),
                      ),
                      number: v.pipe(v.string(), v.description('Phone number.')),
                      source: v.pipe(v.picklist(['internal', 'external']), v.description('Source')),
                    }),
                  ),
                ),
                v.description('Phone number(s) assigned to the call queue.'),
              ),
              site: v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description(
                      'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) where the Call Queue is assigned. ',
                    ),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.description(
                      'Name of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites).',
                    ),
                  ),
                }),
              ),
              status: v.pipe(
                v.picklist(['active', 'inactive']),
                v.description(
                  'Status of the Call Queue.<br>`active`: Call queue is enabled and active.<br>`inactive`: Call queue is inactive. Inactive call queues cannot be called but will retain its settings and appear in the [Call Queues](https://zoom.us/pbx/page/telephone/groups#/groups) page.',
                ),
              ),
            }),
          ),
        ),
        next_page_token: v.pipe(
          v.string(),
          v.description(
            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          ),
        ),
        page_size: v.pipe(
          v.pipe(v.number(), v.integer(), v.maxValue(100)),
          v.description('The number of records returned from a single API call.'),
        ),
        total_records: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total number of records found for this query.'),
        ),
      }),
    ),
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
    v.object({
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(32)),
          v.description('Description for the Call Queue.'),
        ),
      ),
      extension_number: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Phone extension number for the site.<br>\n\nIf a site code has been [assigned](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b) to the site, provide the short extension number instead of the original extension number..',
          ),
        ),
      ),
      members: v.optional(
        v.pipe(
          v.partial(
            v.object({
              common_area_phone_ids: v.pipe(
                v.array(v.string()),
                v.description(
                  '**Optional**<br>\nUnique identifier of the [Common Area Phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones). This can be retrieved from the List Common Area Phones API.',
                ),
              ),
              users: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      email: v.pipe(
                        v.pipe(v.string(), v.email()),
                        v.description(
                          'Email address of the user. This can be retrieved from the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
                        ),
                      ),
                      id: v.pipe(
                        v.string(),
                        v.description(
                          'User Id of the user. This can be retrieved from the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
                        ),
                      ),
                    }),
                  ),
                ),
                v.description(
                  'Users object. Provide either the id (userId) field or the email address of the user.',
                ),
              ),
            }),
          ),
          v.description(
            'A list of one or more phone users to be included in the call queue. Provide either users or common area phone(s). Provide at least one user in the users object.',
          ),
        ),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        v.description('Name of the Call Queue.'),
      ),
      site_id: v.pipe(
        v.string(),
        v.description(
          'Unique identifier of the site. Required only if [multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) have been enabled. This can be retrieved from the [List Phone Sites](https://marketplace.zoom.us/docs/api-reference/zoom-api/phone-site/listphonesites) API.',
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        extension_number: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Extension number assigned for the Call Queue.'),
        ),
        id: v.pipe(v.string(), v.description('Unique Identifier of the Call Queue.')),
        name: v.pipe(v.string(), v.description('Name of the Call Queue.')),
        status: v.pipe(
          v.string(),
          v.description(
            'Status of the Call Queue.<br>\n`active`: Call queue is enabled and active.<br>\n`inactive`: Call queue is inactive. Inactive call queues cannot be called but will retain its settings and appear in the [Call Queues](https://zoom.us/pbx/page/telephone/groups#/groups) page.',
          ),
        ),
      }),
    ),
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
  .input(v.object({ callQueueId: v.string() }))
  .output(
    v.partial(
      v.object({
        extension_number: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Extension number assigned to the Call Queue.'),
        ),
        id: v.pipe(v.string(), v.description('Unique Identifier of the Call Queue.')),
        members: v.partial(
          v.object({
            common_area_phones: v.array(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description(
                      'Unique Identifier of the [Common Area Phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones).',
                    ),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.description(
                      'Name of the [Common Area Phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones).',
                    ),
                  ),
                }),
              ),
            ),
            users: v.array(
              v.partial(
                v.object({
                  id: v.pipe(v.string(), v.description('User ID: Unique Identifier of the user.')),
                  level: v.pipe(
                    v.picklist(['manager', 'user']),
                    v.description(
                      'Level of the user. The value can be one of the following:<br>\n`manager`: A call queue manager has the privilege to change call queue settings, policy settings and manage recordings and voicemail inbox. There can only be one manager for each call queue.<br><br>\n`user`: Regular user without the privileges of a manager.',
                    ),
                  ),
                  name: v.pipe(v.string(), v.description('Name of the user.')),
                  receive_call: v.pipe(
                    v.boolean(),
                    v.description('Determines whether the user can receive calls or not.'),
                  ),
                }),
              ),
            ),
          }),
        ),
        name: v.pipe(v.string(), v.description('Name of the Call Queue.')),
        phone_numbers: v.array(
          v.partial(
            v.object({
              id: v.pipe(v.string(), v.description('Unique Identifier of the number.')),
              number: v.pipe(v.string(), v.description('Phone number.')),
              source: v.pipe(v.picklist(['internal', 'external']), v.description('Source')),
            }),
          ),
        ),
        site: v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.description(
                'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) where the Call Queue is assigned.',
              ),
            ),
            name: v.pipe(
              v.string(),
              v.description(
                'Name of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites).',
              ),
            ),
          }),
        ),
        status: v.pipe(
          v.picklist(['active', 'inactive']),
          v.description('Status of the Call Queue.'),
        ),
      }),
    ),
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
  .input(v.object({ callQueueId: v.string() }))
  .output(v.any())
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
    v.object({
      callQueueId: v.string(),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(32)),
          v.description('Description for the Call Queue.'),
        ),
      ),
      extension_number: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Phone extension number for the site.<br>\n\nIf a site code has been [assigned](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b) to the site, provide the short extension number instead of the original extension number.',
          ),
        ),
      ),
      name: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(32)), v.description('Name of the Call Queue.')),
      ),
      site_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) where the Call Queue is assigned.',
          ),
        ),
      ),
      status: v.optional(
        v.pipe(
          v.picklist(['active', 'inactive']),
          v.description('Status of the Call Queue. Allowed values:<br>\n`active`<br>\n`inactive`'),
        ),
      ),
      timezone: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '[Timezone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) of the Call Queue.',
          ),
        ),
      ),
    }),
  )
  .output(v.any())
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
    v.object({
      callQueueId: v.string(),
      member_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Unique Identifier (userId) or email address of the user who will be the new call queue manager.',
          ),
        ),
      ),
    }),
  )
  .output(v.any())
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
    v.object({
      callQueueId: v.string(),
      members: v.optional(
        v.pipe(
          v.partial(
            v.object({
              common_area_phone_ids: v.pipe(
                v.array(v.string()),
                v.description(
                  'Array of one or more Common Area Phone Ids of the Common Area Phone(s) that you would like to add to the Call Queue.',
                ),
              ),
              users: v.array(
                v.partial(
                  v.object({
                    email: v.pipe(
                      v.pipe(v.string(), v.email()),
                      v.description('Email address of the user.'),
                    ),
                    id: v.pipe(
                      v.string(),
                      v.description('User ID: Unique Identifier of the user.'),
                    ),
                  }),
                ),
              ),
            }),
          ),
          v.description('A maximum of 10 members can be added at a time.'),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({})))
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
  .input(v.object({ callQueueId: v.string() }))
  .output(v.any())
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
  .input(v.object({ callQueueId: v.string(), memberId: v.string() }))
  .output(v.any())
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
    v.object({
      callQueueId: v.string(),
      phone_numbers: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                id: v.pipe(v.string(), v.description('Unique Identifier of the phone number.')),
                number: v.pipe(v.string(), v.description('Phone number.')),
              }),
            ),
          ),
          v.description(
            'Provide either the `id` or the `number` field. Only a max of 5 numbers can be assigned to a call queue at a time.',
          ),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({})))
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
  .input(v.object({ callQueueId: v.string() }))
  .output(v.partial(v.object({})))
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
  .input(v.object({ callQueueId: v.string(), phoneNumberId: v.string() }))
  .output(v.partial(v.object({})))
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
    v.object({
      callQueueId: v.string(),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 300 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(300),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
      next_page_token: v.optional(v.string()),
      from: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      to: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        from: v.pipe(v.string(), v.description('Start date.')),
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
        recordings: v.array(
          v.partial(
            v.object({
              callee_name: v.pipe(v.string(), v.description('Contact name of the callee.')),
              callee_number: v.pipe(v.string(), v.description('Name of the callee.')),
              callee_number_type: v.pipe(
                v.string(),
                v.description('Phone number type of the callee.<br>`1`- Internal<br>`2`- External'),
              ),
              caller_name: v.pipe(v.string(), v.description('Name of the caller.')),
              caller_number: v.pipe(v.string(), v.description('Phone number of the caller.')),
              caller_number_type: v.pipe(
                v.string(),
                v.description('Phone number type of the caller.<br>`1`- Internal<br>`2`- External'),
              ),
              date_time: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description('Date of the recording.'),
              ),
              direction: v.pipe(
                v.string(),
                v.description(
                  'Direction of call. The value of this field can be either `outbound` or `inbound`.',
                ),
              ),
              download_url: v.pipe(
                v.string(),
                v.description('URL using which the recording can be downloaded.'),
              ),
              duration: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Duration of the call.'),
              ),
              id: v.pipe(v.string(), v.description('Unique Identifier of the recording.')),
            }),
          ),
        ),
        to: v.pipe(v.string(), v.description('End date.')),
        total_records: v.pipe(
          v.string(),
          v.description('The total number of records returned for this API call.'),
        ),
      }),
    ),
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
    v.partial(
      v.object({
        calling_plans: v.array(
          v.partial(
            v.object({
              assigned: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Total number of plan used.'),
              ),
              available: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Remaining number of calling plans that can be assigned.'),
              ),
              name: v.pipe(v.string(), v.description('Name of the plan.')),
              subscribed: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Total number of plan subscriptions bought.'),
              ),
              type: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Plan type. Refer to the Plan Number section [here](https://marketplace.zoom.us/docs/api-reference/other-references/plans#zoom-phone-calling-plans).',
                ),
              ),
            }),
          ),
        ),
      }),
    ),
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
    v.object({
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(100),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
      next_page_token: v.optional(v.string()),
    }),
  )
  .output(
    v.object({
      common_area_phones: v.optional(
        v.array(
          v.partial(
            v.object({
              calling_plans: v.array(
                v.partial(
                  v.object({
                    name: v.pipe(v.string(), v.description('Plan name.')),
                    type: v.pipe(
                      v.string(),
                      v.description(
                        '[Plan Number](https://marketplace.zoom.us/docs/api-reference/other-references/plans#zoom-phone-calling-plans).',
                      ),
                    ),
                  }),
                ),
              ),
              device_type: v.pipe(
                v.string(),
                v.description(
                  'Type of device (manufacturer name + model name). Refer to the table here for a list of [supported devices](https://marketplace.zoom.us/docs/api-reference/other-references/zoomphone-supporteddevice).',
                ),
              ),
              display_name: v.pipe(
                v.string(),
                v.description('Display name of the common area phone.'),
              ),
              id: v.pipe(v.string(), v.description('Unique Identifier of the common area phone.')),
              mac_address: v.pipe(v.string(), v.description(' Mac address or serial number.')),
              phone_numbers: v.array(
                v.partial(
                  v.object({
                    id: v.pipe(v.string(), v.description('Unique Identifier of the Phone number.')),
                    number: v.pipe(v.string(), v.description('Phone number.')),
                    source: v.pipe(
                      v.picklist(['internal', 'external']),
                      v.description(
                        'Phone number source. The value can be either `internal` or `external`.',
                      ),
                    ),
                  }),
                ),
              ),
              site: v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description(
                      'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) to which the common area desk phone is assigned.',
                    ),
                  ),
                  name: v.pipe(v.string(), v.description('Name of the site.')),
                }),
              ),
              status: v.pipe(
                v.string(),
                v.description(
                  'Status of the common area phone. It can be either `online` or `offline`.',
                ),
              ),
            }),
          ),
        ),
      ),
      next_page_token: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          ),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Total number of records returned from a single API call.'),
        ),
      ),
      total_records: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.maxValue(100)), 30),
        v.description('Total number of records found for this query.'),
      ),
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
    v.object({
      description: v.optional(
        v.pipe(v.string(), v.description('Description for the common area phone.')),
      ),
      display_name: v.pipe(v.string(), v.description('Display name of the Common area phone.')),
      extension_number: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Extension number assigned to the common area phone. If site code is enabled, provide the short extension number instead.',
        ),
      ),
      mac_address: v.pipe(
        v.string(),
        v.description(
          'Mac Address (serial number) of the common area desk phone. These examples show the formats supported: `64-16-7f-37-90-92` or `64167f379092`',
        ),
      ),
      model: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'Device Model name. Refer to the "Model Name" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/zoomphone-supporteddevice) table.',
          ),
        ),
      ),
      site_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672). This can be retrieved from the [List Phone Sites](https://marketplace.zoom.us/docs/api-reference/zoom-api/phone-site/listphonesites) API.',
          ),
        ),
      ),
      time_zone: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '[Timezone ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists) for the common area phone.',
          ),
        ),
      ),
      type: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description(
          'Phone device manufacturer name. Refer to the "Manufacturer Name" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/zoomphone-supporteddevice) table.',
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        display_name: v.pipe(v.string(), v.description('Display name of the common area phone.')),
        id: v.pipe(v.string(), v.description('Unique Identifier of the common area phone.')),
      }),
    ),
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
  .input(v.object({ commonAreaPhoneId: v.string() }))
  .output(
    v.partial(
      v.object({
        device_type: v.pipe(
          v.string(),
          v.description('Type of device (manufacturer name + model name).'),
        ),
        id: v.pipe(v.string(), v.description('Unique Identifier of the common area phone.')),
        mac_address: v.pipe(v.string(), v.description(' Mac address or serial number.')),
        name: v.pipe(v.string(), v.description('Display name of the common area phone.')),
        provision: v.pipe(
          v.partial(
            v.object({
              sip_accounts: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      authorization_id: v.pipe(
                        v.string(),
                        v.description(
                          'Authorization ID of the SIP account provided in the provisioning process.',
                        ),
                      ),
                      outbound_proxy: v.pipe(
                        v.string(),
                        v.description('Outbound proxy provided in the provisioning process.'),
                      ),
                      password: v.pipe(
                        v.string(),
                        v.description('Password entered during the  provisioning process. '),
                      ),
                      sip_domain: v.pipe(
                        v.string(),
                        v.description('SIP Domain provided in the provisioning process.<br> \n '),
                      ),
                      user_name: v.pipe(
                        v.string(),
                        v.description(
                          'User name of the SIP account provided in the provisioning process.',
                        ),
                      ),
                    }),
                  ),
                ),
                v.description(
                  'SIP Account details registered during the device provisioning process. This object will only be returned if manual provisioning was used for the device.  ',
                ),
              ),
              type: v.pipe(
                v.picklist(['assisted', 'ztp', 'manual']),
                v.description(
                  '[Provisioning type](https://support.zoom.us/hc/en-us/articles/360033223411). The value can be one of the following:\n\n* `ztp` : Zero touch provisioning.\n* `assisted`: Assisted provisioning.\n* `manual`: Manual provisioning. \n\n',
                ),
              ),
              url: v.pipe(
                v.string(),
                v.description(
                  'Provisioning URL. This field will only be returned for devices that were provisioned via `assisted` provisioning type.',
                ),
              ),
            }),
          ),
          v.description('Provisioning information of the common area phone.'),
        ),
        site: v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.description(
                'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) to which the common area desk phone is assigned.',
              ),
            ),
            name: v.pipe(v.string(), v.description('Name of the site.')),
          }),
        ),
        status: v.pipe(
          v.string(),
          v.description('Status of the common area phone. It can be either `online` or `offline`.'),
        ),
      }),
    ),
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
  .input(v.object({ commonAreaPhoneId: v.string() }))
  .output(v.any())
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
    v.object({
      commonAreaPhoneId: v.string(),
      display_name: v.optional(
        v.pipe(v.string(), v.description('Display name of the common area phone.')),
      ),
      extension_number: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Extension number of the phone. If site code is enabled, provide short extension number instead.',
          ),
        ),
      ),
      mac_address: v.optional(
        v.pipe(
          v.string(),
          v.description(
            ' Mac address or serial number of the device. Examples of supported format: "64-16-7f-37-90-92" or "64167f379092".',
          ),
        ),
      ),
      site_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) to which the common area desk phone is assigned.',
          ),
        ),
      ),
    }),
  )
  .output(v.any())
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
    v.partial(
      v.object({
        phone_number: v.pipe(
          v.string(),
          v.description(
            'Provide either the unique identifier of the phone number (id) or the phone number itself in e164 format (e.g: +199955500123).',
          ),
        ),
      }),
    ),
  )
  .output(v.any())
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
    v.object({
      type: v.picklist(['assigned', 'unassigned']),
      next_page_token: v.optional(v.string()),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 300 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(300),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        devices: v.array(
          v.partial(
            v.object({
              assignee: v.partial(
                v.object({
                  extension_number: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Extension number of the Zoom Phone used by the user.'),
                  ),
                  id: v.pipe(
                    v.string(),
                    v.description('User ID of the user to whom the device has been assigned.'),
                  ),
                  name: v.pipe(v.string(), v.description('Name of the user.')),
                }),
              ),
              device_type: v.pipe(
                v.string(),
                v.description('Includes manufacturer name and the model name.'),
              ),
              display_name: v.pipe(v.string(), v.description('Display name of the device.')),
              id: v.pipe(v.string(), v.description('Device ID - Unique Identifier of the Device.')),
              mac_address: v.pipe(
                v.string(),
                v.description('MAC address or serial number of the device.'),
              ),
              site: v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description(
                      'The [site](https://support.zoom.us/hc/en-us/articles/360020809672) of the phone user.',
                    ),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.description(
                      'Name of the [site](https://support.zoom.us/hc/en-us/articles/360020809672).',
                    ),
                  ),
                }),
              ),
              status: v.pipe(
                v.picklist(['online', 'offline']),
                v.description('Status of the device. The value is either `online` or `offline`.'),
              ),
            }),
          ),
        ),
        next_page_token: v.pipe(
          v.string(),
          v.description(
            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          ),
        ),
        page_size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of records returned with a single API call.'),
        ),
        total_records: v.pipe(
          v.string(),
          v.description('The total number of records found for the query across all pages.'),
        ),
      }),
    ),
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
    v.object({
      assigned_to: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'User ID or email address of the user to whom this device is to be assigned. The User ID and the email of the user can be retrieved using the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
          ),
        ),
      ),
      display_name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('Display name of the desk phone.'),
      ),
      mac_address: v.pipe(
        v.pipe(v.string(), v.regex(/^([0-9A-Fa-f]{2}[:-]?){5}([0-9A-Fa-f]{2})$/)),
        v.description(
          "The MAC address of the desk phone.<br> \nNote: If you're using a wireless phone, enter the wired MAC address, not the wireless MAC address.",
        ),
      ),
      model: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Model name of the device.')),
      ),
      type: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(50)),
          v.description('Manufacturer (brand) name of the device.'),
        ),
      ),
    }),
  )
  .output(v.any())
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
  .input(v.object({ deviceId: v.string() }))
  .output(
    v.partial(
      v.object({
        assignee: v.pipe(
          v.partial(
            v.object({
              extension_number: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Extension number of the Zoom Phone used by the user.'),
              ),
              id: v.pipe(
                v.string(),
                v.description('User ID of the user to whom the device has been assigned.'),
              ),
              name: v.pipe(v.string(), v.description('Name of the user.')),
            }),
          ),
          v.description('User to whom the device has been assigned.'),
        ),
        device_type: v.pipe(
          v.string(),
          v.description('Includes manufacturer name and the model name.'),
        ),
        display_name: v.pipe(v.string(), v.description('Display name of the device.')),
        id: v.pipe(v.string(), v.description('Device ID - Unique Identifier of the Device.')),
        mac_address: v.pipe(
          v.string(),
          v.description('MAC address or serial number of the device.'),
        ),
        provision: v.pipe(
          v.partial(
            v.object({
              sip_accounts: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      authorization_id: v.pipe(
                        v.string(),
                        v.description(
                          'Authorization ID of the SIP account provided in the provisioning process.',
                        ),
                      ),
                      outbound_proxy: v.pipe(
                        v.string(),
                        v.description('Outbound proxy provided in the provisioning process.'),
                      ),
                      password: v.pipe(
                        v.string(),
                        v.description('Password entered during the  provisioning process. '),
                      ),
                      shared_line: v.pipe(
                        v.partial(
                          v.object({
                            alias: v.pipe(v.string(), v.description('Alias.')),
                            line_subscription: v.pipe(
                              v.partial(
                                v.object({
                                  display_name: v.pipe(v.string(), v.description('Display name.')),
                                  extension_number: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description('Extension number.'),
                                  ),
                                  phone_number: v.pipe(v.string(), v.description('Phone number.')),
                                }),
                              ),
                              v.description('Line subscription.'),
                            ),
                            outbound_caller_id: v.pipe(
                              v.string(),
                              v.description('Outbound caller ID.'),
                            ),
                          }),
                        ),
                        v.description(
                          'Return additional provisioning information with generic device SIP credentials.',
                        ),
                      ),
                      sip_domain: v.pipe(
                        v.string(),
                        v.description('SIP Domain provided in the provisioning process.<br> \n '),
                      ),
                      user_name: v.pipe(
                        v.string(),
                        v.description(
                          'User name of the SIP account provided in the provisioning process.',
                        ),
                      ),
                    }),
                  ),
                ),
                v.description(
                  'SIP Account details registered during the device provisioning process. This object will only be returned if manual provisioning was used for the device.  ',
                ),
              ),
              type: v.pipe(
                v.picklist(['assisted', 'ztp', 'manual']),
                v.description(
                  '[Provisioning type](https://support.zoom.us/hc/en-us/articles/360033223411). The value can be one of the following:\n\n* `ztp` : Zero touch provisioning.\n* `assisted`: Assisted provisioning.\n* `manual`: Manual provisioning. \n\n',
                ),
              ),
              url: v.pipe(
                v.string(),
                v.description(
                  'Provisioning URL. This field will only be returned for devices that were provisioned via `assisted` provisioning type.',
                ),
              ),
            }),
          ),
          v.description('Provisioning information of a device.'),
        ),
        site: v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.description(
                'The [site](https://support.zoom.us/hc/en-us/articles/360020809672) of the phone user.',
              ),
            ),
            name: v.pipe(
              v.string(),
              v.description(
                'Name of the [site](https://support.zoom.us/hc/en-us/articles/360020809672).',
              ),
            ),
          }),
        ),
        status: v.pipe(
          v.picklist(['online', 'offline']),
          v.description('Status of the device. The value is either `online` or `offline`.'),
        ),
      }),
    ),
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
  .input(v.object({ deviceId: v.string() }))
  .output(v.any())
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
    v.object({
      deviceId: v.string(),
      assigned_to: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'User ID or email address of the user to whom this device is to be assigned. The User ID and the email of the user can be retrieved using the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
          ),
        ),
      ),
      display_name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('Display name of the desk phone.'),
        ),
      ),
      mac_address: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^([0-9A-Fa-f]{2}[:-]?){5}([0-9A-Fa-f]{2})$/)),
          v.description(
            "The MAC address of the desk phone.<br> \nNote: If you're using a wireless phone, enter the wired MAC address, not the wireless MAC address.",
          ),
        ),
      ),
    }),
  )
  .output(v.any())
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
    v.object({
      from: v.optional(v.string()),
      to: v.optional(v.string()),
      site_id: v.optional(v.string()),
      quality_type: v.optional(v.string()),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(100),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
      next_page_token: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        call_logs: v.pipe(
          v.array(
            v.partial(
              v.object({
                call_id: v.pipe(v.string(), v.description('Unique identifier of the phone call.')),
                callee: v.pipe(
                  v.partial(
                    v.object({
                      codec: v.pipe(v.string(), v.description('Audio codec.')),
                      device_type: v.pipe(v.string(), v.description('Device type.')),
                      extension_number: v.pipe(
                        v.string(),
                        v.description('Full extension number of the callee.'),
                      ),
                      headset: v.pipe(
                        v.string(),
                        v.description('Headset used for the call by the callee.'),
                      ),
                      isp: v.pipe(v.string(), v.description('ISP.')),
                      microphone: v.pipe(
                        v.string(),
                        v.description('Microphone used for the call by the callee.'),
                      ),
                      phone_number: v.pipe(
                        v.string(),
                        v.description('Phone number of the callee in E164 format.'),
                      ),
                      site_id: v.pipe(
                        v.string(),
                        v.description(
                          'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites).',
                        ),
                      ),
                    }),
                  ),
                  v.description('Callee object contains information of the calee.'),
                ),
                caller: v.pipe(
                  v.partial(
                    v.object({
                      codec: v.pipe(v.string(), v.description('Audio codec.')),
                      device_type: v.pipe(v.string(), v.description('Device type.')),
                      extension_number: v.pipe(
                        v.string(),
                        v.description('Full extension number of the caller.'),
                      ),
                      headset: v.pipe(
                        v.string(),
                        v.description('Headset used for the call by the caller.'),
                      ),
                      isp: v.pipe(v.string(), v.description('ISP.')),
                      microphone: v.pipe(
                        v.string(),
                        v.description('Microphone used for the call by the caller.'),
                      ),
                      phone_number: v.pipe(
                        v.string(),
                        v.description('Phone number of the caller in E164 format.'),
                      ),
                      site_id: v.pipe(
                        v.string(),
                        v.description(
                          'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites).',
                        ),
                      ),
                    }),
                  ),
                  v.description('Caller object contains information of the caller.'),
                ),
                date_time: v.pipe(
                  v.string(),
                  v.description('Date and time at which the call started.'),
                ),
                direction: v.pipe(
                  v.string(),
                  v.description(
                    'Direction of the call. The value of this field can be either `internal` or `outbound`.',
                  ),
                ),
                duration: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Duration of the call in seconds.'),
                ),
                mos: v.pipe(
                  v.string(),
                  v.description(
                    'Zoom uses Mean Opinion Score (MOS) as the main measurement to report on voice quality. MOS measures voice quality on a scale of 1 to 5. A score of 1 indicates unacceptable voice quality for all users. A score of 5 is the best voice quality.',
                  ),
                ),
              }),
            ),
          ),
          v.description('Call logs.'),
        ),
        from: v.pipe(
          v.string(),
          v.description('Start date for the report in `yyyy-mm-dd` format.'),
        ),
        next_page_token: v.pipe(
          v.string(),
          v.description(
            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          ),
        ),
        page_size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of records returned within a single call.'),
        ),
        to: v.pipe(v.string(), v.description('End date for the report in `yyyy-mm-dd` format.')),
        total_records: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total number of records available across all pages.'),
        ),
      }),
    ),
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
  .input(v.object({ callId: v.string() }))
  .output(
    v.partial(
      v.object({
        call_id: v.pipe(v.string(), v.description('Unique identifier of the phone call.')),
        callee_qos: v.partial(
          v.object({
            receiving: v.pipe(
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
                      v.description('Date and time at which the QoS was received.'),
                    ),
                    qos: v.partial(
                      v.object({
                        avg_loss: v.pipe(
                          v.string(),
                          v.description(
                            'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination.',
                          ),
                        ),
                        bitrate: v.pipe(
                          v.string(),
                          v.description(
                            'The number of bits per second in kbps that can be transmitted along a digital network.',
                          ),
                        ),
                        jitter: v.pipe(
                          v.string(),
                          v.description(
                            'The variation in the delay of received packets. The value of this field is expressed in milliseconds.',
                          ),
                        ),
                        max_loss: v.pipe(
                          v.string(),
                          v.description(
                            'The max amount of packet loss, i.e., the max percentage of packets that fail to arrive at their destination.',
                          ),
                        ),
                        mos: v.pipe(
                          v.string(),
                          v.description(
                            'Mean Opinion Score(MOS) measures voice quality on a scale of 1 to 5. A MOS greater than or equal to 3.5 means good quality, while below 3.5 means poor quality.',
                          ),
                        ),
                        network_delay: v.pipe(
                          v.string(),
                          v.description(
                            'The amount of time(in milliseconds) it takes for a VoIP packet to travel from one point to another.',
                          ),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
              v.description('QoS received by the callee.'),
            ),
            sending: v.pipe(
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
                      v.description('Date and time at which the QoS was delivered.'),
                    ),
                    qos: v.partial(
                      v.object({
                        avg_loss: v.pipe(
                          v.string(),
                          v.description(
                            'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination.',
                          ),
                        ),
                        bitrate: v.pipe(
                          v.string(),
                          v.description(
                            'The number of bits per second expressed in kbps that can be transmitted along a digital network.',
                          ),
                        ),
                        jitter: v.pipe(
                          v.string(),
                          v.description(
                            'The variation in the delay of received packets. The value of this field is expressed in milliseconds.',
                          ),
                        ),
                        max_loss: v.pipe(
                          v.string(),
                          v.description(
                            'The max amount of packet loss, i.e., the max percentage of packets that fail to arrive at their destination.',
                          ),
                        ),
                        mos: v.pipe(
                          v.string(),
                          v.description(
                            'Mean Opinion Score(MOS) measures voice quality on a scale of 1 to 5. A MOS greater than or equal to 3.5 means good quality, while below 3.5 means poor quality.',
                          ),
                        ),
                        network_delay: v.pipe(
                          v.string(),
                          v.description(
                            'The amount of time(in milliseconds) it takes for a VoIP packet to travel from one point to another.',
                          ),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
              v.description('QoS sent by the callee.'),
            ),
          }),
        ),
        caller_qos: v.pipe(
          v.partial(
            v.object({
              receiving: v.pipe(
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
                        v.description('Date and time at which the QoS was received.'),
                      ),
                      qos: v.partial(
                        v.object({
                          avg_loss: v.pipe(
                            v.string(),
                            v.description(
                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination.',
                            ),
                          ),
                          bitrate: v.pipe(
                            v.string(),
                            v.description(
                              'The number of bits per second in kbps that can be transmitted along a digital network.',
                            ),
                          ),
                          jitter: v.pipe(
                            v.string(),
                            v.description(
                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds.',
                            ),
                          ),
                          max_loss: v.pipe(
                            v.string(),
                            v.description(
                              'The max amount of packet loss, i.e., the max percentage of packets that fail to arrive at their destination.',
                            ),
                          ),
                          mos: v.pipe(
                            v.string(),
                            v.description(
                              'Mean Opinion Score(MOS) measures voice quality on a scale of 1 to 5. A MOS greater than or equal to 3.5 means good quality, while below 3.5 means poor quality.',
                            ),
                          ),
                          network_delay: v.pipe(
                            v.string(),
                            v.description(
                              'The amount of time(in milliseconds) it takes for a VoIP packet to travel from one point to another.',
                            ),
                          ),
                        }),
                      ),
                    }),
                  ),
                ),
                v.description('QoS received by the caller.'),
              ),
              sending: v.pipe(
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
                        v.description('Date and time at which the QoS was delivered.'),
                      ),
                      qos: v.partial(
                        v.object({
                          avg_loss: v.pipe(
                            v.string(),
                            v.description(
                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination.',
                            ),
                          ),
                          bitrate: v.pipe(
                            v.string(),
                            v.description(
                              'The number of bits per second in kbps that can be transmitted along a digital network.',
                            ),
                          ),
                          jitter: v.pipe(
                            v.string(),
                            v.description(
                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds.',
                            ),
                          ),
                          max_loss: v.pipe(
                            v.string(),
                            v.description(
                              'The max amount of packet loss, i.e., the max percentage of packets that fail to arrive at their destination.',
                            ),
                          ),
                          mos: v.pipe(
                            v.string(),
                            v.description(
                              'Mean Opinion Score(MOS) measures voice quality on a scale of 1 to 5. A MOS greater than or equal to 3.5 means good quality, while below 3.5 means poor quality.',
                            ),
                          ),
                          network_delay: v.pipe(
                            v.string(),
                            v.description(
                              'The amount of time(in milliseconds) it takes for a VoIP packet to travel from one point to another.',
                            ),
                          ),
                        }),
                      ),
                    }),
                  ),
                ),
                v.description('QoS sent by the caller.'),
              ),
            }),
          ),
          v.description(
            'Quality of Service object that represents the call quality data of the caller.',
          ),
        ),
      }),
    ),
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
  .input(v.object({ call_id: v.string() }))
  .output(
    v.partial(
      v.object({
        call_id: v.pipe(v.string(), v.description('Unique identifier of the phone call.')),
        callee: v.pipe(
          v.partial(
            v.object({
              codec: v.pipe(v.string(), v.description('Audio codec.')),
              device_type: v.pipe(v.string(), v.description('Device type.')),
              extension_number: v.pipe(
                v.string(),
                v.description('Full extension number of the callee.'),
              ),
              headset: v.pipe(
                v.string(),
                v.description('Headset used for the call by the callee.'),
              ),
              isp: v.pipe(v.string(), v.description('ISP.')),
              microphone: v.pipe(
                v.string(),
                v.description('Microphone used for the call by the callee.'),
              ),
              phone_number: v.pipe(
                v.string(),
                v.description('Phone number of the callee in E164 format.'),
              ),
              site_id: v.pipe(
                v.string(),
                v.description(
                  'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites).',
                ),
              ),
            }),
          ),
          v.description('Callee object contains information of the calee.'),
        ),
        caller: v.pipe(
          v.partial(
            v.object({
              codec: v.pipe(v.string(), v.description('Audio codec.')),
              device_type: v.pipe(v.string(), v.description('Device type.')),
              extension_number: v.pipe(
                v.string(),
                v.description('Full extension number of the caller.'),
              ),
              headset: v.pipe(
                v.string(),
                v.description('Headset used for the call by the caller.'),
              ),
              isp: v.pipe(v.string(), v.description('ISP.')),
              microphone: v.pipe(
                v.string(),
                v.description('Microphone used for the call by the caller.'),
              ),
              phone_number: v.pipe(
                v.string(),
                v.description('Phone number of the caller in E164 format.'),
              ),
              site_id: v.pipe(
                v.string(),
                v.description(
                  'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites).',
                ),
              ),
            }),
          ),
          v.description('Caller object contains information of the caller.'),
        ),
        date_time: v.pipe(v.string(), v.description('Date and time at which the call started.')),
        direction: v.pipe(
          v.string(),
          v.description(
            'Direction of the call. The value of this field can be either `internal` or `outbound`.',
          ),
        ),
        duration: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Duration of the call in seconds.'),
        ),
        mos: v.pipe(
          v.string(),
          v.description(
            'Zoom uses Mean Opinion Score (MOS) as the main measurement to report on voice quality. MOS measures voice quality on a scale of 1 to 5. A score of 1 indicates unacceptable voice quality for all users. A score of 5 is the best voice quality.',
          ),
        ),
      }),
    ),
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
    v.object({
      next_page_token: v.optional(v.string()),
      type: v.optional(v.picklist(['assigned', 'unassigned', 'all'])),
      extension_type: v.optional(
        v.picklist(['user', 'callQueue', 'autoReceptionist', 'commonAreaPhone']),
      ),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(100),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
      number_type: v.optional(v.picklist(['toll', 'tollfree'])),
      pending_numbers: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      site_id: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        next_page_token: v.pipe(
          v.string(),
          v.description(
            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.)',
          ),
        ),
        page_size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of records returned within a single API call.'),
        ),
        phone_numbers: v.array(
          v.partial(
            v.object({
              assignee: v.partial(
                v.object({
                  extension_number: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Extension number of the Phone.'),
                  ),
                  id: v.pipe(
                    v.string(),
                    v.description(
                      'Unique Identifier of the user to whom the number has been assigned.',
                    ),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.description('Name of the user to whom the number has been assigned.'),
                  ),
                  type: v.pipe(
                    v.picklist(['user', 'callQueue', 'autoReceptionist', 'commonAreaPhone']),
                    v.description(
                      'Indicates who the phone number belongs to.<br>\n`user`: Number has been assigned to an existing phone user allowing them to receive calls through their extension number or direct phone number.<br> `callQueue`: Phone number has been assigned to a [call queue](https://support.zoom.us/hc/en-us/articles/360021524831-Managing-Call-Queues).<br> `commonAreaPhone`: Phone number has been assigned to a [ provisioned common area desk phone](https://support.zoom.us/hc/en-us/articles/360021119092-Provisioning-Phones-and-Devices).\n`autoReceptionist`: Phone number has been assigned to an [auto receptionist](https://support.zoom.us/hc/en-us/articles/360021121312-Managing-Auto-Receptionists-and-Integrated-Voice-Response-IVR-).<br>',
                    ),
                  ),
                }),
              ),
              capability: v.pipe(
                v.array(v.string()),
                v.description(
                  'The capability for the phone number, whether it can take incoming calls, make outgoing calls, or both. Values include `incoming`, `outgoing`, or both of these values.',
                ),
              ),
              carrier: v.pipe(
                v.partial(
                  v.object({
                    code: v.pipe(v.string(), v.description('The carrier code.')),
                    name: v.pipe(
                      v.string(),
                      v.description('Name of the carrier to which the phone number is assigned.'),
                    ),
                  }),
                ),
                v.description('Displayed when the `type` request parameter is `byoc`.'),
              ),
              display_name: v.pipe(
                v.string(),
                v.description('The display name for the phone number.'),
              ),
              id: v.pipe(v.string(), v.description('Unique Identifier of the Phone Number.')),
              location: v.pipe(
                v.string(),
                v.description(
                  'Location (city, state and country) where the Phone number is assigned.',
                ),
              ),
              number: v.pipe(v.string(), v.description('Phone number in E164 format.')),
              number_type: v.pipe(
                v.picklist(['toll', 'tollfree']),
                v.description(
                  'The type of number. Values can be one of the following:<br>\n`toll`, `tollfree`',
                ),
              ),
              sip_group: v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description(
                        'The ID of the SIP group. See the **Creating SIP groups** section in [Creating a shared directory of external contacts](https://support.zoom.us/hc/en-us/articles/360037050092-Creating-a-shared-directory-of-external-contacts) for details.',
                      ),
                    ),
                    name: v.pipe(
                      v.string(),
                      v.description(
                        'Name of the SIP group for which the phone number is assigned.',
                      ),
                    ),
                  }),
                ),
                v.description('Displayed when the `type` request parameter is `byoc`.'),
              ),
              site: v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description(
                      'Target [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) in which the phone number was assigned. Sites allow you to organize the phone users in your organization. For example, you sites could be created based on different office locations.',
                    ),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.description('Name of the site where the phone number is assigned.'),
                  ),
                }),
              ),
              source: v.pipe(
                v.picklist(['internal', 'external']),
                v.description('Source of phone number.'),
              ),
              status: v.pipe(
                v.picklist(['pending', 'available']),
                v.description('Status of the number.'),
              ),
            }),
          ),
        ),
        total_records: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total number of records returned.'),
        ),
      }),
    ),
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
  .input(v.object({ numberId: v.string() }))
  .output(
    v.partial(
      v.object({
        assignee: v.partial(
          v.object({
            extension_number: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Extension number of the Phone.'),
            ),
            id: v.pipe(
              v.string(),
              v.description('Unique Identifier of the user to whom the number has been assigned.'),
            ),
            name: v.pipe(
              v.string(),
              v.description('Name of the user to whom the number has been assigned.'),
            ),
            type: v.pipe(
              v.picklist(['user', 'callQueue', 'autoReceptionist', 'commonAreaPhone']),
              v.description(
                'Indicates who the phone number belongs to.<br>\n`user`: Number has been assigned to an existing phone user allowing them to receive calls through their extension number or direct phone number.<br> `callQueue`: Phone number has been assigned to a [call queue](https://support.zoom.us/hc/en-us/articles/360021524831-Managing-Call-Queues).<br> `commonAreaPhone`: Phone number has been assigned to a [ provisioned common area desk phone](https://support.zoom.us/hc/en-us/articles/360021119092-Provisioning-Phones-and-Devices).<br>\n`autoReceptionist`: Phone number has been assigned to an [auto receptionist](https://support.zoom.us/hc/en-us/articles/360021121312-Managing-Auto-Receptionists-and-Integrated-Voice-Response-IVR-).<br>',
              ),
            ),
          }),
        ),
        capability: v.pipe(
          v.array(v.string()),
          v.description(
            'The capability for the phone number, whether it can take incoming calls, make outgoing calls, or both. Values include `incoming`, `outgoing`, or both of these values.',
          ),
        ),
        display_name: v.pipe(v.string(), v.description('The display name for the phone number.')),
        id: v.pipe(v.string(), v.description('Unique Identifier of the Phone Number.')),
        location: v.pipe(
          v.string(),
          v.description('Location (city, state and country) where the Phone number is assigned.'),
        ),
        number: v.pipe(v.string(), v.description('Phone number in E164 format.')),
        number_type: v.pipe(
          v.picklist(['toll', 'tollfree']),
          v.description(
            'The type of number. Values can be one of the following:<br>\n`toll`, `tollfree`',
          ),
        ),
        site: v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.description(
                'Target [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) in which the phone number was assigned. Sites allow you to organize the phone users in your organization. For example, you sites could be created based on different office locations.',
              ),
            ),
            name: v.pipe(
              v.string(),
              v.description('Name of the site where the phone number is assigned.'),
            ),
          }),
        ),
        source: v.pipe(
          v.picklist(['internal', 'external']),
          v.description('Source of phone number.'),
        ),
        status: v.pipe(
          v.picklist(['pending', 'available']),
          v.description('Status of the number.'),
        ),
      }),
    ),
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
    v.object({
      numberId: v.string(),
      capability: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Phone number capability. Values: `outgoing` or `incoming`. Add one or both.',
          ),
        ),
      ),
      display_name: v.optional(v.pipe(v.string(), v.description('Phone number display name.'))),
    }),
  )
  .output(v.any())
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
    v.object({
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      next_page_token: v.optional(v.string()),
      from: v.optional(v.string()),
      to: v.optional(v.string()),
      owner_type: v.optional(v.optional(v.string(), 'all')),
      recording_type: v.optional(v.string()),
      site_id: v.optional(v.optional(v.string(), 'All sites')),
    }),
  )
  .output(
    v.partial(
      v.object({
        next_page_token: v.pipe(
          v.string(),
          v.description('The current page number of returned records.'),
        ),
        page_size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The number of records returned within a single API call. The default is **30**, and the maximum is **100**.',
          ),
        ),
        recordings: v.array(
          v.partial(
            v.object({
              callee_name: v.pipe(v.string(), v.description('The contact name of the callee.')),
              callee_number: v.pipe(v.string(), v.description('The phone number of the callee.')),
              callee_number_type: v.pipe(
                v.union([v.literal(1), v.literal(2)]),
                v.description(
                  "Specifies the callee' number type.<br>\n`1` - internal<br>\n`2` - external<br>",
                ),
              ),
              caller_name: v.pipe(v.string(), v.description('The contact name of the caller.')),
              caller_number: v.pipe(
                v.string(),
                v.description('The phone number associated to the caller.'),
              ),
              caller_number_type: v.pipe(
                v.union([v.literal(1), v.literal(2)]),
                v.description(
                  'Specifies the type of the caller number.<br>\n\n`1` - internal<br>\n`2` - external<br>',
                ),
              ),
              date_time: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('The date and time when the recording was received.'),
              ),
              direction: v.pipe(
                v.picklist(['inbound', 'outbound']),
                v.description('The direction of the call. Values: `inbound` or `outbound`.'),
              ),
              download_url: v.pipe(
                v.string(),
                v.description('The download URL for the recording.'),
              ),
              duration: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The duration of the recording.'),
              ),
              id: v.pipe(v.string(), v.description('Unique identifier of the recording.')),
              owner: v.pipe(
                v.partial(
                  v.object({
                    extension_number: v.pipe(
                      v.string(),
                      v.description('The extension number associated to the call number.'),
                    ),
                    id: v.pipe(v.string(), v.description("The owner's ID.")),
                    name: v.pipe(v.string(), v.description('Name of the owner.')),
                    type: v.pipe(
                      v.picklist(['user', 'call queue']),
                      v.description('The owner type: `user` or `call queue`.'),
                    ),
                  }),
                ),
                v.description('The owner of the recording.'),
              ),
              recording_type: v.pipe(
                v.string(),
                v.description(
                  'The recording type. The allowed values are `OnDemand` or `Automatic`.',
                ),
              ),
              site: v.partial(
                v.object({
                  id: v.pipe(v.string(), v.description('The site ID.')),
                  name: v.pipe(v.string(), v.description('The site name.')),
                }),
              ),
            }),
          ),
        ),
        total_records: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Total number of records returned.'),
        ),
      }),
    ),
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
    v.object({
      from: v.optional(v.string()),
      to: v.optional(v.string()),
      category_type: v.optional(v.optional(v.string(), 'all')),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 300 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(300),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
      next_page_token: v.optional(v.string()),
    }),
  )
  .output(
    v.intersect([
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
          operation_logs: v.pipe(
            v.array(
              v.partial(
                v.object({
                  action: v.pipe(v.string(), v.description('Action that was performed.')),
                  category_type: v.pipe(
                    v.string(),
                    v.description('Category type of the operation.'),
                  ),
                  operation_detail: v.pipe(v.string(), v.description('Operation detail.')),
                  operator: v.pipe(
                    v.string(),
                    v.description('The user who performed the operation.'),
                  ),
                  time: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('The time at which the operation was performed.'),
                  ),
                }),
              ),
            ),
            v.description('Array of operation log objects'),
          ),
        }),
      ),
    ]),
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
    v.object({
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 300 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(300),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
      next_page_token: v.optional(v.string()),
      site_id: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        next_page_token: v.pipe(
          v.string(),
          v.description(
            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes',
          ),
        ),
        page_size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The number of records returned within a single API call. The default is **30** and the maximum is **300**.',
          ),
        ),
        templates: v.array(
          v.partial(
            v.object({
              description: v.pipe(v.string(), v.description('Template description.')),
              id: v.pipe(v.string(), v.description('Unique identifier of the template.')),
              name: v.pipe(v.string(), v.description('Template name.')),
              type: v.pipe(
                v.picklist(['user', 'group', 'autReceptionist', 'commonArea', 'zr', 'interop']),
                v.description(
                  'Template type.<br>\nThe value of this field can be one of the following:<br>\n* `user`<br>\n* `group`<br>\n* `autReceptionist`<br>\n* `commonArea`<br>\n* `zr`<br>\n* `interop`<br>',
                ),
              ),
            }),
          ),
        ),
        total_records: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total number of records returned.'),
        ),
      }),
    ),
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
    v.object({
      description: v.optional(v.pipe(v.string(), v.description('A description of the template.'))),
      name: v.pipe(v.string(), v.description('The name of the template.')),
      site_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Unique identifier of the site. Required only when multiple sites are enabled. See [Managing multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) for details.',
          ),
        ),
      ),
      type: v.pipe(
        v.picklist(['user', 'group', 'autoReceptionist', 'commonarea', 'interop']),
        v.description(
          'The type of template. Values include `user`, `group`, `autoReceptionist`, `commonarea`, or `interop`.',
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        description: v.pipe(v.string(), v.description('Template description.')),
        id: v.pipe(v.string(), v.description('Template ID.')),
        name: v.pipe(v.string(), v.description('Template name.')),
        type: v.pipe(
          v.string(),
          v.description(
            'The type of template. Values include: `user`, `group`, `autoReceptionist`, `commonArea`, `zr`, or `interop`.',
          ),
        ),
      }),
    ),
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
  .input(v.object({ templateId: v.string(), custom_query_fields: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        description: v.pipe(v.string(), v.description('The description of the template.')),
        id: v.pipe(v.string(), v.description('Specify the template ID.')),
        name: v.pipe(v.string(), v.description('Specify the name of the template.')),
        policy: v.partial(
          v.object({
            ad_hoc_call_recording: v.partial(
              v.object({
                enable: v.pipe(
                  v.boolean(),
                  v.description('Allow current extension to record and save calls in the cloud.'),
                ),
                recording_start_prompt: v.pipe(
                  v.boolean(),
                  v.description(
                    'Play a prompt to call participants when the recording has started.',
                  ),
                ),
                recording_transcription: v.pipe(
                  v.boolean(),
                  v.description('Allow call recording transcription.'),
                ),
              }),
            ),
            auto_call_recording: v.partial(
              v.object({
                enable: v.pipe(v.boolean(), v.description('Enable automatic call recording.')),
                recording_calls: v.pipe(
                  v.string(),
                  v.description('Values: inbound, outbound, both.'),
                ),
                recording_start_prompt: v.pipe(
                  v.boolean(),
                  v.description(
                    'Play a prompt to call participants when the recording has started.',
                  ),
                ),
                recording_transcription: v.pipe(
                  v.boolean(),
                  v.description('Allow call recording transcription.'),
                ),
              }),
            ),
            sms: v.partial(
              v.object({
                enable: v.pipe(
                  v.boolean(),
                  v.description('Allow user to send and receive messages.'),
                ),
                international_sms: v.boolean(),
              }),
            ),
            voicemail: v.partial(
              v.object({
                allow_transcription: v.pipe(
                  v.boolean(),
                  v.description('Allow voicemail transcription.'),
                ),
                enable: v.pipe(
                  v.boolean(),
                  v.description('Allow current extension to access, receive, or share voicemail.'),
                ),
              }),
            ),
          }),
        ),
        profile: v.partial(
          v.object({
            area_code: v.pipe(
              v.string(),
              v.description('The area code from which the phone account was created.'),
            ),
            country: v.pipe(
              v.string(),
              v.description('Name of the country where the template was created.'),
            ),
          }),
        ),
        type: v.pipe(
          v.picklist(['user', 'group', 'autoReceptionist', 'commonArea', 'zr', 'interop']),
          v.description(
            'The type of template being queried. Values: `user`, `group`, `auto receptionist` `common area`,`zr`, `interop`.',
          ),
        ),
        user_settings: v.partial(
          v.object({
            audio_prompt_language: v.pipe(
              v.string(),
              v.description(
                'Audio prompt language code.<br> American English: `en-US`<br>\nBritish English: `en-GB`<br>\nEspañol americano: `es-US`<br>\nFrançais canadien: `fr-CA`<br>\nDansk: `da-DK`<br>\nDeutsch: `de-DE`<br>\nEspañol: `es-ES`<br>\nFrançais: `fr-FR`<br>\nItaliano: `it-IT`<br>\nNederlands: `nl-NL`<br>\nPortugues portugal: `pt-PT`<br>\nJapanese: `ja-JP`<br>\nKorean: `ko-KO`<br>\nPortugues brasil: `pt-BR`<br>\nChinese: `zh-CN`<br>\nTaiwanese: `zh-TW`<br>',
              ),
            ),
            block_calls_without_caller_id: v.pipe(
              v.boolean(),
              v.description('Block Calls without Caller ID.'),
            ),
            call_handling: v.partial(
              v.object({
                business_hours: v.partial(
                  v.object({
                    business_hour_action: v.pipe(
                      v.union([
                        v.literal(0),
                        v.literal(1),
                        v.literal(9),
                        v.literal(26),
                        v.literal(50),
                      ]),
                      v.description(
                        'When a call is not answered:<br>\n0-Forward to voicemail;<br>\n1-Play a message, then disconnect; <br>\n9-Disconnect; <br>\n26-Forward to External Contacts; <br>\n50-Forward to another extension',
                      ),
                    ),
                    connect_to_operator: v.pipe(
                      v.partial(
                        v.object({
                          enable: v.pipe(v.boolean(), v.description('Enable connect to operator.')),
                          id: v.pipe(
                            v.string(),
                            v.description(
                              'Phone extension ID of the user, zoomRoom, commonAreaPhone, autoReceptionist, callQueue or sharedLineGroup.',
                            ),
                          ),
                          type: v.pipe(
                            v.picklist([
                              'user',
                              'zoomRoom',
                              'commonAreaPhone',
                              'autoReceptionist',
                              'callQueue',
                              'sharedLineGroup',
                            ]),
                            v.description(
                              'Values:<br>\n1-user,<br>\n2-callQueue, <br>\n3-autoReceptionist,<br>\n4-commonAreaPhone,<br>\n5-zoomRoom, <br>\n7-sharedLineGroup',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'Allow callers to press Zero to reach an operator or press One to leave a message, or allow neither of these options.',
                      ),
                    ),
                    custom_hours: v.array(
                      v.partial(
                        v.object({
                          from: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
                              ),
                            ),
                            v.description('Values:<br> \nhh:mm'),
                          ),
                          to: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
                              ),
                            ),
                            v.description('Values:<br> \nhh:mm'),
                          ),
                          type: v.pipe(
                            v.union([v.literal(1), v.literal(2)]),
                            v.description('Values:<br>\n1-24 Hours,<br>\n2-customized hours'),
                          ),
                          weekday: v.pipe(
                            v.union([
                              v.literal(1),
                              v.literal(2),
                              v.literal(3),
                              v.literal(4),
                              v.literal(5),
                              v.literal(6),
                              v.literal(7),
                            ]),
                            v.description('Values: 1-7 sun-sat'),
                          ),
                        }),
                      ),
                    ),
                    ring_type: v.pipe(
                      v.union([v.literal(0), v.literal(1)]),
                      v.description(
                        'Call Handling Ring Mode:<br>\n0-Simultaneous,<br>\n1-Sequential',
                      ),
                    ),
                    ringing_duration: v.pipe(
                      v.union([
                        v.literal(15),
                        v.literal(20),
                        v.literal(25),
                        v.literal(30),
                        v.literal(35),
                        v.literal(40),
                        v.literal(45),
                        v.literal(50),
                        v.literal(55),
                        v.literal(60),
                      ]),
                      v.description(
                        'Ringing Duration for Each Device in seconds. Values:<br>\n15,20,25,30,35,40,45,50,55,60',
                      ),
                    ),
                    type: v.pipe(
                      v.union([v.literal(1), v.literal(2)]),
                      v.description('Values:<br>\n1-24 Hours, 7 Days a Week;<br>\n2-Custom Hours'),
                    ),
                  }),
                ),
                close_hours: v.partial(
                  v.object({
                    close_hour_action: v.pipe(
                      v.union([
                        v.literal(0),
                        v.literal(1),
                        v.literal(9),
                        v.literal(26),
                        v.literal(50),
                      ]),
                      v.description(
                        'Action to take when a call is not answered:<br>\n0-Forward to voicemail; <br>\n1-Play a message, then disconnect; <br>\n9-Disconnect; <br>\n26-Forward to External Contacts; <br>\n50-Forward to another extension\n',
                      ),
                    ),
                    connect_to_operator: v.pipe(
                      v.partial(
                        v.object({
                          enable: v.boolean(),
                          id: v.pipe(
                            v.string(),
                            v.description(
                              'Phone extension ID of the user, zoomRoom, commonAreaPhone, autoReceptionist, callQueue or sharedLineGroup.',
                            ),
                          ),
                          type: v.pipe(
                            v.picklist([
                              'user',
                              'zoomRoom',
                              'commonAreaPhone',
                              'autoReceptionist',
                              'callQueue',
                              'sharedLineGroup',
                            ]),
                            v.description(
                              'Values:<br>\n1-user,<br>\n2-callQueue, <br>\n3-autoReceptionist,<br>\n4-commonAreaPhone,<br>\n5-zoomRoom, <br>\n7-sharedLineGroup',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'Allow callers to press Zero to reach an operator or press One to leave a message, or allow neither of these options.',
                      ),
                    ),
                    max_wait_time: v.pipe(
                      v.union([
                        v.literal(15),
                        v.literal(20),
                        v.literal(25),
                        v.literal(30),
                        v.literal(35),
                        v.literal(40),
                        v.literal(45),
                        v.literal(50),
                        v.literal(55),
                        v.literal(60),
                      ]),
                      v.description(
                        'Max Wait Time in seconds. Values:<br>\n15,20,25,30,35,40,45,50,55,60',
                      ),
                    ),
                  }),
                ),
              }),
            ),
            desk_phone: v.partial(
              v.object({ pin_code: v.pipe(v.string(), v.description('Pin code.')) }),
            ),
            hold_music: v.pipe(
              v.picklist(['default', 'disable']),
              v.description(
                'The value of this field can be either `default` or `disable`.\n\n* `default`: This means that the hold music can be set using the [audio library](https://support.zoom.us/hc/en-us/articles/360028212652-Using-the-audio-library-to-customize-greetings-and-hold-music).\n\n* `disable`: This means that the hold music is disabled.',
              ),
            ),
          }),
        ),
      }),
    ),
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
    v.object({
      templateId: v.string(),
      description: v.optional(
        v.pipe(v.string(), v.description('The description of the template.')),
      ),
      name: v.optional(v.pipe(v.string(), v.description('Specify the name of the template.'))),
      policy: v.optional(
        v.partial(
          v.object({
            ad_hoc_call_recording: v.partial(
              v.object({
                enable: v.pipe(
                  v.boolean(),
                  v.description('Allow current extension to record and save calls in the cloud.'),
                ),
                recording_start_prompt: v.pipe(
                  v.boolean(),
                  v.description(
                    'Play a prompt to call participants when the recording has started.',
                  ),
                ),
                recording_transcription: v.pipe(
                  v.boolean(),
                  v.description('Allow call recording transcription.'),
                ),
              }),
            ),
            auto_call_recording: v.partial(
              v.object({
                enable: v.pipe(v.boolean(), v.description('Automatic call recording.')),
                recording_calls: v.pipe(
                  v.picklist(['inbound', 'outbound', 'both']),
                  v.description('Values: inbound, outbound, both.'),
                ),
                recording_start_prompt: v.pipe(
                  v.boolean(),
                  v.description(
                    'Play a prompt to call participants when the recording has started.',
                  ),
                ),
                recording_transcription: v.pipe(
                  v.boolean(),
                  v.description('Allow call recording transcription.'),
                ),
              }),
            ),
            sms: v.partial(
              v.object({
                enable: v.pipe(
                  v.boolean(),
                  v.description('Allow user to send and receive messages.'),
                ),
                international_sms: v.pipe(
                  v.boolean(),
                  v.description('Whether or not SMS is international.'),
                ),
              }),
            ),
            voicemail: v.partial(
              v.object({
                allow_transcription: v.pipe(
                  v.boolean(),
                  v.description('Allow voicemail transcription.'),
                ),
                enable: v.pipe(
                  v.boolean(),
                  v.description('Allow current extension to access, receive, or share voicemail.'),
                ),
              }),
            ),
          }),
        ),
      ),
      profile: v.optional(
        v.partial(
          v.object({
            area_code: v.pipe(
              v.string(),
              v.description('The area code from which the phone account was created.'),
            ),
            country: v.pipe(
              v.string(),
              v.description('Name of the country where the template was created.'),
            ),
          }),
        ),
      ),
      user_settings: v.optional(
        v.partial(
          v.object({
            audio_prompt_language: v.pipe(
              v.string(),
              v.description(
                'Audio prompt language code.<br> American English: `en-US`<br>\nBritish English: `en-GB`<br>\nEspañol americano: `es-US`<br>\nFrançais canadien: `fr-CA`<br>\nDansk: `da-DK`<br>\nDeutsch: `de-DE`<br>\nEspañol: `es-ES`<br>\nFrançais: `fr-FR`<br>\nItaliano: `it-IT`<br>\nNederlands: `nl-NL`<br>\nPortugues portugal: `pt-PT`<br>\nJapanese: `ja-JP`<br>\nKorean: `ko-KO`<br>\nPortugues brasil: `pt-BR`<br>\nChinese: `zh-CN`<br>\nTaiwanese: `zh-TW`<br>',
              ),
            ),
            block_calls_without_caller_id: v.pipe(
              v.boolean(),
              v.description('Block Calls without Caller ID.'),
            ),
            call_handling: v.partial(
              v.object({
                business_hours: v.partial(
                  v.object({
                    business_hour_action: v.pipe(
                      v.union([
                        v.literal(0),
                        v.literal(1),
                        v.literal(9),
                        v.literal(26),
                        v.literal(50),
                      ]),
                      v.description(
                        'When a call is not answered:<br>\n0-Forward to voicemail;<br>\n1-Play a message, then disconnect; <br>\n9-Disconnect; <br>\n26-Forward to External Contacts; <br>\n50-Forward to another extension',
                      ),
                    ),
                    connect_to_operator: v.pipe(
                      v.partial(
                        v.object({
                          enable: v.pipe(v.boolean(), v.description('Enable connect to operator.')),
                          id: v.pipe(
                            v.string(),
                            v.description(
                              'Extension ID of user, zoomRoom, commonAreaPhone, autoReceptionist, callQueue or sharedLineGroup. This ID is passed along with the `type` if the `close_hour_action` was not set with a value of *26*.',
                            ),
                          ),
                          type: v.pipe(
                            v.picklist([
                              'user',
                              'zoomRoom',
                              'commonAreaPhone',
                              'autoReceptionist',
                              'callQueue',
                              'sharedLineGroup',
                            ]),
                            v.description(
                              'Values:<br>\n1-user,<br>\n2-callQueue, <br>\n3-autoReceptionist,<br>\n4-commonAreaPhone,<br>\n5-zoomRoom, <br>\n7-sharedLineGroup',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'Allow callers to press Zero to reach an operator or press One to leave a message, or allow neither of these options.',
                      ),
                    ),
                    custom_hours: v.array(
                      v.partial(
                        v.object({
                          from: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
                              ),
                            ),
                            v.description('Values:<br> \nhh:mm'),
                          ),
                          to: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
                              ),
                            ),
                            v.description('Values:<br> \nhh:mm'),
                          ),
                          type: v.pipe(
                            v.union([v.literal(1), v.literal(2)]),
                            v.description('Values:<br>\n1-24 Hours,<br>\n2-customized hours'),
                          ),
                          weekday: v.pipe(
                            v.union([
                              v.literal(1),
                              v.literal(2),
                              v.literal(3),
                              v.literal(4),
                              v.literal(5),
                              v.literal(6),
                              v.literal(7),
                            ]),
                            v.description('Values: 1-7 sun-sat'),
                          ),
                        }),
                      ),
                    ),
                    ring_type: v.pipe(
                      v.union([v.literal(0), v.literal(1)]),
                      v.description(
                        'Call Handling Ring Mode:<br>\n0-Simultaneous,<br>\n1-Sequential',
                      ),
                    ),
                    ringing_duration: v.pipe(
                      v.union([
                        v.literal(15),
                        v.literal(20),
                        v.literal(25),
                        v.literal(30),
                        v.literal(35),
                        v.literal(40),
                        v.literal(45),
                        v.literal(50),
                        v.literal(55),
                        v.literal(60),
                      ]),
                      v.description(
                        'Ringing Duration for Each Device, in seconds. Values:<br>\n15,20,25,30,35,40,45,50,55,60',
                      ),
                    ),
                    type: v.pipe(
                      v.union([v.literal(1), v.literal(2)]),
                      v.description('Values:<br>\n1-24 Hours, 7 Days a Week;<br>\n2-Custom Hours'),
                    ),
                  }),
                ),
                close_hours: v.partial(
                  v.object({
                    close_hour_action: v.pipe(
                      v.union([
                        v.literal(0),
                        v.literal(1),
                        v.literal(9),
                        v.literal(26),
                        v.literal(50),
                      ]),
                      v.description(
                        'Action to take when a call is not answered:<br>\n0-Forward to voicemail; <br>\n1-Play a message, then disconnect; <br>\n9-Disconnect; <br>\n26-Forward to External Contacts; <br>\n50-Forward to another extension\n',
                      ),
                    ),
                    connect_to_operator: v.pipe(
                      v.partial(
                        v.object({
                          enable: v.pipe(v.boolean(), v.description('Enable connect to operator.')),
                          id: v.pipe(
                            v.string(),
                            v.description(
                              'Extension ID of user, zoomRoom, commonAreaPhone, autoReceptionist, callQueue or sharedLineGroup. This ID is passed along with the `type` if the `close_hour_action` was not set with a value of *26*.',
                            ),
                          ),
                          type: v.pipe(
                            v.picklist([
                              'user',
                              'zoomRoom',
                              'commonAreaPhone',
                              'autoReceptionist',
                              'callQueue',
                              'sharedLineGroup',
                            ]),
                            v.description(
                              'Values:<br>\n1-user,<br>\n2-callQueue, <br>\n3-autoReceptionist,<br>\n4-commonAreaPhone,<br>\n5-zoomRoom, <br>\n7-sharedLineGroup',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'Allow callers to press Zero to reach an operator or press One to leave a message, or allow neither of these options.',
                      ),
                    ),
                    max_wait_time: v.pipe(
                      v.union([
                        v.literal(15),
                        v.literal(20),
                        v.literal(25),
                        v.literal(30),
                        v.literal(35),
                        v.literal(40),
                        v.literal(45),
                        v.literal(50),
                        v.literal(55),
                        v.literal(60),
                      ]),
                      v.description(
                        'Maximum wait time, in seconds. Values:<br>\n15,20,25,30,35,40,45,50,55,60',
                      ),
                    ),
                  }),
                ),
              }),
            ),
            desk_phone: v.partial(
              v.object({ pin_code: v.pipe(v.string(), v.description('Pin code.')) }),
            ),
            hold_music: v.pipe(
              v.picklist(['default', 'disable']),
              v.description(
                'The value of this field can be either `default` or `disable`.\n\n* `default`: This means that the hold music can be set using the [audio library](https://support.zoom.us/hc/en-us/articles/360028212652-Using-the-audio-library-to-customize-greetings-and-hold-music).\n\n* `disable`: This means that the hold music is disabled.',
              ),
            ),
          }),
        ),
      ),
    }),
  )
  .output(v.any())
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
    v.object({
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 300 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(300),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
      next_page_token: v.optional(v.string()),
    }),
  )
  .output(
    v.object({
      next_page_token: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          ),
        ),
      ),
      page_size: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.maxValue(100)), 30),
        v.description('The number of records returned within a single API call.'),
      ),
      shared_line_groups: v.optional(
        v.array(
          v.partial(
            v.object({
              display_name: v.pipe(
                v.string(),
                v.description('Display Name of the Shared Line Group.'),
              ),
              extension_number: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Extension number assigned to the Shared Line Group.'),
              ),
              id: v.pipe(v.string(), v.description('Unique Identifier of the Shared Line Group.')),
              phone_numbers: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      id: v.pipe(
                        v.string(),
                        v.description('Unique identifier of the phone number.'),
                      ),
                      number: v.pipe(v.string(), v.description('Phone number in E164 format.')),
                      status: v.pipe(
                        v.picklist(['pending', 'available']),
                        v.description('Status of the number.'),
                      ),
                    }),
                  ),
                ),
                v.description('Phone Numbers Assigned to the Shared Line Group.'),
              ),
              site: v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description(
                      'Unique Identifier of the [Site](https://marketplace.zoom.us/docs/api-reference/zoom-api/phone-site/getasite).',
                    ),
                  ),
                  name: v.pipe(v.string(), v.description('Name of the Site.')),
                }),
              ),
              status: v.pipe(
                v.picklist(['active', 'inactive']),
                v.description('Status of the Shared Line Group.'),
              ),
            }),
          ),
        ),
      ),
      total_records: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Total records found in the response for this request.'),
        ),
      ),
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
    v.object({
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('Provide a description for the shared line group.'),
        ),
      ),
      display_name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(200)),
        v.description('Provide a name to help identify the shared line group.'),
      ),
      extension_number: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Extension number to be assigned to the shared line group. If a [site code has been assigned](https://support.zoom.us/hc/en-us/articles/360020809672#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b) to the site, provide the short extension number ',
          ),
        ),
      ),
      site_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) that you would like to use for the shared line group. You will only be able to add members that belong to this site to the shared line group.\n\nThis field is required only if the [multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) option has been enabled for the account.',
          ),
        ),
      ),
    }),
  )
  .output(v.any())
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
  .input(v.object({ sharedLineGroupId: v.string() }))
  .output(
    v.partial(
      v.object({
        display_name: v.pipe(v.string(), v.description('Display Name of the Shared Line Group.')),
        extension_number: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Extension number assigned to the Shared Line Group.'),
        ),
        id: v.pipe(v.string(), v.description('Unique Identifier of the Shared Line Group.')),
        members: v.pipe(
          v.partial(
            v.object({
              common_area_phones: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      id: v.pipe(
                        v.string(),
                        v.description(
                          'Unique identifier of the [Common Area Phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones). ',
                        ),
                      ),
                      name: v.pipe(
                        v.string(),
                        v.description(
                          'Name of the [Common Area Phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones). ',
                        ),
                      ),
                    }),
                  ),
                ),
                v.description(
                  '[Common Area Phones](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones) that are members of the shared line group.',
                ),
              ),
              users: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      id: v.pipe(v.string(), v.description('Unique identifier of the user.')),
                      name: v.pipe(v.string(), v.description('Name of the user.')),
                    }),
                  ),
                ),
                v.description('Users who are members of the Shared Line Group.'),
              ),
            }),
          ),
          v.description(
            'View current [members](https://support.zoom.us/hc/en-us/articles/360038850792-Setting-up-shared-line-groups#h_3ffbbb77-a009-4c09-91e4-81fc264b61d6) of the shared line group.',
          ),
        ),
        phone_numbers: v.pipe(
          v.array(
            v.partial(
              v.object({
                id: v.pipe(v.string(), v.description('Unique identifier of the phone number.')),
                number: v.pipe(v.string(), v.description('Phone number in E164 format.')),
              }),
            ),
          ),
          v.description(
            'Object representing information about phone number(s) assigned to the group.',
          ),
        ),
        primary_number: v.pipe(
          v.string(),
          v.description(
            'If you have multiple direct phone numbers assigned to the shared line group, this is the primary number selected for desk phones. The primary number shares the same line as the extension number. This means if a caller is routed to the shared line group through an auto receptionist, the line associated with the primary number will be used.',
          ),
        ),
        site: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description(
                  'Unique Identifier of the [Site](https://marketplace.zoom.us/docs/api-reference/zoom-api/phone-site/getasite).',
                ),
              ),
              name: v.pipe(v.string(), v.description('Name of the Site.')),
            }),
          ),
          v.description('Site assigned to the Shared Line Group.'),
        ),
        status: v.pipe(
          v.picklist(['active', 'inactive']),
          v.description('Status of the Shared Line Group.'),
        ),
        timezone: v.pipe(v.string(), v.description('Timezone used for the Business Hours.')),
      }),
    ),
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
  .input(v.object({ sharedLineGroupId: v.string() }))
  .output(v.any())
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
    v.object({
      sharedLineGroupId: v.string(),
      display_name: v.optional(
        v.pipe(v.string(), v.description('Display Name of the Shared Line Group.')),
      ),
      extension_number: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Extension number assigned to the Shared Line Group.'),
        ),
      ),
      primary_number: v.optional(
        v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description('Phone Number ID. Unique Identifier of the Phone Number.'),
              ),
              number: v.pipe(
                v.string(),
                v.description(
                  'Phone Number that you would like to assign as the primary number for this Shared Line Group.',
                ),
              ),
            }),
          ),
          v.description(
            'If you have multiple direct phone numbers assigned to the shared line group, select a number from those numbers as the primary number. The primary number shares the same line as the extension number. This means if a caller is routed to the shared line group through an auto receptionist, the line associated with the primary number will be used. A pending number cannot be used as a Primary Number.',
          ),
        ),
      ),
      status: v.optional(
        v.pipe(
          v.picklist(['active', 'inactive']),
          v.description('Status of the Shared Line Group.'),
        ),
      ),
      timezone: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Timezone to be used for the Business Hours. A value should be provided from the IDs listed [here](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones).',
          ),
        ),
      ),
    }),
  )
  .output(v.any())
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
    v.object({
      sharedLineGroupId: v.string(),
      members: v.optional(
        v.pipe(
          v.partial(
            v.object({
              common_area_phone_ids: v.pipe(
                v.array(v.string()),
                v.description('Unique identifier(s) of the Common Area Phone. '),
              ),
              users: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      email: v.pipe(v.string(), v.description('Email address of the user.')),
                      id: v.pipe(v.string(), v.description('Unique identifier of the user.')),
                    }),
                  ),
                ),
                v.description('Zoom Phone users on the account.'),
              ),
            }),
          ),
          v.description(
            'Members can comprise of users on the account as well as common area phones. You can add a maximum of 10 members at once.',
          ),
        ),
      ),
    }),
  )
  .output(v.any())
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
  .input(v.object({ sharedLineGroupId: v.string() }))
  .output(v.any())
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
  .input(v.object({ sharedLineGroupId: v.string(), memberId: v.string() }))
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
    v.object({
      sharedLineGroupId: v.string(),
      phone_numbers: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                id: v.pipe(v.string(), v.description('Unique Identifier of the phone number.')),
                number: v.pipe(v.string(), v.description('Phone number.')),
              }),
            ),
          ),
          v.description('Phone number(s) to be assigned to the Shared Line Group.'),
        ),
      ),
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
  .input(v.object({ sharedLineGroupId: v.string(), phoneNumberId: v.string() }))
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
    v.object({
      next_page_token: v.optional(v.string()),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 300 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(300),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      byoc_sip_trunk: v.optional(
        v.array(
          v.partial(
            v.object({
              carrier: v.pipe(v.string(), v.description('Name of the carrier.')),
              carrier_account: v.pipe(
                v.string(),
                v.description('The account associated to the carrier.'),
              ),
              id: v.pipe(v.string(), v.description('The unique SIP Trunk ID.')),
              name: v.pipe(v.string(), v.description('The display name of the SIP Trunk.')),
              region: v.pipe(v.string(), v.description('The region of the carrier.')),
              sbc_label: v.pipe(
                v.string(),
                v.description('The Session Border Controller (SBC) routing label.'),
              ),
            }),
          ),
        ),
      ),
      next_page_token: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is **15 minutes**.',
          ),
        ),
      ),
      page_size: v.pipe(
        v.optional(v.pipe(v.number(), v.integer()), 30),
        v.description(
          'The number of records returned within a single API call. The default is **30**, and the maximum is **100**.',
        ),
      ),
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
    v.object({
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 300 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(300),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
      next_page_token: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        next_page_token: v.pipe(
          v.string(),
          v.description(
            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          ),
        ),
        page_size: v.pipe(
          v.string(),
          v.description('The number of records returned within a single API call.'),
        ),
        sites: v.pipe(
          v.array(
            v.partial(
              v.object({
                country: v.pipe(
                  v.partial(
                    v.object({
                      code: v.pipe(
                        v.string(),
                        v.description(
                          'Two lettered country [code](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries).',
                        ),
                      ),
                      name: v.pipe(v.string(), v.description('Name of the country.')),
                    }),
                  ),
                  v.description('Site country'),
                ),
                id: v.pipe(v.string(), v.description('Site ID. Unique Identifier of the site.')),
                main_auto_receptionist: v.pipe(
                  v.partial(
                    v.object({
                      extension_id: v.pipe(v.string(), v.description('Extension ID')),
                      extension_number: v.pipe(v.string(), v.description('Extension number')),
                      id: v.pipe(
                        v.string(),
                        v.description(
                          'Identifier of the [auto receptionist](https://support.zoom.us/hc/en-us/articles/360021121312-Managing-Auto-Receptionists-and-Interactive-Voice-Response-IVR-).',
                        ),
                      ),
                      name: v.pipe(v.string(), v.description('Name of the auto receptionist.')),
                    }),
                  ),
                  v.description('Auto Receptionist for each site.'),
                ),
                name: v.pipe(v.string(), v.description('Name of the Site.')),
                site_code: v.pipe(v.string(), v.description('Site Code')),
              }),
            ),
          ),
          v.description('List of site(s).'),
        ),
        total_records: v.pipe(v.string(), v.description('Total number of records returned.')),
      }),
    ),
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
    v.object({
      auto_receptionist_name: v.pipe(
        v.string(),
        v.description(
          'Display name of the [auto-receptionist](https://support.zoom.us/hc/en-us/articles/360021121312-Managing-Auto-Receptionists-and-Integrated-Voice-Response-IVR-) for the site.',
        ),
      ),
      default_emergency_address: v.optional(
        v.object({
          address_line1: v.pipe(
            v.string(),
            v.description(
              'Address Line 1 of the  [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address) consisting of house number and street name.',
            ),
          ),
          address_line2: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Address Line 2 of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address) consisting of Building number, floor number, unit, etc.',
              ),
            ),
          ),
          city: v.pipe(
            v.string(),
            v.description(
              'City of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).',
            ),
          ),
          country: v.pipe(
            v.pipe(v.string(), v.codePoints(2)),
            v.description(
              "Two lettered country code (Aplha-2 code in ISO-3166) standard of the Site's [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).",
            ),
          ),
          state_code: v.pipe(
            v.string(),
            v.description(
              'State Code of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).',
            ),
          ),
          zip: v.pipe(
            v.string(),
            v.description(
              'Zip Code of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).',
            ),
          ),
        }),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('Name of the Site.'),
      ),
      short_extension: v.optional(
        v.pipe(
          v.object({
            length: v.pipe(
              v.optional(v.pipe(v.number(), v.integer()), 3),
              v.description(
                'Specify the length of short extension numbers for the site.\n\nSince there is a default 6-digit limit on extensions, the short extension can be 2 to 5 digits and the length of site code added to the length of short extension can not exceed a value of `6` (i.e., length of `site_code`+ length of `short_extension` should always be less than or equal to 6).',
              ),
            ),
          }),
          v.description('Short extension of the phone site.'),
        ),
      ),
      site_code: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Identifier for a site. If site code is enabled, this field is required.\n\n',
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        id: v.pipe(v.string(), v.description('Site ID: Unique Identifier of a site.')),
        name: v.pipe(v.string(), v.description('Name of the site.')),
      }),
    ),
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
  .input(v.object({ siteId: v.string() }))
  .output(
    v.partial(
      v.object({
        country: v.pipe(
          v.partial(
            v.object({
              code: v.pipe(
                v.string(),
                v.description(
                  'Two lettered country [code](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries).',
                ),
              ),
              name: v.pipe(v.string(), v.description('Name of the country.')),
            }),
          ),
          v.description('Site country'),
        ),
        id: v.pipe(v.string(), v.description('Site ID. Unique Identifier of the site.')),
        main_auto_receptionist: v.pipe(
          v.partial(
            v.object({
              extension_id: v.pipe(v.string(), v.description('Extension ID')),
              extension_number: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Extension number'),
              ),
              id: v.pipe(v.string(), v.description('Unique Identifier of the Auto Receptionist.')),
              name: v.pipe(v.string(), v.description('Name of the auto receptionist.')),
            }),
          ),
          v.description(
            '[Main Auto Receptionist](https://support.zoom.us/hc/en-us/articles/360021121312#h_bc7ff1d5-0e6c-40cd-b889-62010cb98c57) for each site.',
          ),
        ),
        name: v.pipe(v.string(), v.description('Name of the Site.')),
        short_extension: v.pipe(
          v.object({
            length: v.pipe(
              v.optional(v.pipe(v.number(), v.integer()), 3),
              v.description('The length of short extension number for the site.'),
            ),
          }),
          v.description('Short extension of the phone site.'),
        ),
        site_code: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            '[Site Code](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b)',
          ),
        ),
      }),
    ),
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
  .input(v.object({ siteId: v.string(), transfer_site_id: v.string() }))
  .output(v.any())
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
    v.object({
      siteId: v.string(),
      name: v.optional(v.pipe(v.string(), v.description('Name of the site.'))),
      site_code: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            '[Site Code](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b).',
          ),
        ),
      ),
    }),
  )
  .output(v.any())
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
    v.object({
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(100),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
      next_page_token: v.optional(v.string()),
      site_id: v.optional(v.string()),
    }),
  )
  .output(
    v.object({
      next_page_token: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          ),
        ),
      ),
      page_size: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.maxValue(100)), 30),
        v.description('The number of records returned from a single API call.'),
      ),
      total_records: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total records found for this query.'),
        ),
      ),
      users: v.optional(
        v.array(
          v.partial(
            v.object({
              calling_plans: v.array(
                v.partial(
                  v.object({
                    name: v.pipe(
                      v.string(),
                      v.description('Name of the calling plan that user is enrolled in.'),
                    ),
                    type: v.pipe(
                      v.string(),
                      v.description('Type of calling plan that user is enrolled in.'),
                    ),
                  }),
                ),
              ),
              email: v.pipe(
                v.pipe(v.string(), v.email()),
                v.description('Email address of the user.'),
              ),
              extension_number: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description("Extension number assigned to the user's Zoom phone number."),
              ),
              id: v.pipe(v.string(), v.description('Unique Identifier of the user (userId).')),
              name: v.pipe(v.string(), v.description('Name of the user.')),
              phone_user_id: v.pipe(
                v.string(),
                v.description('Zoom Phone Identifier of the user.'),
              ),
              site: v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description(
                      'Unique Identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites).',
                    ),
                  ),
                  name: v.pipe(v.string(), v.description('Name of the site.')),
                }),
              ),
              status: v.pipe(
                v.string(),
                v.description(
                  "Displays the status of the user's Zoom Phone license. The value can be either of the following:<br>\n`activate`: Active Zoom phone user.<br>\n`deactivate`: User with Zoom phone license disabled. This type of user can't make or receive calls.",
                ),
              ),
            }),
          ),
        ),
      ),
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
  .input(v.object({ userId: v.string() }))
  .output(
    v.pipe(
      v.partial(
        v.object({
          calling_plan: v.pipe(
            v.array(
              v.partial(
                v.object({
                  type: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'The [type](https://marketplace.zoom.us/docs/api-reference/other-references/plans#zoom-phone-calling-plans) of calling plan. ',
                    ),
                  ),
                }),
              ),
            ),
            v.description('Calling Plan of the user'),
          ),
          email: v.pipe(v.string(), v.description('Email address of the user.')),
          extension_number: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Extension number'),
          ),
          id: v.pipe(v.string(), v.description('Zoom User Id.')),
          phone_numbers: v.array(
            v.partial(
              v.object({
                id: v.pipe(v.string(), v.description('Phone Number Id')),
                number: v.pipe(v.string(), v.description('Phone number')),
              }),
            ),
          ),
          phone_user_id: v.pipe(v.string(), v.description('Zoom Phone User Id.')),
          site_admin: v.pipe(
            v.boolean(),
            v.description(
              'Indicates whether the user is a [site admin](https://support.zoom.us/hc/en-us/articles/360042099012) or not.',
            ),
          ),
          site_id: v.pipe(
            v.string(),
            v.description(
              'Unique Identifier of a [site](https://support.zoom.us/hc/en-us/articles/360020809672).',
            ),
          ),
          status: v.pipe(
            v.picklist(['activate', 'deactivate']),
            v.description(
              'The status of the user.<br>\n`activate`: An active user. <br>\n`deactivate`: User has been deactivated from the ZoomPhone system.',
            ),
          ),
        }),
      ),
      v.description('Zoom User Profile'),
    ),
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
    v.object({
      userId: v.string(),
      extension_number: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The extension number of the user. The number must be complete (i.e. site number + short extension).',
          ),
        ),
      ),
      site_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672) where the user should be moved or assigned. ',
          ),
        ),
      ),
    }),
  )
  .output(v.any())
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
    v.object({
      userId: v.string(),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 300 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(300),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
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
      type: v.optional(v.picklist(['all', 'missed'])),
      next_page_token: v.optional(v.string()),
      phone_number: v.optional(v.string()),
      time_type: v.optional(v.optional(v.picklist(['startTime', 'endTime']), 'startTime')),
    }),
  )
  .output(
    v.pipe(
      v.partial(
        v.object({
          call_logs: v.pipe(
            v.array(
              v.partial(
                v.object({
                  accepted_by: v.pipe(
                    v.partial(
                      v.object({
                        extension_number: v.string(),
                        location: v.string(),
                        name: v.string(),
                        number_type: v.string(),
                        phone_number: v.string(),
                      }),
                    ),
                    v.description('Indicates who accepted the call.'),
                  ),
                  call_id: v.pipe(
                    v.string(),
                    v.description('Unique identifier of the phone call.'),
                  ),
                  callee_name: v.pipe(v.string(), v.description('Contact name of callee')),
                  callee_number: v.pipe(v.string(), v.description('Number of callee')),
                  callee_number_type: v.pipe(
                    v.string(),
                    v.description("Type of callee's number. 1 - internal | 2 - external"),
                  ),
                  caller_name: v.pipe(v.string(), v.description('Contact name of caller')),
                  caller_number: v.pipe(v.string(), v.description('Number of caller')),
                  caller_number_type: v.pipe(
                    v.string(),
                    v.description("Type of caller's number. 1 - internal | 2 - external"),
                  ),
                  charge: v.pipe(v.string(), v.description('Billing charge for the call.')),
                  client_code: v.pipe(v.string(), v.description('Client code.')),
                  date_time: v.pipe(v.string(), v.description('Start time of the call')),
                  direction: v.pipe(
                    v.string(),
                    v.description('Direction of the call. "inbound" | "outbound"'),
                  ),
                  duration: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Duration of the call in seconds.'),
                  ),
                  forwarded_by: v.pipe(
                    v.partial(
                      v.object({
                        extension_number: v.string(),
                        location: v.string(),
                        name: v.string(),
                        number_type: v.string(),
                        phone_number: v.string(),
                      }),
                    ),
                    v.description('Indicates where the call was forwarded from.'),
                  ),
                  forwarded_to: v.pipe(
                    v.partial(
                      v.object({
                        extension_number: v.string(),
                        location: v.string(),
                        name: v.string(),
                        number_type: v.string(),
                        phone_number: v.string(),
                      }),
                    ),
                    v.description('Indicates who the call was forwarded to.'),
                  ),
                  has_recording: v.pipe(
                    v.boolean(),
                    v.description('Whether the call has a recording or not.'),
                  ),
                  has_voicemail: v.pipe(
                    v.boolean(),
                    v.description('Whether the call has voicemail or not.'),
                  ),
                  id: v.pipe(v.string(), v.description('Call Log ID')),
                  outgoing_by: v.partial(
                    v.object({
                      extension_number: v.string(),
                      location: v.string(),
                      name: v.string(),
                      number_type: v.string(),
                      phone_number: v.string(),
                    }),
                  ),
                  path: v.pipe(v.string(), v.description('Path of the call log.')),
                  rate: v.pipe(v.string(), v.description('Billing rate for the call.')),
                  recording_type: v.pipe(
                    v.string(),
                    v.description(
                      'Recording type. <br>\n* `1` - On-demand recording.<br>\n* `2` - Automatic recording.',
                    ),
                  ),
                  result: v.pipe(
                    v.string(),
                    v.description(
                      'Result of the call. "call_connected" | "recorded" | "no_answer"',
                    ),
                  ),
                  site: v.partial(
                    v.object({
                      id: v.pipe(
                        v.string(),
                        v.description(
                          'Target [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) in which the phone number was assigned. Sites allow you to organize the phone users in your organization. For example, you sites could be created based on different office locations.',
                        ),
                      ),
                      name: v.pipe(
                        v.string(),
                        v.description('Name of the site where the phone number is assigned.'),
                      ),
                    }),
                  ),
                  user_id: v.pipe(v.string(), v.description('User ID or user email.')),
                  waiting_time: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Waiting time for the call, in seconds.'),
                  ),
                }),
              ),
            ),
            v.description('Call Log'),
          ),
          from: v.pipe(
            v.string(),
            v.description('Date from which you would like to view the logs.'),
          ),
          next_page_token: v.pipe(
            v.string(),
            v.description(
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
            ),
          ),
          page_count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Total number of pages'),
          ),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of records returned within a single API call for each page.'),
          ),
          to: v.pipe(
            v.string(),
            v.description('Date up to which you would like to view the phone log.'),
          ),
          total_records: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The total number of records returned.'),
          ),
        }),
      ),
      v.description('Phone User Call Logs'),
    ),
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
  .input(v.object({ userId: v.string(), callLogId: v.string() }))
  .output(v.any())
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
    v.object({
      userId: v.string(),
      calling_plans: v.optional(
        v.array(
          v.partial(
            v.object({
              type: v.pipe(
                v.string(),
                v.description(
                  '[Type](https://marketplace.zoom.us/docs/api-reference/other-references/plans#zoom-phone-calling-plans) of the calling plan.',
                ),
              ),
            }),
          ),
        ),
      ),
    }),
  )
  .output(v.any())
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
  .input(v.object({ userId: v.string(), type: v.string() }))
  .output(v.any())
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
    v.object({
      userId: v.string(),
      phone_numbers: v.optional(
        v.array(
          v.partial(
            v.object({
              id: v.pipe(v.string(), v.description('ID for phone number')),
              number: v.pipe(v.string(), v.description('Phone number in E164 format.')),
            }),
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        phone_numbers: v.pipe(
          v.array(
            v.partial(
              v.object({
                id: v.pipe(v.string(), v.description('ID of the phone number')),
                number: v.pipe(
                  v.string(),
                  v.description('The phone number that is assigned to the user.'),
                ),
              }),
            ),
          ),
          v.description('Assigned phone number'),
        ),
      }),
    ),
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
  .input(v.object({ userId: v.string(), phoneNumberId: v.string() }))
  .output(v.any())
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
    v.object({
      userId: v.string(),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 300 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(300),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
      next_page_token: v.optional(v.string()),
      from: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      to: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.partial(
        v.object({
          from: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('Start date for the query.'),
          ),
          next_page_token: v.pipe(
            v.string(),
            v.description(
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
            ),
          ),
          page_count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Total number of pages.'),
          ),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of records returned within a single API call for each page.'),
          ),
          recordings: v.pipe(
            v.array(
              v.partial(
                v.object({
                  callee_name: v.pipe(v.string(), v.description('Contact name of callee')),
                  callee_number: v.pipe(v.string(), v.description('Number of callee')),
                  callee_number_type: v.pipe(
                    v.string(),
                    v.description("Type of callee's number. 1 - internal | 2 - external"),
                  ),
                  caller_name: v.pipe(v.string(), v.description('Contact name of caller')),
                  caller_number: v.pipe(v.string(), v.description('Number of caller')),
                  caller_number_type: v.pipe(
                    v.string(),
                    v.description("Type of caller's number. 1 - internal | 2 - external"),
                  ),
                  date_time: v.pipe(
                    v.string(),
                    v.description('Date and time at which the record is received'),
                  ),
                  direction: v.pipe(
                    v.string(),
                    v.description('Direction of the call. "inbound" | "outbound"'),
                  ),
                  download_url: v.pipe(
                    v.string(),
                    v.description(
                      "Download url for the recording. For security purposes, you must provide an OAuth access token in the auth header to download the recording file using this url. <br>\n\nExample request:<br>\n```\ncurl --request GET \\\n  --url {download_url} \\\n  --header 'authorization: Bearer {access_token} \\\n  --header 'content-type: application/json'\n```\n",
                    ),
                  ),
                  duration: v.pipe(
                    v.string(),
                    v.description(
                      'Duration of the call formatted as hh:mm:ss, for example: `05:01` for five minutes and one second.',
                    ),
                  ),
                  id: v.pipe(v.string(), v.description('ID of recording')),
                }),
              ),
            ),
            v.description('Recordings'),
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
          total_records: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The total number of records returned.'),
          ),
        }),
      ),
      v.description('Phone User Recordings'),
    ),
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
  .input(v.object({ userId: v.string() }))
  .output(
    v.pipe(
      v.partial(
        v.object({
          area_code: v.pipe(v.string(), v.description('Area Code of User')),
          company_number: v.pipe(
            v.string(),
            v.description(
              "The [company number](https://support.zoom.us/hc/en-us/articles/360028553691) can be used by external callers to reach your phone users (by dialing the main company number and the user's extension). It can also be used by phone users as their caller ID when making calls.",
            ),
          ),
          desk_phone: v.pipe(
            v.partial(
              v.object({
                keys_positions: v.partial(
                  v.object({
                    primary_number: v.pipe(
                      v.string(),
                      v.description('Primary number of the user.'),
                    ),
                  }),
                ),
              }),
            ),
            v.description('Contains information on phones or devices provisioned for the user.'),
          ),
          outbound_caller: v.pipe(
            v.partial(
              v.object({ number: v.pipe(v.string(), v.description('Outbound calling number')) }),
            ),
            v.description('Outbound Caller Info'),
          ),
          outbound_caller_ids: v.partial(
            v.object({
              is_default: v.pipe(
                v.boolean(),
                v.description(
                  'Whether the outbound caller ID is the default or not. If `true`, the outbound caller ID is the default caller ID.',
                ),
              ),
              name: v.pipe(v.string(), v.description('Outbound caller name.')),
              number: v.pipe(v.string(), v.description('Outbound caller number.')),
            }),
          ),
          voice_mail: v.pipe(
            v.partial(
              v.object({
                access_user_id: v.pipe(
                  v.string(),
                  v.description(
                    'The user that is allowed to access voicemail messages for the extension.',
                  ),
                ),
                delete: v.pipe(
                  v.boolean(),
                  v.description(
                    'Specifies whether the user has delete permissions. The default is **false**.',
                  ),
                ),
                download: v.pipe(
                  v.boolean(),
                  v.description(
                    'Specifies whether the user has download permissions. The default is **false**.',
                  ),
                ),
                shared_id: v.pipe(
                  v.string(),
                  v.description(
                    'Unique identifier of the shared voicemail that the user can access.',
                  ),
                ),
              }),
            ),
            v.description(
              '[Shared voicemail access](https://support.zoom.us/hc/en-us/articles/360033863991-Sharing-and-controlling-access-to-a-voicemail-inbox) assigned to user.',
            ),
          ),
        }),
      ),
      v.description('Phone User Setting'),
    ),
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
    v.object({
      userId: v.string(),
      settingType: v.string(),
      voice_mail: v.optional(
        v.pipe(
          v.partial(
            v.object({
              access_user_id: v.pipe(
                v.string(),
                v.description(
                  'Specify the user ID of a user with whom to share voicemail access permissions. ',
                ),
              ),
              delete: v.pipe(
                v.boolean(),
                v.description(
                  'Specifies whether the user has delete permissions. The default is **false**.',
                ),
              ),
              download: v.pipe(
                v.boolean(),
                v.description(
                  'Specifies whether the user has download permissions. The default is **false**.',
                ),
              ),
            }),
          ),
          v.description('Update the voicemail setting.'),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        voice_mail: v.partial(
          v.object({
            access_user_id: v.pipe(
              v.string(),
              v.description(
                'The user that is allowed to access voicemail messages for the extension.',
              ),
            ),
            delete: v.pipe(
              v.boolean(),
              v.description(
                'Specifies whether the user has delete permissions. The default is **false**.',
              ),
            ),
            download: v.pipe(
              v.boolean(),
              v.description(
                'Specifies whether the user has download permissions. The default is **false**.',
              ),
            ),
            shared_id: v.pipe(
              v.string(),
              v.description('Unique identifier of the voicemail that the user can access.'),
            ),
          }),
        ),
      }),
    ),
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
  .input(v.object({ userId: v.string(), settingType: v.string(), shared_id: v.string() }))
  .output(v.any())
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
    v.object({
      settingType: v.string(),
      userId: v.string(),
      voice_mail: v.optional(
        v.pipe(
          v.partial(
            v.object({
              access_user_id: v.pipe(
                v.string(),
                v.description(
                  'Specify the user ID of the user whose voicemail permissions need to be updated.',
                ),
              ),
              delete: v.pipe(
                v.boolean(),
                v.description(
                  'Specify whether the user has delete permissions. The default is **false**.',
                ),
              ),
              download: v.pipe(
                v.boolean(),
                v.description(
                  'Specify whether the user has download permissions. The default is **false**.',
                ),
              ),
              shared_id: v.pipe(v.string(), v.description('\nSpecify the ID of the voicemail.')),
            }),
          ),
          v.description('Update the voicemail setting.'),
        ),
      ),
    }),
  )
  .output(v.any())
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
    v.object({
      userId: v.string(),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 300 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(300),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
      status: v.optional(v.optional(v.picklist(['all', 'read', 'unread']), 'all')),
      next_page_token: v.optional(v.string()),
      from: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      to: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.partial(
        v.object({
          from: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('Start date for the query.'),
          ),
          next_page_token: v.pipe(
            v.string(),
            v.description(
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
            ),
          ),
          page_count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Total number of page'),
          ),
          page_size: v.pipe(v.pipe(v.number(), v.integer()), v.description('Size of each page')),
          to: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('End date.'),
          ),
          total_records: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Total number of records'),
          ),
          voice_mails: v.pipe(
            v.array(
              v.partial(
                v.object({
                  callee_name: v.pipe(v.string(), v.description('Contact name of callee')),
                  callee_number: v.pipe(v.string(), v.description('Number of callee')),
                  callee_number_type: v.pipe(
                    v.string(),
                    v.description("Type of callee's number. 1 - internal | 2 - external"),
                  ),
                  caller_name: v.pipe(v.string(), v.description('Contact name of caller')),
                  caller_number: v.pipe(v.string(), v.description('Number of caller ')),
                  caller_number_type: v.pipe(
                    v.string(),
                    v.description("Type of caller's number. 1 - internal | 2 - external"),
                  ),
                  date_time: v.pipe(v.string(), v.description('Date the voice mail started')),
                  download_url: v.pipe(v.string(), v.description('Download url of attachment')),
                  duration: v.pipe(
                    v.string(),
                    v.description(
                      'Duration of the voice mail, formatted as hh:mm:ss, for example: `06:30` for six minutes and thirty seconds.',
                    ),
                  ),
                  id: v.pipe(v.string(), v.description('Id of voice mail')),
                  status: v.pipe(
                    v.picklist(['read', 'unread']),
                    v.description("Status of the voice mail. Can be either 'read' or 'unread'"),
                  ),
                }),
              ),
            ),
            v.description('Voice Mails'),
          ),
        }),
      ),
      v.description('Phone User Voice Mails'),
    ),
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
  .input(v.object({ voicemailId: v.string() }))
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
