import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const phoneRouter = t.router({
  postPhoneAutoReceptionists: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPhoneAutoReceptionistsAutoReceptionistId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneAutoReceptionistsAutoReceptionistIdPhoneNumbers: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneAutoReceptionistsAutoReceptionistIdPhoneNumbers: t.procedure
    .input(v.object({ autoReceptionistId: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneAutoReceptionistsAutoReceptionistIdPhoneNumbersPhoneNumberId: t.procedure
    .input(v.object({ autoReceptionistId: v.string(), phoneNumberId: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneBlockedList: t.procedure
    .input(
      v.object({
        next_page_token: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(100)), 30),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneBlockedList: t.procedure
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
        v.object({
          id: v.pipe(v.string(), v.description('Unique identifier of the blocked list.')),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneBlockedListBlockedListId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneBlockedListBlockedListId: t.procedure
    .input(v.object({ blockedListId: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPhoneBlockedListBlockedListId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneByocNumbers: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneCallLogs: t.procedure
    .input(
      v.object({
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
        from: v.optional(v.string()),
        to: v.optional(v.string()),
        type: v.optional(v.string()),
        next_page_token: v.optional(v.string()),
        path: v.optional(v.string()),
        time_type: v.optional(v.picklist(['startTime', 'endTime']), 'startTime'),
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
              v.description(
                'The number of records returned within a single API call for each page.',
              ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneCallQueues: t.procedure
    .input(
      v.object({
        next_page_token: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(100)), 30),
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
                        source: v.pipe(
                          v.picklist(['internal', 'external']),
                          v.description('Source'),
                        ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneCallQueues: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneCallQueuesCallQueueId: t.procedure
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
                    id: v.pipe(
                      v.string(),
                      v.description('User ID: Unique Identifier of the user.'),
                    ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneCallQueuesCallQueueId: t.procedure
    .input(v.object({ callQueueId: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPhoneCallQueuesCallQueueId: t.procedure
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
            v.description(
              'Status of the Call Queue. Allowed values:<br>\n`active`<br>\n`inactive`',
            ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPhoneCallQueuesCallQueueIdManager: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneCallQueuesCallQueueIdMembers: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneCallQueuesCallQueueIdMembers: t.procedure
    .input(v.object({ callQueueId: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneCallQueuesCallQueueIdMembersMemberId: t.procedure
    .input(v.object({ callQueueId: v.string(), memberId: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneCallQueuesCallQueueIdPhoneNumbers: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneCallQueuesCallQueueIdPhoneNumbers: t.procedure
    .input(v.object({ callQueueId: v.string() }))
    .output(v.partial(v.object({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneCallQueuesCallQueueIdPhoneNumbersPhoneNumberId: t.procedure
    .input(v.object({ callQueueId: v.string(), phoneNumberId: v.string() }))
    .output(v.partial(v.object({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneCallQueuesCallQueueIdRecordings: t.procedure
    .input(
      v.object({
        callQueueId: v.string(),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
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
                  v.description(
                    'Phone number type of the callee.<br>`1`- Internal<br>`2`- External',
                  ),
                ),
                caller_name: v.pipe(v.string(), v.description('Name of the caller.')),
                caller_number: v.pipe(v.string(), v.description('Phone number of the caller.')),
                caller_number_type: v.pipe(
                  v.string(),
                  v.description(
                    'Phone number type of the caller.<br>`1`- Internal<br>`2`- External',
                  ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneCallingPlans: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneCommonAreaPhones: t.procedure
    .input(
      v.object({
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(100)), 30),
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
                id: v.pipe(
                  v.string(),
                  v.description('Unique Identifier of the common area phone.'),
                ),
                mac_address: v.pipe(v.string(), v.description(' Mac address or serial number.')),
                phone_numbers: v.array(
                  v.partial(
                    v.object({
                      id: v.pipe(
                        v.string(),
                        v.description('Unique Identifier of the Phone number.'),
                      ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneCommonAreaPhones: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneCommonAreaPhonesCommonAreaPhoneId: t.procedure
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
            v.description(
              'Status of the common area phone. It can be either `online` or `offline`.',
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneCommonAreaPhonesCommonAreaPhoneId: t.procedure
    .input(v.object({ commonAreaPhoneId: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPhoneCommonAreaPhonesCommonAreaPhoneId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPhoneCompanyNumber: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneDevices: t.procedure
    .input(
      v.object({
        type: v.picklist(['assigned', 'unassigned']),
        next_page_token: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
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
                id: v.pipe(
                  v.string(),
                  v.description('Device ID - Unique Identifier of the Device.'),
                ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneDevices: t.procedure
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
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description('Model name of the device.'),
          ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneDevicesDeviceId: t.procedure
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
                                    display_name: v.pipe(
                                      v.string(),
                                      v.description('Display name.'),
                                    ),
                                    extension_number: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Extension number.'),
                                    ),
                                    phone_number: v.pipe(
                                      v.string(),
                                      v.description('Phone number.'),
                                    ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneDevicesDeviceId: t.procedure
    .input(v.object({ deviceId: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPhoneDevicesDeviceId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneMetricsCallLogs: t.procedure
    .input(
      v.object({
        from: v.optional(v.string()),
        to: v.optional(v.string()),
        site_id: v.optional(v.string()),
        quality_type: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(100)), 30),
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
                  call_id: v.pipe(
                    v.string(),
                    v.description('Unique identifier of the phone call.'),
                  ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneMetricsCallLogsCallIdQos: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneMetricsCallLogsCallId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneNumbers: t.procedure
    .input(
      v.object({
        next_page_token: v.optional(v.string()),
        type: v.optional(v.picklist(['assigned', 'unassigned', 'all'])),
        extension_type: v.optional(
          v.picklist(['user', 'callQueue', 'autoReceptionist', 'commonAreaPhone']),
        ),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(100)), 30),
        number_type: v.optional(v.picklist(['toll', 'tollfree'])),
        pending_numbers: v.optional(v.boolean()),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneNumbersNumberId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPhoneNumbersNumberId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneRecordings: t.procedure
    .input(
      v.object({
        page_size: v.optional(v.pipe(v.number(), v.integer())),
        next_page_token: v.optional(v.string()),
        from: v.optional(v.string()),
        to: v.optional(v.string()),
        owner_type: v.optional(v.string(), 'all'),
        recording_type: v.optional(v.string()),
        site_id: v.optional(v.string(), 'All sites'),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneReportsOperationlogs: t.procedure
    .input(
      v.object({
        from: v.optional(v.string()),
        to: v.optional(v.string()),
        category_type: v.optional(v.string(), 'all'),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneSettingTemplates: t.procedure
    .input(
      v.object({
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneSettingTemplates: t.procedure
    .input(
      v.object({
        description: v.optional(
          v.pipe(v.string(), v.description('A description of the template.')),
        ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneSettingTemplatesTemplateId: t.procedure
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
                    v.description(
                      'Allow current extension to access, receive, or share voicemail.',
                    ),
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
                            enable: v.pipe(
                              v.boolean(),
                              v.description('Enable connect to operator.'),
                            ),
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
                        v.description(
                          'Values:<br>\n1-24 Hours, 7 Days a Week;<br>\n2-Custom Hours',
                        ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPhoneSettingTemplatesTemplateId: t.procedure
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
                    v.description(
                      'Allow current extension to access, receive, or share voicemail.',
                    ),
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
                            enable: v.pipe(
                              v.boolean(),
                              v.description('Enable connect to operator.'),
                            ),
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
                        v.description(
                          'Values:<br>\n1-24 Hours, 7 Days a Week;<br>\n2-Custom Hours',
                        ),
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
                            enable: v.pipe(
                              v.boolean(),
                              v.description('Enable connect to operator.'),
                            ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneSharedLineGroups: t.procedure
    .input(
      v.object({
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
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
                id: v.pipe(
                  v.string(),
                  v.description('Unique Identifier of the Shared Line Group.'),
                ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneSharedLineGroups: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneSharedLineGroupsSharedLineGroupId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneSharedLineGroupsSharedLineGroupId: t.procedure
    .input(v.object({ sharedLineGroupId: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPhoneSharedLineGroupsSharedLineGroupId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneSharedLineGroupsSharedLineGroupIdMembers: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneSharedLineGroupsSharedLineGroupIdMembers: t.procedure
    .input(v.object({ sharedLineGroupId: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneSharedLineGroupsSharedLineGroupIdMembersMemberId: t.procedure
    .input(v.object({ sharedLineGroupId: v.string(), memberId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneSharedLineGroupsSharedLineGroupIdPhoneNumbers: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneSharedLineGroupsSharedLineGroupIdPhoneNumbersPhoneNumberId: t.procedure
    .input(v.object({ sharedLineGroupId: v.string(), phoneNumberId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneSipTrunkTrunks: t.procedure
    .input(
      v.object({
        next_page_token: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneSites: t.procedure
    .input(
      v.object({
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneSites: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneSitesSiteId: t.procedure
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
                id: v.pipe(
                  v.string(),
                  v.description('Unique Identifier of the Auto Receptionist.'),
                ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneSitesSiteId: t.procedure
    .input(v.object({ siteId: v.string(), transfer_site_id: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPhoneSitesSiteId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneUsers: t.procedure
    .input(
      v.object({
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(100)), 30),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneUsersUserId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPhoneUsersUserId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneUsersUserIdCallLogs: t.procedure
    .input(
      v.object({
        userId: v.string(),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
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
        time_type: v.optional(v.picklist(['startTime', 'endTime']), 'startTime'),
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
              v.description(
                'The number of records returned within a single API call for each page.',
              ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneUsersUserIdCallLogsCallLogId: t.procedure
    .input(v.object({ userId: v.string(), callLogId: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneUsersUserIdCallingPlans: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneUsersUserIdCallingPlansType: t.procedure
    .input(v.object({ userId: v.string(), type: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneUsersUserIdPhoneNumbers: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneUsersUserIdPhoneNumbersPhoneNumberId: t.procedure
    .input(v.object({ userId: v.string(), phoneNumberId: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneUsersUserIdRecordings: t.procedure
    .input(
      v.object({
        userId: v.string(),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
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
              v.description(
                'The number of records returned within a single API call for each page.',
              ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneUsersUserIdSettings: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneUsersUserIdSettingsSettingType: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneUsersUserIdSettingsSettingType: t.procedure
    .input(v.object({ userId: v.string(), settingType: v.string(), shared_id: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPhoneUsersUserIdSettingsSettingType: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneUsersUserIdVoiceMails: t.procedure
    .input(
      v.object({
        userId: v.string(),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
        status: v.optional(v.picklist(['all', 'read', 'unread']), 'all'),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneVoiceMailsVoicemailId: t.procedure
    .input(v.object({ voicemailId: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
