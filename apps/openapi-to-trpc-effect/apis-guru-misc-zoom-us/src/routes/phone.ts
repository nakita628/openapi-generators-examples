import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const phoneRouter = t.router({
  postPhoneAutoReceptionists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description: 'Provide a name to help identify the auto receptionist.',
          }),
          site_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique identifier of the site where the auto receptionist is to be assigned. This field is required only if you have [multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) enabled.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          extension_number: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: ' Extension number assigned to the auto receptionist.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Auto receptionist ID. Unique Identifier of the auto receptionist.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: ' Name of the auto receptionist.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPhoneAutoReceptionistsAutoReceptionistId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          autoReceptionistId: Schema.String,
          extension_number: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Extension number to be assigned to the auto receptionist. If site code is enabled, provide the short extension number instead.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 32, {
                expected: 'a string of at most 32 characters',
              }),
            ).annotate({ description: 'Display name of the auto receptionist.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneAutoReceptionistsAutoReceptionistIdPhoneNumbers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          autoReceptionistId: Schema.String,
          phone_numbers: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Unique Identifier of the Phone number.' }),
                ),
                number: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Phone number in e164 format.' }),
                ),
              }),
            ).annotate({
              description:
                'Provide either the unique identifier of the Phone Number  in the `id` field or provide the phone number in the `number` field.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneAutoReceptionistsAutoReceptionistIdPhoneNumbers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ autoReceptionistId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneAutoReceptionistsAutoReceptionistIdPhoneNumbersPhoneNumberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ autoReceptionistId: Schema.String, phoneNumberId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneBlockedList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_page_token: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(100)).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          blocked_list: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                block_type: Schema.optionalKey(
                  Schema.Literals(['inbound', 'outbound']).annotate({
                    description:
                      'Block type.<br>\n`inbound`: The blocked number or numbers with the specifie prefix are prevented from calling in to phone users.<br><br>\n`outbound`: The phone users  are prevented from calling the blocked number or numbers with the specified prefix.',
                  }),
                ),
                comment: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 255, {
                      expected: 'a string of at most 255 characters',
                    }),
                  ).annotate({
                    description:
                      'Provide a comment to help you identify the blocked number or prefix.',
                  }),
                ),
                id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Unique identifier of the blocked list.' }),
                ),
                match_type: Schema.optionalKey(
                  Schema.Literals(['phoneNumber', 'prefix']).annotate({
                    description:
                      'Indicates the match type for the blocked list. The values can be one of the following:<br>\n`phoneNumber`: Indicates that only a specific phone number that is shown in the `phone_number` field is blocked.<br><br>\n`prefix`: Indicates that all numbers starting with prefix that is shown in the `phone_number` field are blocked.',
                  }),
                ),
                phone_number: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 50, {
                      expected: 'a string of at most 50 characters',
                    }),
                  ).annotate({
                    description:
                      'The phone number to be blocked if you passed "phoneNumber" as the value for the `match_type` field. If you passed "prefix" as the value for the `match_type` field, provide the prefix of the phone number here including the country code. For example, entering 1905 blocks numbers with country code 1 and area code 905. ',
                  }),
                ),
                status: Schema.optionalKey(
                  Schema.Literals(['active', 'inactive']).annotate({
                    description:
                      'Indicates whether the blocking is active or inactive. <br>\n`active`: The blocked list is active.<br>\n`inactive`: The blocked list is inactive.',
                  }),
                ),
              }),
            ),
          ),
          next_page_token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
            }),
          ),
          page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
            .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
            .annotate({
              description: 'The total number of records returned from a single API call.',
            }),
          total_records: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The total number of records found for this query.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneBlockedList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          block_type: Schema.optionalKey(
            Schema.Literals(['inbound', 'outbound']).annotate({
              description:
                'State whether you want the block type to be inbound or outbound.<br>\n`inbound`: Pass this value to prevent the blocked number or prefix from calling in to phone users.<br>\n`outbound`: Pass this value to prevent phone users from calling the blocked number or prefix.',
            }),
          ),
          comment: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'Provide a comment to help you identify the blocked number or prefix.',
            }),
          ),
          match_type: Schema.optionalKey(
            Schema.Literals(['phoneNumber', 'prefix']).annotate({
              description:
                'Specify the match type for the blocked list. The values can be one of the following:<br><br>\n`phoneNumber`: Choose this option (Phone Number Match) if you want to block a specific phone number. Then, in the `phone_number` field, provide the phone number along with the country code.<br><br>\n`prefix`: Choose this option (Prefix Match) if you want to block all numbers with a specific country code and area code. Next, in the `phone_number` field, enter a country code as part of the prefix. For example, entering 1907 blocks numbers with country code 1 and area code 907.',
            }),
          ),
          phone_number: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'The phone number to be blocked if you passed "phoneNumber" as the value for the `match_type` field. If you passed "prefix" as the value for the `match_type` field, provide the prefix of the phone number here including the country code. For example, entering 1905 blocks numbers with country code 1 and area code 905. ',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['active', 'inactive']).annotate({
              description:
                'Enable or disable the blocking. One of the following values are allowed:<br>\n`active`: Keep the blocking active.<br>\n`inactive`: Disable the blocking.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Unique identifier of the blocked list.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneBlockedListBlockedListId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ blockedListId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          block_type: Schema.optionalKey(
            Schema.Literals(['inbound', 'outbound']).annotate({
              description:
                'Block type.<br>\n`inbound`: The blocked number or numbers with the specifie prefix are prevented from calling in to phone users.<br><br>\n`outbound`: The phone users  are prevented from calling the blocked number or numbers with the specified prefix.',
            }),
          ),
          comment: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'Provide a comment to help you identify the blocked number or prefix.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Unique identifier of the blocked list.' }),
          ),
          match_type: Schema.optionalKey(
            Schema.Literals(['phoneNumber', 'prefix']).annotate({
              description:
                'Indicates the match type for the blocked list. The values can be one of the following:<br>\n`phoneNumber`: Indicates that only a specific phone number that is shown in the `phone_number` field is blocked.<br><br>\n`prefix`: Indicates that all numbers starting with prefix that is shown in the `phone_number` field are blocked.',
            }),
          ),
          phone_number: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'The phone number or the prefix number that is blocked based on the `match_type`.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['active', 'inactive']).annotate({
              description:
                'Indicates whether the blocking is active or inactive. <br>\n`active`: The blocked list is active.<br>\n`inactive`: The blocked list is inactive.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneBlockedListBlockedListId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ blockedListId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPhoneBlockedListBlockedListId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          blockedListId: Schema.String,
          block_type: Schema.optionalKey(
            Schema.Literals(['inbound', 'outbound']).annotate({
              description:
                'State whether you want the block type to be inbound or outbound.<br>\n`inbound`: Pass this value to prevent the blocked number or prefix from calling in to phone users.<br>\n`outbound`: Pass this value to prevent phone users from calling the blocked number or prefix.',
            }),
          ),
          comment: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'Provide a comment to help you identify the blocked number or prefix.',
            }),
          ),
          match_type: Schema.optionalKey(
            Schema.Literals(['phoneNumber', 'prefix']).annotate({
              description:
                'Specify the match type for the blocked list. The values can be one of the following:<br><br>\n`phoneNumber`: Choose this option (Phone Number Match) if you want to block a specific phone number. Then, in the `phone_number` field, provide the phone number along with the country code.<br><br>\n`prefix`: Choose this option (Prefix Match) if you want to block all numbers with a specific country code and area code. Next, in the `phone_number` field, enter a country code as part of the prefix. For example, entering 1907 blocks numbers with country code 1 and area code 907.',
            }),
          ),
          phone_number: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'The phone number to be blocked if you passed "phoneNumber" as the value for the `match_type` field. If you passed "prefix" as the value for the `match_type` field, provide the prefix of the phone number here including the country code. For example, entering 1905 blocks numbers with country code 1 and area code 905. ',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['active', 'inactive']).annotate({
              description:
                'Enable or disable the blocking. One of the following values are allowed:<br>\n`active`: Keep the blocking active.<br>\n`inactive`: Disable the blocking.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneByocNumbers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          carrier: Schema.String.annotate({ description: 'Name of the carrier.' }),
          phone_numbers: Schema.Array(Schema.String).annotate({
            description: 'Phone number(s) to be added to Zoom. The value should be in e164 format.',
          }),
          site_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique identifier of the site. This field is only required if you have enabled multiple sites in the account. See [Managing multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) or [Adding a site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites#h_05c88e35-1593-491f-b1a8-b7139a75dc15) for details.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          phone_numbers: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Unique identifier of the phone number.' }),
                ),
                number: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Phone number in e164 format.' }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300)).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
          from: Schema.optionalKey(Schema.String),
          to: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          next_page_token: Schema.optionalKey(Schema.String),
          path: Schema.optionalKey(Schema.String),
          time_type: Schema.Literals(['startTime', 'endTime']).pipe(
            Schema.withDecodingDefault(Effect.succeed('startTime')),
          ),
          site_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          call_logs: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                answer_start_time: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description:
                      "GMT date and time at which the inbound call was answered. The value of this field is in `yyyy-MM-dd'T'HH:mm:ss'Z'` format.\n\t\t",
                  }),
                ),
                call_id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Unique identifier of the phone call.' }),
                ),
                call_type: Schema.optionalKey(
                  Schema.Literals([
                    'voip',
                    'pstn',
                    'tollfree',
                    'international',
                    'contactCenter',
                  ]).annotate({
                    description:
                      'The type of call:\n*`voip` (Voice over IP)\n*`pstn` (Public Switched Telephone Network)\n*`tollfree`\n*`international`\n*`contactCenter`',
                  }),
                ),
                callee_name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Contact name of callee' }),
                ),
                callee_number: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Number of callee' }),
                ),
                callee_number_type: Schema.optionalKey(
                  Schema.String.annotate({
                    description: "Type of callee's number. 1 - internal | 2 - external",
                  }),
                ),
                caller_name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Contact name of caller' }),
                ),
                caller_number: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Number of caller' }),
                ),
                caller_number_type: Schema.optionalKey(
                  Schema.String.annotate({
                    description: "Type of caller's number. 1 - internal | 2 - external",
                  }),
                ),
                charge: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Billing charge for the call.' }),
                ),
                client_code: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Client code.' }),
                ),
                date_time: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Start time of the call' }),
                ),
                direction: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Direction of the call. "inbound" | "outbound"',
                  }),
                ),
                duration: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Duration of the call in seconds.',
                  }),
                ),
                id: Schema.optionalKey(Schema.String.annotate({ description: 'Call Log ID' })),
                owner: Schema.optionalKey(
                  Schema.Struct({
                    extension_number: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: "The owner's extension number.",
                      }),
                    ),
                    id: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The owner ID.' }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The owner name.' }),
                    ),
                    type: Schema.optionalKey(
                      Schema.Literals([
                        'user',
                        'callQueue',
                        'autoReceptionist',
                        'commonAreaPhone',
                        'sharedLineGroup',
                      ]).annotate({
                        description:
                          'The owner type:\n*`user`\n*`callQueue`\n*`autoReceptionist`\n*`commonAreaPhone`\n*`sharedLineGroup`',
                      }),
                    ),
                  }),
                ),
                path: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Path of the call. ' }),
                ),
                rate: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Billing rate for the call.' }),
                ),
                recording_id: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Unique identifier of the call recording.',
                  }),
                ),
                recording_type: Schema.optionalKey(
                  Schema.Literals([1, 2]).annotate({
                    description: 'Type of call recording:<br>\n`1` OnDemand<br>\n`2` Automatic',
                  }),
                ),
                result: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Result of the call. "call_connected" | "recorded" | "no_answer"',
                  }),
                ),
                site: Schema.optionalKey(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Target [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) in which the phone number was assigned. Sites allow you to organize the phone users in your organization. For example, you sites could be created based on different office locations.',
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Name of the site where the phone number is assigned.',
                      }),
                    ),
                  }),
                ),
                user_id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'User ID of the call log owner.' }),
                ),
                waiting_time: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Duration that a  **call queue member** takes to answer a call from the time it started ringing. The value of the duration is in seconds.\n\t\t\t',
                  }),
                ),
              }),
            ).annotate({ description: 'Call Log' }),
          ),
          from: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Date from which you would like to view the logs.',
            }),
          ),
          next_page_token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
            }),
          ),
          page_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Total number of pages' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of records returned within a single API call for each page.',
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Date up to which you would like to view the phone log.',
            }),
          ),
          total_records: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The total number of records returned.',
            }),
          ),
        }).annotate({ description: 'Account Call Logs' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneCallQueues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_page_token: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(100)).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          call_queues: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                extension_number: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Extension number assigned to the queue.',
                  }),
                ),
                id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Unique Identifier of the Call Queue.' }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Name of the Call Queue.' }),
                ),
                phone_numbers: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Unique Identifier of the Phone number assigned.',
                        }),
                      ),
                      number: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Phone number.' }),
                      ),
                      source: Schema.optionalKey(
                        Schema.Literals(['internal', 'external']).annotate({
                          description: 'Source',
                        }),
                      ),
                    }),
                  ).annotate({ description: 'Phone number(s) assigned to the call queue.' }),
                ),
                site: Schema.optionalKey(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) where the Call Queue is assigned. ',
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Name of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites).',
                      }),
                    ),
                  }),
                ),
                status: Schema.optionalKey(
                  Schema.Literals(['active', 'inactive']).annotate({
                    description:
                      'Status of the Call Queue.<br>`active`: Call queue is enabled and active.<br>`inactive`: Call queue is inactive. Inactive call queues cannot be called but will retain its settings and appear in the [Call Queues](https://zoom.us/pbx/page/telephone/groups#/groups) page.',
                  }),
                ),
              }),
            ),
          ),
          next_page_token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
            }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(100)).annotate({
              description: 'The number of records returned from a single API call.',
            }),
          ),
          total_records: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The total number of records found for this query.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneCallQueues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 32, {
                expected: 'a string of at most 32 characters',
              }),
            ).annotate({ description: 'Description for the Call Queue.' }),
          ),
          extension_number: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Phone extension number for the site.<br>\n\nIf a site code has been [assigned](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b) to the site, provide the short extension number instead of the original extension number..',
            }),
          ),
          members: Schema.optionalKey(
            Schema.Struct({
              common_area_phone_ids: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    '**Optional**<br>\nUnique identifier of the [Common Area Phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones). This can be retrieved from the List Common Area Phones API.',
                }),
              ),
              users: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    email: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                      ).annotate({
                        description:
                          'Email address of the user. This can be retrieved from the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
                      }),
                    ),
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'User Id of the user. This can be retrieved from the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
                      }),
                    ),
                  }),
                ).annotate({
                  description:
                    'Users object. Provide either the id (userId) field or the email address of the user.',
                }),
              ),
            }).annotate({
              description:
                'A list of one or more phone users to be included in the call queue. Provide either users or common area phone(s). Provide at least one user in the users object.',
            }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ).annotate({ description: 'Name of the Call Queue.' }),
          site_id: Schema.String.annotate({
            description:
              'Unique identifier of the site. Required only if [multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) have been enabled. This can be retrieved from the [List Phone Sites](https://marketplace.zoom.us/docs/api-reference/zoom-api/phone-site/listphonesites) API.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          extension_number: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Extension number assigned for the Call Queue.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Unique Identifier of the Call Queue.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the Call Queue.' }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Status of the Call Queue.<br>\n`active`: Call queue is enabled and active.<br>\n`inactive`: Call queue is inactive. Inactive call queues cannot be called but will retain its settings and appear in the [Call Queues](https://zoom.us/pbx/page/telephone/groups#/groups) page.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneCallQueuesCallQueueId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ callQueueId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          extension_number: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Extension number assigned to the Call Queue.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Unique Identifier of the Call Queue.' }),
          ),
          members: Schema.optionalKey(
            Schema.Struct({
              common_area_phones: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Unique Identifier of the [Common Area Phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones).',
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Name of the [Common Area Phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones).',
                      }),
                    ),
                  }),
                ),
              ),
              users: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'User ID: Unique Identifier of the user.',
                      }),
                    ),
                    level: Schema.optionalKey(
                      Schema.Literals(['manager', 'user']).annotate({
                        description:
                          'Level of the user. The value can be one of the following:<br>\n`manager`: A call queue manager has the privilege to change call queue settings, policy settings and manage recordings and voicemail inbox. There can only be one manager for each call queue.<br><br>\n`user`: Regular user without the privileges of a manager.',
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Name of the user.' }),
                    ),
                    receive_call: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Determines whether the user can receive calls or not.',
                      }),
                    ),
                  }),
                ),
              ),
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the Call Queue.' }),
          ),
          phone_numbers: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Unique Identifier of the number.' }),
                ),
                number: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Phone number.' }),
                ),
                source: Schema.optionalKey(
                  Schema.Literals(['internal', 'external']).annotate({ description: 'Source' }),
                ),
              }),
            ),
          ),
          site: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) where the Call Queue is assigned.',
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Name of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites).',
                }),
              ),
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['active', 'inactive']).annotate({
              description: 'Status of the Call Queue.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneCallQueuesCallQueueId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ callQueueId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPhoneCallQueuesCallQueueId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          callQueueId: Schema.String,
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 32, {
                expected: 'a string of at most 32 characters',
              }),
            ).annotate({ description: 'Description for the Call Queue.' }),
          ),
          extension_number: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Phone extension number for the site.<br>\n\nIf a site code has been [assigned](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b) to the site, provide the short extension number instead of the original extension number.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 32, {
                expected: 'a string of at most 32 characters',
              }),
            ).annotate({ description: 'Name of the Call Queue.' }),
          ),
          site_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) where the Call Queue is assigned.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['active', 'inactive']).annotate({
              description:
                'Status of the Call Queue. Allowed values:<br>\n`active`<br>\n`inactive`',
            }),
          ),
          timezone: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '[Timezone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) of the Call Queue.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPhoneCallQueuesCallQueueIdManager: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          callQueueId: Schema.String,
          member_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique Identifier (userId) or email address of the user who will be the new call queue manager.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneCallQueuesCallQueueIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          callQueueId: Schema.String,
          members: Schema.optionalKey(
            Schema.Struct({
              common_area_phone_ids: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'Array of one or more Common Area Phone Ids of the Common Area Phone(s) that you would like to add to the Call Queue.',
                }),
              ),
              users: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    email: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                      ).annotate({ description: 'Email address of the user.' }),
                    ),
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'User ID: Unique Identifier of the user.',
                      }),
                    ),
                  }),
                ),
              ),
            }).annotate({ description: 'A maximum of 10 members can be added at a time.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneCallQueuesCallQueueIdMembers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ callQueueId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneCallQueuesCallQueueIdMembersMemberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ callQueueId: Schema.String, memberId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneCallQueuesCallQueueIdPhoneNumbers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          callQueueId: Schema.String,
          phone_numbers: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Unique Identifier of the phone number.' }),
                ),
                number: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Phone number.' }),
                ),
              }),
            ).annotate({
              description:
                'Provide either the `id` or the `number` field. Only a max of 5 numbers can be assigned to a call queue at a time.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneCallQueuesCallQueueIdPhoneNumbers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ callQueueId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneCallQueuesCallQueueIdPhoneNumbersPhoneNumberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ callQueueId: Schema.String, phoneNumberId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneCallQueuesCallQueueIdRecordings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          callQueueId: Schema.String,
          page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300)).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
          next_page_token: Schema.optionalKey(Schema.String),
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(Schema.String.annotate({ description: 'Start date.' })),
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
          recordings: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                callee_name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Contact name of the callee.' }),
                ),
                callee_number: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Name of the callee.' }),
                ),
                callee_number_type: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Phone number type of the callee.<br>`1`- Internal<br>`2`- External',
                  }),
                ),
                caller_name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Name of the caller.' }),
                ),
                caller_number: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Phone number of the caller.' }),
                ),
                caller_number_type: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Phone number type of the caller.<br>`1`- Internal<br>`2`- External',
                  }),
                ),
                date_time: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ).annotate({ description: 'Date of the recording.' }),
                ),
                direction: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Direction of call. The value of this field can be either `outbound` or `inbound`.',
                  }),
                ),
                download_url: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'URL using which the recording can be downloaded.',
                  }),
                ),
                duration: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Duration of the call.',
                  }),
                ),
                id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Unique Identifier of the recording.' }),
                ),
              }),
            ),
          ),
          to: Schema.optionalKey(Schema.String.annotate({ description: 'End date.' })),
          total_records: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The total number of records returned for this API call.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneCallingPlans: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          calling_plans: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                assigned: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Total number of plan used.',
                  }),
                ),
                available: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Remaining number of calling plans that can be assigned.',
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Name of the plan.' }),
                ),
                subscribed: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Total number of plan subscriptions bought.',
                  }),
                ),
                type: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'Plan type. Refer to the Plan Number section [here](https://marketplace.zoom.us/docs/api-reference/other-references/plans#zoom-phone-calling-plans).',
                  }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(100)).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
          next_page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          common_area_phones: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                calling_plans: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      name: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Plan name.' }),
                      ),
                      type: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            '[Plan Number](https://marketplace.zoom.us/docs/api-reference/other-references/plans#zoom-phone-calling-plans).',
                        }),
                      ),
                    }),
                  ),
                ),
                device_type: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Type of device (manufacturer name + model name). Refer to the table here for a list of [supported devices](https://marketplace.zoom.us/docs/api-reference/other-references/zoomphone-supporteddevice).',
                  }),
                ),
                display_name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Display name of the common area phone.' }),
                ),
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Unique Identifier of the common area phone.',
                  }),
                ),
                mac_address: Schema.optionalKey(
                  Schema.String.annotate({ description: ' Mac address or serial number.' }),
                ),
                phone_numbers: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Unique Identifier of the Phone number.',
                        }),
                      ),
                      number: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Phone number.' }),
                      ),
                      source: Schema.optionalKey(
                        Schema.Literals(['internal', 'external']).annotate({
                          description:
                            'Phone number source. The value can be either `internal` or `external`.',
                        }),
                      ),
                    }),
                  ),
                ),
                site: Schema.optionalKey(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) to which the common area desk phone is assigned.',
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Name of the site.' }),
                    ),
                  }),
                ),
                status: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Status of the common area phone. It can be either `online` or `offline`.',
                  }),
                ),
              }),
            ),
          ),
          next_page_token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
            }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Total number of records returned from a single API call.',
            }),
          ),
          total_records: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
            .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
            .annotate({ description: 'Total number of records found for this query.' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneCommonAreaPhones: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Description for the common area phone.' }),
          ),
          display_name: Schema.String.annotate({
            description: 'Display name of the Common area phone.',
          }),
          extension_number: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Extension number assigned to the common area phone. If site code is enabled, provide the short extension number instead.',
          }),
          mac_address: Schema.String.annotate({
            description:
              'Mac Address (serial number) of the common area desk phone. These examples show the formats supported: `64-16-7f-37-90-92` or `64167f379092`',
          }),
          model: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'Device Model name. Refer to the "Model Name" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/zoomphone-supporteddevice) table.',
            }),
          ),
          site_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672). This can be retrieved from the [List Phone Sites](https://marketplace.zoom.us/docs/api-reference/zoom-api/phone-site/listphonesites) API.',
            }),
          ),
          time_zone: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '[Timezone ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists) for the common area phone.',
            }),
          ),
          type: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({
            description:
              'Phone device manufacturer name. Refer to the "Manufacturer Name" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/zoomphone-supporteddevice) table.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          display_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Display name of the common area phone.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Unique Identifier of the common area phone.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneCommonAreaPhonesCommonAreaPhoneId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ commonAreaPhoneId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          device_type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Type of device (manufacturer name + model name).',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Unique Identifier of the common area phone.' }),
          ),
          mac_address: Schema.optionalKey(
            Schema.String.annotate({ description: ' Mac address or serial number.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Display name of the common area phone.' }),
          ),
          provision: Schema.optionalKey(
            Schema.Struct({
              sip_accounts: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    authorization_id: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Authorization ID of the SIP account provided in the provisioning process.',
                      }),
                    ),
                    outbound_proxy: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Outbound proxy provided in the provisioning process.',
                      }),
                    ),
                    password: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Password entered during the  provisioning process. ',
                      }),
                    ),
                    sip_domain: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'SIP Domain provided in the provisioning process.<br> \n ',
                      }),
                    ),
                    user_name: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'User name of the SIP account provided in the provisioning process.',
                      }),
                    ),
                  }),
                ).annotate({
                  description:
                    'SIP Account details registered during the device provisioning process. This object will only be returned if manual provisioning was used for the device.  ',
                }),
              ),
              type: Schema.optionalKey(
                Schema.Literals(['assisted', 'ztp', 'manual']).annotate({
                  description:
                    '[Provisioning type](https://support.zoom.us/hc/en-us/articles/360033223411). The value can be one of the following:\n\n* `ztp` : Zero touch provisioning.\n* `assisted`: Assisted provisioning.\n* `manual`: Manual provisioning. \n\n',
                }),
              ),
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Provisioning URL. This field will only be returned for devices that were provisioned via `assisted` provisioning type.',
                }),
              ),
            }).annotate({ description: 'Provisioning information of the common area phone.' }),
          ),
          site: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) to which the common area desk phone is assigned.',
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'Name of the site.' }),
              ),
            }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Status of the common area phone. It can be either `online` or `offline`.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneCommonAreaPhonesCommonAreaPhoneId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ commonAreaPhoneId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPhoneCommonAreaPhonesCommonAreaPhoneId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commonAreaPhoneId: Schema.String,
          display_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Display name of the common area phone.' }),
          ),
          extension_number: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Extension number of the phone. If site code is enabled, provide short extension number instead.',
            }),
          ),
          mac_address: Schema.optionalKey(
            Schema.String.annotate({
              description:
                ' Mac address or serial number of the device. Examples of supported format: "64-16-7f-37-90-92" or "64167f379092".',
            }),
          ),
          site_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) to which the common area desk phone is assigned.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPhoneCompanyNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          phone_number: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Provide either the unique identifier of the phone number (id) or the phone number itself in e164 format (e.g: +199955500123).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneDevices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['assigned', 'unassigned']),
          next_page_token: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300)).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          devices: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                assignee: Schema.optionalKey(
                  Schema.Struct({
                    extension_number: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Extension number of the Zoom Phone used by the user.',
                      }),
                    ),
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'User ID of the user to whom the device has been assigned.',
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Name of the user.' }),
                    ),
                  }),
                ),
                device_type: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Includes manufacturer name and the model name.',
                  }),
                ),
                display_name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Display name of the device.' }),
                ),
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Device ID - Unique Identifier of the Device.',
                  }),
                ),
                mac_address: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'MAC address or serial number of the device.',
                  }),
                ),
                site: Schema.optionalKey(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The [site](https://support.zoom.us/hc/en-us/articles/360020809672) of the phone user.',
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Name of the [site](https://support.zoom.us/hc/en-us/articles/360020809672).',
                      }),
                    ),
                  }),
                ),
                status: Schema.optionalKey(
                  Schema.Literals(['online', 'offline']).annotate({
                    description: 'Status of the device. The value is either `online` or `offline`.',
                  }),
                ),
              }),
            ),
          ),
          next_page_token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
            }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of records returned with a single API call.',
            }),
          ),
          total_records: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The total number of records found for the query across all pages.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneDevices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assigned_to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'User ID or email address of the user to whom this device is to be assigned. The User ID and the email of the user can be retrieved using the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
            }),
          ),
          display_name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'Display name of the desk phone.' }),
          mac_address: Schema.String.check(
            Schema.isPattern(/^([0-9A-Fa-f]{2}[:-]?){5}([0-9A-Fa-f]{2})$/),
          ).annotate({
            description:
              "The MAC address of the desk phone.<br> \nNote: If you're using a wireless phone, enter the wired MAC address, not the wireless MAC address.",
          }),
          model: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'Model name of the device.' }),
          ),
          type: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'Manufacturer (brand) name of the device.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneDevicesDeviceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assignee: Schema.optionalKey(
            Schema.Struct({
              extension_number: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Extension number of the Zoom Phone used by the user.',
                }),
              ),
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'User ID of the user to whom the device has been assigned.',
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'Name of the user.' }),
              ),
            }).annotate({ description: 'User to whom the device has been assigned.' }),
          ),
          device_type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Includes manufacturer name and the model name.',
            }),
          ),
          display_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Display name of the device.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Device ID - Unique Identifier of the Device.' }),
          ),
          mac_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'MAC address or serial number of the device.' }),
          ),
          provision: Schema.optionalKey(
            Schema.Struct({
              sip_accounts: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    authorization_id: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Authorization ID of the SIP account provided in the provisioning process.',
                      }),
                    ),
                    outbound_proxy: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Outbound proxy provided in the provisioning process.',
                      }),
                    ),
                    password: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Password entered during the  provisioning process. ',
                      }),
                    ),
                    shared_line: Schema.optionalKey(
                      Schema.Struct({
                        alias: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Alias.' }),
                        ),
                        line_subscription: Schema.optionalKey(
                          Schema.Struct({
                            display_name: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Display name.' }),
                            ),
                            extension_number: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Extension number.',
                              }),
                            ),
                            phone_number: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Phone number.' }),
                            ),
                          }).annotate({ description: 'Line subscription.' }),
                        ),
                        outbound_caller_id: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Outbound caller ID.' }),
                        ),
                      }).annotate({
                        description:
                          'Return additional provisioning information with generic device SIP credentials.',
                      }),
                    ),
                    sip_domain: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'SIP Domain provided in the provisioning process.<br> \n ',
                      }),
                    ),
                    user_name: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'User name of the SIP account provided in the provisioning process.',
                      }),
                    ),
                  }),
                ).annotate({
                  description:
                    'SIP Account details registered during the device provisioning process. This object will only be returned if manual provisioning was used for the device.  ',
                }),
              ),
              type: Schema.optionalKey(
                Schema.Literals(['assisted', 'ztp', 'manual']).annotate({
                  description:
                    '[Provisioning type](https://support.zoom.us/hc/en-us/articles/360033223411). The value can be one of the following:\n\n* `ztp` : Zero touch provisioning.\n* `assisted`: Assisted provisioning.\n* `manual`: Manual provisioning. \n\n',
                }),
              ),
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Provisioning URL. This field will only be returned for devices that were provisioned via `assisted` provisioning type.',
                }),
              ),
            }).annotate({ description: 'Provisioning information of a device.' }),
          ),
          site: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The [site](https://support.zoom.us/hc/en-us/articles/360020809672) of the phone user.',
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Name of the [site](https://support.zoom.us/hc/en-us/articles/360020809672).',
                }),
              ),
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['online', 'offline']).annotate({
              description: 'Status of the device. The value is either `online` or `offline`.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneDevicesDeviceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPhoneDevicesDeviceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deviceId: Schema.String,
          assigned_to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'User ID or email address of the user to whom this device is to be assigned. The User ID and the email of the user can be retrieved using the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
            }),
          ),
          display_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'Display name of the desk phone.' }),
          ),
          mac_address: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^([0-9A-Fa-f]{2}[:-]?){5}([0-9A-Fa-f]{2})$/),
            ).annotate({
              description:
                "The MAC address of the desk phone.<br> \nNote: If you're using a wireless phone, enter the wired MAC address, not the wireless MAC address.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneMetricsCallLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(Schema.String),
          to: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          quality_type: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(100)).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
          next_page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          call_logs: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                call_id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Unique identifier of the phone call.' }),
                ),
                callee: Schema.optionalKey(
                  Schema.Struct({
                    codec: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Audio codec.' }),
                    ),
                    device_type: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Device type.' }),
                    ),
                    extension_number: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Full extension number of the callee.',
                      }),
                    ),
                    headset: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Headset used for the call by the callee.',
                      }),
                    ),
                    isp: Schema.optionalKey(Schema.String.annotate({ description: 'ISP.' })),
                    microphone: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Microphone used for the call by the callee.',
                      }),
                    ),
                    phone_number: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Phone number of the callee in E164 format.',
                      }),
                    ),
                    site_id: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites).',
                      }),
                    ),
                  }).annotate({ description: 'Callee object contains information of the calee.' }),
                ),
                caller: Schema.optionalKey(
                  Schema.Struct({
                    codec: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Audio codec.' }),
                    ),
                    device_type: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Device type.' }),
                    ),
                    extension_number: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Full extension number of the caller.',
                      }),
                    ),
                    headset: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Headset used for the call by the caller.',
                      }),
                    ),
                    isp: Schema.optionalKey(Schema.String.annotate({ description: 'ISP.' })),
                    microphone: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Microphone used for the call by the caller.',
                      }),
                    ),
                    phone_number: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Phone number of the caller in E164 format.',
                      }),
                    ),
                    site_id: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites).',
                      }),
                    ),
                  }).annotate({ description: 'Caller object contains information of the caller.' }),
                ),
                date_time: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Date and time at which the call started.',
                  }),
                ),
                direction: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Direction of the call. The value of this field can be either `internal` or `outbound`.',
                  }),
                ),
                duration: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Duration of the call in seconds.',
                  }),
                ),
                mos: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Zoom uses Mean Opinion Score (MOS) as the main measurement to report on voice quality. MOS measures voice quality on a scale of 1 to 5. A score of 1 indicates unacceptable voice quality for all users. A score of 5 is the best voice quality.',
                  }),
                ),
              }),
            ).annotate({ description: 'Call logs.' }),
          ),
          from: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Start date for the report in `yyyy-mm-dd` format.',
            }),
          ),
          next_page_token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
            }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of records returned within a single call.',
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.annotate({
              description: 'End date for the report in `yyyy-mm-dd` format.',
            }),
          ),
          total_records: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The total number of records available across all pages.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneMetricsCallLogsCallIdQos: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ callId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          call_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Unique identifier of the phone call.' }),
          ),
          callee_qos: Schema.optionalKey(
            Schema.Struct({
              receiving: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    date_time: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'Date and time at which the QoS was received.' }),
                    ),
                    qos: Schema.optionalKey(
                      Schema.Struct({
                        avg_loss: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination.',
                          }),
                        ),
                        bitrate: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The number of bits per second in kbps that can be transmitted along a digital network.',
                          }),
                        ),
                        jitter: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds.',
                          }),
                        ),
                        max_loss: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The max amount of packet loss, i.e., the max percentage of packets that fail to arrive at their destination.',
                          }),
                        ),
                        mos: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Mean Opinion Score(MOS) measures voice quality on a scale of 1 to 5. A MOS greater than or equal to 3.5 means good quality, while below 3.5 means poor quality.',
                          }),
                        ),
                        network_delay: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The amount of time(in milliseconds) it takes for a VoIP packet to travel from one point to another.',
                          }),
                        ),
                      }),
                    ),
                  }),
                ).annotate({ description: 'QoS received by the callee.' }),
              ),
              sending: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    date_time: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'Date and time at which the QoS was delivered.' }),
                    ),
                    qos: Schema.optionalKey(
                      Schema.Struct({
                        avg_loss: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination.',
                          }),
                        ),
                        bitrate: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The number of bits per second expressed in kbps that can be transmitted along a digital network.',
                          }),
                        ),
                        jitter: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds.',
                          }),
                        ),
                        max_loss: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The max amount of packet loss, i.e., the max percentage of packets that fail to arrive at their destination.',
                          }),
                        ),
                        mos: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Mean Opinion Score(MOS) measures voice quality on a scale of 1 to 5. A MOS greater than or equal to 3.5 means good quality, while below 3.5 means poor quality.',
                          }),
                        ),
                        network_delay: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The amount of time(in milliseconds) it takes for a VoIP packet to travel from one point to another.',
                          }),
                        ),
                      }),
                    ),
                  }),
                ).annotate({ description: 'QoS sent by the callee.' }),
              ),
            }),
          ),
          caller_qos: Schema.optionalKey(
            Schema.Struct({
              receiving: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    date_time: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'Date and time at which the QoS was received.' }),
                    ),
                    qos: Schema.optionalKey(
                      Schema.Struct({
                        avg_loss: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination.',
                          }),
                        ),
                        bitrate: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The number of bits per second in kbps that can be transmitted along a digital network.',
                          }),
                        ),
                        jitter: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds.',
                          }),
                        ),
                        max_loss: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The max amount of packet loss, i.e., the max percentage of packets that fail to arrive at their destination.',
                          }),
                        ),
                        mos: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Mean Opinion Score(MOS) measures voice quality on a scale of 1 to 5. A MOS greater than or equal to 3.5 means good quality, while below 3.5 means poor quality.',
                          }),
                        ),
                        network_delay: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The amount of time(in milliseconds) it takes for a VoIP packet to travel from one point to another.',
                          }),
                        ),
                      }),
                    ),
                  }),
                ).annotate({ description: 'QoS received by the caller.' }),
              ),
              sending: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    date_time: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'Date and time at which the QoS was delivered.' }),
                    ),
                    qos: Schema.optionalKey(
                      Schema.Struct({
                        avg_loss: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination.',
                          }),
                        ),
                        bitrate: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The number of bits per second in kbps that can be transmitted along a digital network.',
                          }),
                        ),
                        jitter: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds.',
                          }),
                        ),
                        max_loss: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The max amount of packet loss, i.e., the max percentage of packets that fail to arrive at their destination.',
                          }),
                        ),
                        mos: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Mean Opinion Score(MOS) measures voice quality on a scale of 1 to 5. A MOS greater than or equal to 3.5 means good quality, while below 3.5 means poor quality.',
                          }),
                        ),
                        network_delay: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The amount of time(in milliseconds) it takes for a VoIP packet to travel from one point to another.',
                          }),
                        ),
                      }),
                    ),
                  }),
                ).annotate({ description: 'QoS sent by the caller.' }),
              ),
            }).annotate({
              description:
                'Quality of Service object that represents the call quality data of the caller.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneMetricsCallLogsCallId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ call_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          call_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Unique identifier of the phone call.' }),
          ),
          callee: Schema.optionalKey(
            Schema.Struct({
              codec: Schema.optionalKey(Schema.String.annotate({ description: 'Audio codec.' })),
              device_type: Schema.optionalKey(
                Schema.String.annotate({ description: 'Device type.' }),
              ),
              extension_number: Schema.optionalKey(
                Schema.String.annotate({ description: 'Full extension number of the callee.' }),
              ),
              headset: Schema.optionalKey(
                Schema.String.annotate({ description: 'Headset used for the call by the callee.' }),
              ),
              isp: Schema.optionalKey(Schema.String.annotate({ description: 'ISP.' })),
              microphone: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Microphone used for the call by the callee.',
                }),
              ),
              phone_number: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Phone number of the callee in E164 format.',
                }),
              ),
              site_id: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites).',
                }),
              ),
            }).annotate({ description: 'Callee object contains information of the calee.' }),
          ),
          caller: Schema.optionalKey(
            Schema.Struct({
              codec: Schema.optionalKey(Schema.String.annotate({ description: 'Audio codec.' })),
              device_type: Schema.optionalKey(
                Schema.String.annotate({ description: 'Device type.' }),
              ),
              extension_number: Schema.optionalKey(
                Schema.String.annotate({ description: 'Full extension number of the caller.' }),
              ),
              headset: Schema.optionalKey(
                Schema.String.annotate({ description: 'Headset used for the call by the caller.' }),
              ),
              isp: Schema.optionalKey(Schema.String.annotate({ description: 'ISP.' })),
              microphone: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Microphone used for the call by the caller.',
                }),
              ),
              phone_number: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Phone number of the caller in E164 format.',
                }),
              ),
              site_id: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites).',
                }),
              ),
            }).annotate({ description: 'Caller object contains information of the caller.' }),
          ),
          date_time: Schema.optionalKey(
            Schema.String.annotate({ description: 'Date and time at which the call started.' }),
          ),
          direction: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Direction of the call. The value of this field can be either `internal` or `outbound`.',
            }),
          ),
          duration: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Duration of the call in seconds.',
            }),
          ),
          mos: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Zoom uses Mean Opinion Score (MOS) as the main measurement to report on voice quality. MOS measures voice quality on a scale of 1 to 5. A score of 1 indicates unacceptable voice quality for all users. A score of 5 is the best voice quality.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneNumbers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_page_token: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.Literals(['assigned', 'unassigned', 'all'])),
          extension_type: Schema.optionalKey(
            Schema.Literals(['user', 'callQueue', 'autoReceptionist', 'commonAreaPhone']),
          ),
          page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(100)).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
          number_type: Schema.optionalKey(Schema.Literals(['toll', 'tollfree'])),
          pending_numbers: Schema.optionalKey(Schema.Boolean),
          site_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_page_token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.)',
            }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of records returned within a single API call.',
            }),
          ),
          phone_numbers: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                assignee: Schema.optionalKey(
                  Schema.Struct({
                    extension_number: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Extension number of the Phone.',
                      }),
                    ),
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Unique Identifier of the user to whom the number has been assigned.',
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Name of the user to whom the number has been assigned.',
                      }),
                    ),
                    type: Schema.optionalKey(
                      Schema.Literals([
                        'user',
                        'callQueue',
                        'autoReceptionist',
                        'commonAreaPhone',
                      ]).annotate({
                        description:
                          'Indicates who the phone number belongs to.<br>\n`user`: Number has been assigned to an existing phone user allowing them to receive calls through their extension number or direct phone number.<br> `callQueue`: Phone number has been assigned to a [call queue](https://support.zoom.us/hc/en-us/articles/360021524831-Managing-Call-Queues).<br> `commonAreaPhone`: Phone number has been assigned to a [ provisioned common area desk phone](https://support.zoom.us/hc/en-us/articles/360021119092-Provisioning-Phones-and-Devices).\n`autoReceptionist`: Phone number has been assigned to an [auto receptionist](https://support.zoom.us/hc/en-us/articles/360021121312-Managing-Auto-Receptionists-and-Integrated-Voice-Response-IVR-).<br>',
                      }),
                    ),
                  }),
                ),
                capability: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'The capability for the phone number, whether it can take incoming calls, make outgoing calls, or both. Values include `incoming`, `outgoing`, or both of these values.',
                  }),
                ),
                carrier: Schema.optionalKey(
                  Schema.Struct({
                    code: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The carrier code.' }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Name of the carrier to which the phone number is assigned.',
                      }),
                    ),
                  }).annotate({
                    description: 'Displayed when the `type` request parameter is `byoc`.',
                  }),
                ),
                display_name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The display name for the phone number.' }),
                ),
                id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Unique Identifier of the Phone Number.' }),
                ),
                location: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Location (city, state and country) where the Phone number is assigned.',
                  }),
                ),
                number: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Phone number in E164 format.' }),
                ),
                number_type: Schema.optionalKey(
                  Schema.Literals(['toll', 'tollfree']).annotate({
                    description:
                      'The type of number. Values can be one of the following:<br>\n`toll`, `tollfree`',
                  }),
                ),
                sip_group: Schema.optionalKey(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The ID of the SIP group. See the **Creating SIP groups** section in [Creating a shared directory of external contacts](https://support.zoom.us/hc/en-us/articles/360037050092-Creating-a-shared-directory-of-external-contacts) for details.',
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Name of the SIP group for which the phone number is assigned.',
                      }),
                    ),
                  }).annotate({
                    description: 'Displayed when the `type` request parameter is `byoc`.',
                  }),
                ),
                site: Schema.optionalKey(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Target [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) in which the phone number was assigned. Sites allow you to organize the phone users in your organization. For example, you sites could be created based on different office locations.',
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Name of the site where the phone number is assigned.',
                      }),
                    ),
                  }),
                ),
                source: Schema.optionalKey(
                  Schema.Literals(['internal', 'external']).annotate({
                    description: 'Source of phone number.',
                  }),
                ),
                status: Schema.optionalKey(
                  Schema.Literals(['pending', 'available']).annotate({
                    description: 'Status of the number.',
                  }),
                ),
              }),
            ),
          ),
          total_records: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The total number of records returned.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneNumbersNumberId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ numberId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assignee: Schema.optionalKey(
            Schema.Struct({
              extension_number: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Extension number of the Phone.',
                }),
              ),
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Unique Identifier of the user to whom the number has been assigned.',
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Name of the user to whom the number has been assigned.',
                }),
              ),
              type: Schema.optionalKey(
                Schema.Literals([
                  'user',
                  'callQueue',
                  'autoReceptionist',
                  'commonAreaPhone',
                ]).annotate({
                  description:
                    'Indicates who the phone number belongs to.<br>\n`user`: Number has been assigned to an existing phone user allowing them to receive calls through their extension number or direct phone number.<br> `callQueue`: Phone number has been assigned to a [call queue](https://support.zoom.us/hc/en-us/articles/360021524831-Managing-Call-Queues).<br> `commonAreaPhone`: Phone number has been assigned to a [ provisioned common area desk phone](https://support.zoom.us/hc/en-us/articles/360021119092-Provisioning-Phones-and-Devices).<br>\n`autoReceptionist`: Phone number has been assigned to an [auto receptionist](https://support.zoom.us/hc/en-us/articles/360021121312-Managing-Auto-Receptionists-and-Integrated-Voice-Response-IVR-).<br>',
                }),
              ),
            }),
          ),
          capability: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The capability for the phone number, whether it can take incoming calls, make outgoing calls, or both. Values include `incoming`, `outgoing`, or both of these values.',
            }),
          ),
          display_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The display name for the phone number.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Unique Identifier of the Phone Number.' }),
          ),
          location: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Location (city, state and country) where the Phone number is assigned.',
            }),
          ),
          number: Schema.optionalKey(
            Schema.String.annotate({ description: 'Phone number in E164 format.' }),
          ),
          number_type: Schema.optionalKey(
            Schema.Literals(['toll', 'tollfree']).annotate({
              description:
                'The type of number. Values can be one of the following:<br>\n`toll`, `tollfree`',
            }),
          ),
          site: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Target [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) in which the phone number was assigned. Sites allow you to organize the phone users in your organization. For example, you sites could be created based on different office locations.',
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Name of the site where the phone number is assigned.',
                }),
              ),
            }),
          ),
          source: Schema.optionalKey(
            Schema.Literals(['internal', 'external']).annotate({
              description: 'Source of phone number.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['pending', 'available']).annotate({
              description: 'Status of the number.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPhoneNumbersNumberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          numberId: Schema.String,
          capability: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Phone number capability. Values: `outgoing` or `incoming`. Add one or both.',
            }),
          ),
          display_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Phone number display name.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneRecordings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          next_page_token: Schema.optionalKey(Schema.String),
          from: Schema.optionalKey(Schema.String),
          to: Schema.optionalKey(Schema.String),
          owner_type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          recording_type: Schema.optionalKey(Schema.String),
          site_id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('All sites'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_page_token: Schema.optionalKey(
            Schema.String.annotate({ description: 'The current page number of returned records.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The number of records returned within a single API call. The default is **30**, and the maximum is **100**.',
            }),
          ),
          recordings: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                callee_name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The contact name of the callee.' }),
                ),
                callee_number: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The phone number of the callee.' }),
                ),
                callee_number_type: Schema.optionalKey(
                  Schema.Literals([1, 2]).annotate({
                    description:
                      "Specifies the callee' number type.<br>\n`1` - internal<br>\n`2` - external<br>",
                  }),
                ),
                caller_name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The contact name of the caller.' }),
                ),
                caller_number: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The phone number associated to the caller.',
                  }),
                ),
                caller_number_type: Schema.optionalKey(
                  Schema.Literals([1, 2]).annotate({
                    description:
                      'Specifies the type of the caller number.<br>\n\n`1` - internal<br>\n`2` - external<br>',
                  }),
                ),
                date_time: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'The date and time when the recording was received.' }),
                ),
                direction: Schema.optionalKey(
                  Schema.Literals(['inbound', 'outbound']).annotate({
                    description: 'The direction of the call. Values: `inbound` or `outbound`.',
                  }),
                ),
                download_url: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The download URL for the recording.' }),
                ),
                duration: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'The duration of the recording.',
                  }),
                ),
                id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Unique identifier of the recording.' }),
                ),
                owner: Schema.optionalKey(
                  Schema.Struct({
                    extension_number: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The extension number associated to the call number.',
                      }),
                    ),
                    id: Schema.optionalKey(
                      Schema.String.annotate({ description: "The owner's ID." }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Name of the owner.' }),
                    ),
                    type: Schema.optionalKey(
                      Schema.Literals(['user', 'call queue']).annotate({
                        description: 'The owner type: `user` or `call queue`.',
                      }),
                    ),
                  }).annotate({ description: 'The owner of the recording.' }),
                ),
                recording_type: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The recording type. The allowed values are `OnDemand` or `Automatic`.',
                  }),
                ),
                site: Schema.optionalKey(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String.annotate({ description: 'The site ID.' })),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The site name.' }),
                    ),
                  }),
                ),
              }),
            ),
          ),
          total_records: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Total number of records returned.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneReportsOperationlogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(Schema.String),
          to: Schema.optionalKey(Schema.String),
          category_type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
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
            operation_logs: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  action: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Action that was performed.' }),
                  ),
                  category_type: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Category type of the operation.' }),
                  ),
                  operation_detail: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Operation detail.' }),
                  ),
                  operator: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The user who performed the operation.',
                    }),
                  ),
                  time: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ description: 'The time at which the operation was performed.' }),
                  ),
                }),
              ).annotate({ description: 'Array of operation log objects' }),
            ),
          }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneSettingTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300)).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
          next_page_token: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_page_token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes',
            }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The number of records returned within a single API call. The default is **30** and the maximum is **300**.',
            }),
          ),
          templates: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                description: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Template description.' }),
                ),
                id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Unique identifier of the template.' }),
                ),
                name: Schema.optionalKey(Schema.String.annotate({ description: 'Template name.' })),
                type: Schema.optionalKey(
                  Schema.Literals([
                    'user',
                    'group',
                    'autReceptionist',
                    'commonArea',
                    'zr',
                    'interop',
                  ]).annotate({
                    description:
                      'Template type.<br>\nThe value of this field can be one of the following:<br>\n* `user`<br>\n* `group`<br>\n* `autReceptionist`<br>\n* `commonArea`<br>\n* `zr`<br>\n* `interop`<br>',
                  }),
                ),
              }),
            ),
          ),
          total_records: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The total number of records returned.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneSettingTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A description of the template.' }),
          ),
          name: Schema.String.annotate({ description: 'The name of the template.' }),
          site_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique identifier of the site. Required only when multiple sites are enabled. See [Managing multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) for details.',
            }),
          ),
          type: Schema.Literals([
            'user',
            'group',
            'autoReceptionist',
            'commonarea',
            'interop',
          ]).annotate({
            description:
              'The type of template. Values include `user`, `group`, `autoReceptionist`, `commonarea`, or `interop`.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Template description.' }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'Template ID.' })),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Template name.' })),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The type of template. Values include: `user`, `group`, `autoReceptionist`, `commonArea`, `zr`, or `interop`.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneSettingTemplatesTemplateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          templateId: Schema.String,
          custom_query_fields: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'The description of the template.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Specify the template ID.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Specify the name of the template.' }),
          ),
          policy: Schema.optionalKey(
            Schema.Struct({
              ad_hoc_call_recording: Schema.optionalKey(
                Schema.Struct({
                  enable: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Allow current extension to record and save calls in the cloud.',
                    }),
                  ),
                  recording_start_prompt: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Play a prompt to call participants when the recording has started.',
                    }),
                  ),
                  recording_transcription: Schema.optionalKey(
                    Schema.Boolean.annotate({ description: 'Allow call recording transcription.' }),
                  ),
                }),
              ),
              auto_call_recording: Schema.optionalKey(
                Schema.Struct({
                  enable: Schema.optionalKey(
                    Schema.Boolean.annotate({ description: 'Enable automatic call recording.' }),
                  ),
                  recording_calls: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Values: inbound, outbound, both.' }),
                  ),
                  recording_start_prompt: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Play a prompt to call participants when the recording has started.',
                    }),
                  ),
                  recording_transcription: Schema.optionalKey(
                    Schema.Boolean.annotate({ description: 'Allow call recording transcription.' }),
                  ),
                }),
              ),
              sms: Schema.optionalKey(
                Schema.Struct({
                  enable: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Allow user to send and receive messages.',
                    }),
                  ),
                  international_sms: Schema.optionalKey(Schema.Boolean),
                }),
              ),
              voicemail: Schema.optionalKey(
                Schema.Struct({
                  allow_transcription: Schema.optionalKey(
                    Schema.Boolean.annotate({ description: 'Allow voicemail transcription.' }),
                  ),
                  enable: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Allow current extension to access, receive, or share voicemail.',
                    }),
                  ),
                }),
              ),
            }),
          ),
          profile: Schema.optionalKey(
            Schema.Struct({
              area_code: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The area code from which the phone account was created.',
                }),
              ),
              country: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Name of the country where the template was created.',
                }),
              ),
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals([
              'user',
              'group',
              'autoReceptionist',
              'commonArea',
              'zr',
              'interop',
            ]).annotate({
              description:
                'The type of template being queried. Values: `user`, `group`, `auto receptionist` `common area`,`zr`, `interop`.',
            }),
          ),
          user_settings: Schema.optionalKey(
            Schema.Struct({
              audio_prompt_language: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Audio prompt language code.<br> American English: `en-US`<br>\nBritish English: `en-GB`<br>\nEspañol americano: `es-US`<br>\nFrançais canadien: `fr-CA`<br>\nDansk: `da-DK`<br>\nDeutsch: `de-DE`<br>\nEspañol: `es-ES`<br>\nFrançais: `fr-FR`<br>\nItaliano: `it-IT`<br>\nNederlands: `nl-NL`<br>\nPortugues portugal: `pt-PT`<br>\nJapanese: `ja-JP`<br>\nKorean: `ko-KO`<br>\nPortugues brasil: `pt-BR`<br>\nChinese: `zh-CN`<br>\nTaiwanese: `zh-TW`<br>',
                }),
              ),
              block_calls_without_caller_id: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Block Calls without Caller ID.' }),
              ),
              call_handling: Schema.optionalKey(
                Schema.Struct({
                  business_hours: Schema.optionalKey(
                    Schema.Struct({
                      business_hour_action: Schema.optionalKey(
                        Schema.Literals([0, 1, 9, 26, 50]).annotate({
                          description:
                            'When a call is not answered:<br>\n0-Forward to voicemail;<br>\n1-Play a message, then disconnect; <br>\n9-Disconnect; <br>\n26-Forward to External Contacts; <br>\n50-Forward to another extension',
                        }),
                      ),
                      connect_to_operator: Schema.optionalKey(
                        Schema.Struct({
                          enable: Schema.optionalKey(
                            Schema.Boolean.annotate({ description: 'Enable connect to operator.' }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Phone extension ID of the user, zoomRoom, commonAreaPhone, autoReceptionist, callQueue or sharedLineGroup.',
                            }),
                          ),
                          type: Schema.optionalKey(
                            Schema.Literals([
                              'user',
                              'zoomRoom',
                              'commonAreaPhone',
                              'autoReceptionist',
                              'callQueue',
                              'sharedLineGroup',
                            ]).annotate({
                              description:
                                'Values:<br>\n1-user,<br>\n2-callQueue, <br>\n3-autoReceptionist,<br>\n4-commonAreaPhone,<br>\n5-zoomRoom, <br>\n7-sharedLineGroup',
                            }),
                          ),
                        }).annotate({
                          description:
                            'Allow callers to press Zero to reach an operator or press One to leave a message, or allow neither of these options.',
                        }),
                      ),
                      custom_hours: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            from: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
                                ),
                              ).annotate({ description: 'Values:<br> \nhh:mm' }),
                            ),
                            to: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
                                ),
                              ).annotate({ description: 'Values:<br> \nhh:mm' }),
                            ),
                            type: Schema.optionalKey(
                              Schema.Literals([1, 2]).annotate({
                                description: 'Values:<br>\n1-24 Hours,<br>\n2-customized hours',
                              }),
                            ),
                            weekday: Schema.optionalKey(
                              Schema.Literals([1, 2, 3, 4, 5, 6, 7]).annotate({
                                description: 'Values: 1-7 sun-sat',
                              }),
                            ),
                          }),
                        ),
                      ),
                      ring_type: Schema.optionalKey(
                        Schema.Literals([0, 1]).annotate({
                          description:
                            'Call Handling Ring Mode:<br>\n0-Simultaneous,<br>\n1-Sequential',
                        }),
                      ),
                      ringing_duration: Schema.optionalKey(
                        Schema.Literals([15, 20, 25, 30, 35, 40, 45, 50, 55, 60]).annotate({
                          description:
                            'Ringing Duration for Each Device in seconds. Values:<br>\n15,20,25,30,35,40,45,50,55,60',
                        }),
                      ),
                      type: Schema.optionalKey(
                        Schema.Literals([1, 2]).annotate({
                          description:
                            'Values:<br>\n1-24 Hours, 7 Days a Week;<br>\n2-Custom Hours',
                        }),
                      ),
                    }),
                  ),
                  close_hours: Schema.optionalKey(
                    Schema.Struct({
                      close_hour_action: Schema.optionalKey(
                        Schema.Literals([0, 1, 9, 26, 50]).annotate({
                          description:
                            'Action to take when a call is not answered:<br>\n0-Forward to voicemail; <br>\n1-Play a message, then disconnect; <br>\n9-Disconnect; <br>\n26-Forward to External Contacts; <br>\n50-Forward to another extension\n',
                        }),
                      ),
                      connect_to_operator: Schema.optionalKey(
                        Schema.Struct({
                          enable: Schema.optionalKey(Schema.Boolean),
                          id: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Phone extension ID of the user, zoomRoom, commonAreaPhone, autoReceptionist, callQueue or sharedLineGroup.',
                            }),
                          ),
                          type: Schema.optionalKey(
                            Schema.Literals([
                              'user',
                              'zoomRoom',
                              'commonAreaPhone',
                              'autoReceptionist',
                              'callQueue',
                              'sharedLineGroup',
                            ]).annotate({
                              description:
                                'Values:<br>\n1-user,<br>\n2-callQueue, <br>\n3-autoReceptionist,<br>\n4-commonAreaPhone,<br>\n5-zoomRoom, <br>\n7-sharedLineGroup',
                            }),
                          ),
                        }).annotate({
                          description:
                            'Allow callers to press Zero to reach an operator or press One to leave a message, or allow neither of these options.',
                        }),
                      ),
                      max_wait_time: Schema.optionalKey(
                        Schema.Literals([15, 20, 25, 30, 35, 40, 45, 50, 55, 60]).annotate({
                          description:
                            'Max Wait Time in seconds. Values:<br>\n15,20,25,30,35,40,45,50,55,60',
                        }),
                      ),
                    }),
                  ),
                }),
              ),
              desk_phone: Schema.optionalKey(
                Schema.Struct({
                  pin_code: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Pin code.' }),
                  ),
                }),
              ),
              hold_music: Schema.optionalKey(
                Schema.Literals(['default', 'disable']).annotate({
                  description:
                    'The value of this field can be either `default` or `disable`.\n\n* `default`: This means that the hold music can be set using the [audio library](https://support.zoom.us/hc/en-us/articles/360028212652-Using-the-audio-library-to-customize-greetings-and-hold-music).\n\n* `disable`: This means that the hold music is disabled.',
                }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          templateId: Schema.String,
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'The description of the template.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Specify the name of the template.' }),
          ),
          policy: Schema.optionalKey(
            Schema.Struct({
              ad_hoc_call_recording: Schema.optionalKey(
                Schema.Struct({
                  enable: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Allow current extension to record and save calls in the cloud.',
                    }),
                  ),
                  recording_start_prompt: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Play a prompt to call participants when the recording has started.',
                    }),
                  ),
                  recording_transcription: Schema.optionalKey(
                    Schema.Boolean.annotate({ description: 'Allow call recording transcription.' }),
                  ),
                }),
              ),
              auto_call_recording: Schema.optionalKey(
                Schema.Struct({
                  enable: Schema.optionalKey(
                    Schema.Boolean.annotate({ description: 'Automatic call recording.' }),
                  ),
                  recording_calls: Schema.optionalKey(
                    Schema.Literals(['inbound', 'outbound', 'both']).annotate({
                      description: 'Values: inbound, outbound, both.',
                    }),
                  ),
                  recording_start_prompt: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Play a prompt to call participants when the recording has started.',
                    }),
                  ),
                  recording_transcription: Schema.optionalKey(
                    Schema.Boolean.annotate({ description: 'Allow call recording transcription.' }),
                  ),
                }),
              ),
              sms: Schema.optionalKey(
                Schema.Struct({
                  enable: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Allow user to send and receive messages.',
                    }),
                  ),
                  international_sms: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Whether or not SMS is international.',
                    }),
                  ),
                }),
              ),
              voicemail: Schema.optionalKey(
                Schema.Struct({
                  allow_transcription: Schema.optionalKey(
                    Schema.Boolean.annotate({ description: 'Allow voicemail transcription.' }),
                  ),
                  enable: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Allow current extension to access, receive, or share voicemail.',
                    }),
                  ),
                }),
              ),
            }),
          ),
          profile: Schema.optionalKey(
            Schema.Struct({
              area_code: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The area code from which the phone account was created.',
                }),
              ),
              country: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Name of the country where the template was created.',
                }),
              ),
            }),
          ),
          user_settings: Schema.optionalKey(
            Schema.Struct({
              audio_prompt_language: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Audio prompt language code.<br> American English: `en-US`<br>\nBritish English: `en-GB`<br>\nEspañol americano: `es-US`<br>\nFrançais canadien: `fr-CA`<br>\nDansk: `da-DK`<br>\nDeutsch: `de-DE`<br>\nEspañol: `es-ES`<br>\nFrançais: `fr-FR`<br>\nItaliano: `it-IT`<br>\nNederlands: `nl-NL`<br>\nPortugues portugal: `pt-PT`<br>\nJapanese: `ja-JP`<br>\nKorean: `ko-KO`<br>\nPortugues brasil: `pt-BR`<br>\nChinese: `zh-CN`<br>\nTaiwanese: `zh-TW`<br>',
                }),
              ),
              block_calls_without_caller_id: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Block Calls without Caller ID.' }),
              ),
              call_handling: Schema.optionalKey(
                Schema.Struct({
                  business_hours: Schema.optionalKey(
                    Schema.Struct({
                      business_hour_action: Schema.optionalKey(
                        Schema.Literals([0, 1, 9, 26, 50]).annotate({
                          description:
                            'When a call is not answered:<br>\n0-Forward to voicemail;<br>\n1-Play a message, then disconnect; <br>\n9-Disconnect; <br>\n26-Forward to External Contacts; <br>\n50-Forward to another extension',
                        }),
                      ),
                      connect_to_operator: Schema.optionalKey(
                        Schema.Struct({
                          enable: Schema.optionalKey(
                            Schema.Boolean.annotate({ description: 'Enable connect to operator.' }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Extension ID of user, zoomRoom, commonAreaPhone, autoReceptionist, callQueue or sharedLineGroup. This ID is passed along with the `type` if the `close_hour_action` was not set with a value of *26*.',
                            }),
                          ),
                          type: Schema.optionalKey(
                            Schema.Literals([
                              'user',
                              'zoomRoom',
                              'commonAreaPhone',
                              'autoReceptionist',
                              'callQueue',
                              'sharedLineGroup',
                            ]).annotate({
                              description:
                                'Values:<br>\n1-user,<br>\n2-callQueue, <br>\n3-autoReceptionist,<br>\n4-commonAreaPhone,<br>\n5-zoomRoom, <br>\n7-sharedLineGroup',
                            }),
                          ),
                        }).annotate({
                          description:
                            'Allow callers to press Zero to reach an operator or press One to leave a message, or allow neither of these options.',
                        }),
                      ),
                      custom_hours: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            from: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
                                ),
                              ).annotate({ description: 'Values:<br> \nhh:mm' }),
                            ),
                            to: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
                                ),
                              ).annotate({ description: 'Values:<br> \nhh:mm' }),
                            ),
                            type: Schema.optionalKey(
                              Schema.Literals([1, 2]).annotate({
                                description: 'Values:<br>\n1-24 Hours,<br>\n2-customized hours',
                              }),
                            ),
                            weekday: Schema.optionalKey(
                              Schema.Literals([1, 2, 3, 4, 5, 6, 7]).annotate({
                                description: 'Values: 1-7 sun-sat',
                              }),
                            ),
                          }),
                        ),
                      ),
                      ring_type: Schema.optionalKey(
                        Schema.Literals([0, 1]).annotate({
                          description:
                            'Call Handling Ring Mode:<br>\n0-Simultaneous,<br>\n1-Sequential',
                        }),
                      ),
                      ringing_duration: Schema.optionalKey(
                        Schema.Literals([15, 20, 25, 30, 35, 40, 45, 50, 55, 60]).annotate({
                          description:
                            'Ringing Duration for Each Device, in seconds. Values:<br>\n15,20,25,30,35,40,45,50,55,60',
                        }),
                      ),
                      type: Schema.optionalKey(
                        Schema.Literals([1, 2]).annotate({
                          description:
                            'Values:<br>\n1-24 Hours, 7 Days a Week;<br>\n2-Custom Hours',
                        }),
                      ),
                    }),
                  ),
                  close_hours: Schema.optionalKey(
                    Schema.Struct({
                      close_hour_action: Schema.optionalKey(
                        Schema.Literals([0, 1, 9, 26, 50]).annotate({
                          description:
                            'Action to take when a call is not answered:<br>\n0-Forward to voicemail; <br>\n1-Play a message, then disconnect; <br>\n9-Disconnect; <br>\n26-Forward to External Contacts; <br>\n50-Forward to another extension\n',
                        }),
                      ),
                      connect_to_operator: Schema.optionalKey(
                        Schema.Struct({
                          enable: Schema.optionalKey(
                            Schema.Boolean.annotate({ description: 'Enable connect to operator.' }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Extension ID of user, zoomRoom, commonAreaPhone, autoReceptionist, callQueue or sharedLineGroup. This ID is passed along with the `type` if the `close_hour_action` was not set with a value of *26*.',
                            }),
                          ),
                          type: Schema.optionalKey(
                            Schema.Literals([
                              'user',
                              'zoomRoom',
                              'commonAreaPhone',
                              'autoReceptionist',
                              'callQueue',
                              'sharedLineGroup',
                            ]).annotate({
                              description:
                                'Values:<br>\n1-user,<br>\n2-callQueue, <br>\n3-autoReceptionist,<br>\n4-commonAreaPhone,<br>\n5-zoomRoom, <br>\n7-sharedLineGroup',
                            }),
                          ),
                        }).annotate({
                          description:
                            'Allow callers to press Zero to reach an operator or press One to leave a message, or allow neither of these options.',
                        }),
                      ),
                      max_wait_time: Schema.optionalKey(
                        Schema.Literals([15, 20, 25, 30, 35, 40, 45, 50, 55, 60]).annotate({
                          description:
                            'Maximum wait time, in seconds. Values:<br>\n15,20,25,30,35,40,45,50,55,60',
                        }),
                      ),
                    }),
                  ),
                }),
              ),
              desk_phone: Schema.optionalKey(
                Schema.Struct({
                  pin_code: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Pin code.' }),
                  ),
                }),
              ),
              hold_music: Schema.optionalKey(
                Schema.Literals(['default', 'disable']).annotate({
                  description:
                    'The value of this field can be either `default` or `disable`.\n\n* `default`: This means that the hold music can be set using the [audio library](https://support.zoom.us/hc/en-us/articles/360028212652-Using-the-audio-library-to-customize-greetings-and-hold-music).\n\n* `disable`: This means that the hold music is disabled.',
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneSharedLineGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          next_page_token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
            }),
          ),
          page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
            .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
            .annotate({ description: 'The number of records returned within a single API call.' }),
          shared_line_groups: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                display_name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Display Name of the Shared Line Group.' }),
                ),
                extension_number: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Extension number assigned to the Shared Line Group.',
                  }),
                ),
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Unique Identifier of the Shared Line Group.',
                  }),
                ),
                phone_numbers: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Unique identifier of the phone number.',
                        }),
                      ),
                      number: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Phone number in E164 format.' }),
                      ),
                      status: Schema.optionalKey(
                        Schema.Literals(['pending', 'available']).annotate({
                          description: 'Status of the number.',
                        }),
                      ),
                    }),
                  ).annotate({ description: 'Phone Numbers Assigned to the Shared Line Group.' }),
                ),
                site: Schema.optionalKey(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Unique Identifier of the [Site](https://marketplace.zoom.us/docs/api-reference/zoom-api/phone-site/getasite).',
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Name of the Site.' }),
                    ),
                  }),
                ),
                status: Schema.optionalKey(
                  Schema.Literals(['active', 'inactive']).annotate({
                    description: 'Status of the Shared Line Group.',
                  }),
                ),
              }),
            ),
          ),
          total_records: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Total records found in the response for this request.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneSharedLineGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'Provide a description for the shared line group.' }),
          ),
          display_name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 200, {
              expected: 'a string of at most 200 characters',
            }),
          ).annotate({ description: 'Provide a name to help identify the shared line group.' }),
          extension_number: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Extension number to be assigned to the shared line group. If a [site code has been assigned](https://support.zoom.us/hc/en-us/articles/360020809672#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b) to the site, provide the short extension number ',
            }),
          ),
          site_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) that you would like to use for the shared line group. You will only be able to add members that belong to this site to the shared line group.\n\nThis field is required only if the [multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) option has been enabled for the account.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneSharedLineGroupsSharedLineGroupId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sharedLineGroupId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          display_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Display Name of the Shared Line Group.' }),
          ),
          extension_number: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Extension number assigned to the Shared Line Group.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Unique Identifier of the Shared Line Group.' }),
          ),
          members: Schema.optionalKey(
            Schema.Struct({
              common_area_phones: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Unique identifier of the [Common Area Phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones). ',
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Name of the [Common Area Phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones). ',
                      }),
                    ),
                  }),
                ).annotate({
                  description:
                    '[Common Area Phones](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones) that are members of the shared line group.',
                }),
              ),
              users: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Unique identifier of the user.' }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Name of the user.' }),
                    ),
                  }),
                ).annotate({ description: 'Users who are members of the Shared Line Group.' }),
              ),
            }).annotate({
              description:
                'View current [members](https://support.zoom.us/hc/en-us/articles/360038850792-Setting-up-shared-line-groups#h_3ffbbb77-a009-4c09-91e4-81fc264b61d6) of the shared line group.',
            }),
          ),
          phone_numbers: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Unique identifier of the phone number.' }),
                ),
                number: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Phone number in E164 format.' }),
                ),
              }),
            ).annotate({
              description:
                'Object representing information about phone number(s) assigned to the group.',
            }),
          ),
          primary_number: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If you have multiple direct phone numbers assigned to the shared line group, this is the primary number selected for desk phones. The primary number shares the same line as the extension number. This means if a caller is routed to the shared line group through an auto receptionist, the line associated with the primary number will be used.',
            }),
          ),
          site: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Unique Identifier of the [Site](https://marketplace.zoom.us/docs/api-reference/zoom-api/phone-site/getasite).',
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'Name of the Site.' }),
              ),
            }).annotate({ description: 'Site assigned to the Shared Line Group.' }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['active', 'inactive']).annotate({
              description: 'Status of the Shared Line Group.',
            }),
          ),
          timezone: Schema.optionalKey(
            Schema.String.annotate({ description: 'Timezone used for the Business Hours.' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneSharedLineGroupsSharedLineGroupId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sharedLineGroupId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPhoneSharedLineGroupsSharedLineGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sharedLineGroupId: Schema.String,
          display_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Display Name of the Shared Line Group.' }),
          ),
          extension_number: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Extension number assigned to the Shared Line Group.',
            }),
          ),
          primary_number: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Phone Number ID. Unique Identifier of the Phone Number.',
                }),
              ),
              number: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Phone Number that you would like to assign as the primary number for this Shared Line Group.',
                }),
              ),
            }).annotate({
              description:
                'If you have multiple direct phone numbers assigned to the shared line group, select a number from those numbers as the primary number. The primary number shares the same line as the extension number. This means if a caller is routed to the shared line group through an auto receptionist, the line associated with the primary number will be used. A pending number cannot be used as a Primary Number.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['active', 'inactive']).annotate({
              description: 'Status of the Shared Line Group.',
            }),
          ),
          timezone: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Timezone to be used for the Business Hours. A value should be provided from the IDs listed [here](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneSharedLineGroupsSharedLineGroupIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sharedLineGroupId: Schema.String,
          members: Schema.optionalKey(
            Schema.Struct({
              common_area_phone_ids: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'Unique identifier(s) of the Common Area Phone. ',
                }),
              ),
              users: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    email: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Email address of the user.' }),
                    ),
                    id: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Unique identifier of the user.' }),
                    ),
                  }),
                ).annotate({ description: 'Zoom Phone users on the account.' }),
              ),
            }).annotate({
              description:
                'Members can comprise of users on the account as well as common area phones. You can add a maximum of 10 members at once.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneSharedLineGroupsSharedLineGroupIdMembers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sharedLineGroupId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneSharedLineGroupsSharedLineGroupIdMembersMemberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sharedLineGroupId: Schema.String, memberId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneSharedLineGroupsSharedLineGroupIdPhoneNumbers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sharedLineGroupId: Schema.String,
          phone_numbers: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Unique Identifier of the phone number.' }),
                ),
                number: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Phone number.' }),
                ),
              }),
            ).annotate({ description: 'Phone number(s) to be assigned to the Shared Line Group.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneSharedLineGroupsSharedLineGroupIdPhoneNumbersPhoneNumberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sharedLineGroupId: Schema.String, phoneNumberId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneSipTrunkTrunks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_page_token: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300)).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          byoc_sip_trunk: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                carrier: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Name of the carrier.' }),
                ),
                carrier_account: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The account associated to the carrier.' }),
                ),
                id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The unique SIP Trunk ID.' }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The display name of the SIP Trunk.' }),
                ),
                region: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The region of the carrier.' }),
                ),
                sbc_label: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The Session Border Controller (SBC) routing label.',
                  }),
                ),
              }),
            ),
          ),
          next_page_token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is **15 minutes**.',
            }),
          ),
          page_size: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
            .annotate({
              description:
                'The number of records returned within a single API call. The default is **30**, and the maximum is **100**.',
            }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneSites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          next_page_token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
            }),
          ),
          page_size: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The number of records returned within a single API call.',
            }),
          ),
          sites: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                country: Schema.optionalKey(
                  Schema.Struct({
                    code: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Two lettered country [code](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries).',
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Name of the country.' }),
                    ),
                  }).annotate({ description: 'Site country' }),
                ),
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Site ID. Unique Identifier of the site.',
                  }),
                ),
                main_auto_receptionist: Schema.optionalKey(
                  Schema.Struct({
                    extension_id: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Extension ID' }),
                    ),
                    extension_number: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Extension number' }),
                    ),
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Identifier of the [auto receptionist](https://support.zoom.us/hc/en-us/articles/360021121312-Managing-Auto-Receptionists-and-Interactive-Voice-Response-IVR-).',
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Name of the auto receptionist.' }),
                    ),
                  }).annotate({ description: 'Auto Receptionist for each site.' }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Name of the Site.' }),
                ),
                site_code: Schema.optionalKey(Schema.String.annotate({ description: 'Site Code' })),
              }),
            ).annotate({ description: 'List of site(s).' }),
          ),
          total_records: Schema.optionalKey(
            Schema.String.annotate({ description: 'Total number of records returned.' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneSites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          auto_receptionist_name: Schema.String.annotate({
            description:
              'Display name of the [auto-receptionist](https://support.zoom.us/hc/en-us/articles/360021121312-Managing-Auto-Receptionists-and-Integrated-Voice-Response-IVR-) for the site.',
          }),
          default_emergency_address: Schema.optionalKey(
            Schema.Struct({
              address_line1: Schema.String.annotate({
                description:
                  'Address Line 1 of the  [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address) consisting of house number and street name.',
              }),
              address_line2: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Address Line 2 of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address) consisting of Building number, floor number, unit, etc.',
                }),
              ),
              city: Schema.String.annotate({
                description:
                  'City of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).',
              }),
              country: Schema.String.check(
                Schema.makeFilter((input) => [...input].length === 2, {
                  expected: 'a string of 2 characters',
                }),
              ).annotate({
                description:
                  "Two lettered country code (Aplha-2 code in ISO-3166) standard of the Site's [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).",
              }),
              state_code: Schema.String.annotate({
                description:
                  'State Code of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).',
              }),
              zip: Schema.String.annotate({
                description:
                  'Zip Code of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).',
              }),
            }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'Name of the Site.' }),
          short_extension: Schema.Struct({
            length: Schema.Number.check(Schema.isInt())
              .pipe(Schema.withDecodingDefault(Effect.succeed(3)))
              .annotate({
                description:
                  'Specify the length of short extension numbers for the site.\n\nSince there is a default 6-digit limit on extensions, the short extension can be 2 to 5 digits and the length of site code added to the length of short extension can not exceed a value of `6` (i.e., length of `site_code`+ length of `short_extension` should always be less than or equal to 6).',
              }),
          }).annotate({ description: 'Short extension of the phone site.' }),
          site_code: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Identifier for a site. If site code is enabled, this field is required.\n\n',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Site ID: Unique Identifier of a site.' }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the site.' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneSitesSiteId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ siteId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country: Schema.optionalKey(
            Schema.Struct({
              code: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Two lettered country [code](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries).',
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'Name of the country.' }),
              ),
            }).annotate({ description: 'Site country' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Site ID. Unique Identifier of the site.' }),
          ),
          main_auto_receptionist: Schema.optionalKey(
            Schema.Struct({
              extension_id: Schema.optionalKey(
                Schema.String.annotate({ description: 'Extension ID' }),
              ),
              extension_number: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ description: 'Extension number' }),
              ),
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Unique Identifier of the Auto Receptionist.',
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'Name of the auto receptionist.' }),
              ),
            }).annotate({
              description:
                '[Main Auto Receptionist](https://support.zoom.us/hc/en-us/articles/360021121312#h_bc7ff1d5-0e6c-40cd-b889-62010cb98c57) for each site.',
            }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the Site.' })),
          short_extension: Schema.Struct({
            length: Schema.Number.check(Schema.isInt())
              .pipe(Schema.withDecodingDefault(Effect.succeed(3)))
              .annotate({ description: 'The length of short extension number for the site.' }),
          }).annotate({ description: 'Short extension of the phone site.' }),
          site_code: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                '[Site Code](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b)',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneSitesSiteId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ siteId: Schema.String, transfer_site_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPhoneSitesSiteId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          siteId: Schema.String,
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the site.' })),
          site_code: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                '[Site Code](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(100)).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
          next_page_token: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_page_token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
            }),
          ),
          page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
            .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
            .annotate({ description: 'The number of records returned from a single API call.' }),
          total_records: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The total records found for this query.',
            }),
          ),
          users: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                calling_plans: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      name: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Name of the calling plan that user is enrolled in.',
                        }),
                      ),
                      type: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Type of calling plan that user is enrolled in.',
                        }),
                      ),
                    }),
                  ),
                ),
                email: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                  ).annotate({ description: 'Email address of the user.' }),
                ),
                extension_number: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: "Extension number assigned to the user's Zoom phone number.",
                  }),
                ),
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Unique Identifier of the user (userId).',
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Name of the user.' }),
                ),
                phone_user_id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Zoom Phone Identifier of the user.' }),
                ),
                site: Schema.optionalKey(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Unique Identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites).',
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Name of the site.' }),
                    ),
                  }),
                ),
                status: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      "Displays the status of the user's Zoom Phone license. The value can be either of the following:<br>\n`activate`: Active Zoom phone user.<br>\n`deactivate`: User with Zoom phone license disabled. This type of user can't make or receive calls.",
                  }),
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
  getPhoneUsersUserId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          calling_plan: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                type: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'The [type](https://marketplace.zoom.us/docs/api-reference/other-references/plans#zoom-phone-calling-plans) of calling plan. ',
                  }),
                ),
              }),
            ).annotate({ description: 'Calling Plan of the user' }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({ description: 'Email address of the user.' }),
          ),
          extension_number: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Extension number' }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'Zoom User Id.' })),
          phone_numbers: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(Schema.String.annotate({ description: 'Phone Number Id' })),
                number: Schema.optionalKey(Schema.String.annotate({ description: 'Phone number' })),
              }),
            ),
          ),
          phone_user_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Zoom Phone User Id.' }),
          ),
          site_admin: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates whether the user is a [site admin](https://support.zoom.us/hc/en-us/articles/360042099012) or not.',
            }),
          ),
          site_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique Identifier of a [site](https://support.zoom.us/hc/en-us/articles/360020809672).',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['activate', 'deactivate']).annotate({
              description:
                'The status of the user.<br>\n`activate`: An active user. <br>\n`deactivate`: User has been deactivated from the ZoomPhone system.',
            }),
          ),
        }).annotate({ description: 'Zoom User Profile' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPhoneUsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          extension_number: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The extension number of the user. The number must be complete (i.e. site number + short extension).',
            }),
          ),
          site_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672) where the user should be moved or assigned. ',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneUsersUserIdCallLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300)).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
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
          type: Schema.optionalKey(Schema.Literals(['all', 'missed'])),
          next_page_token: Schema.optionalKey(Schema.String),
          phone_number: Schema.optionalKey(Schema.String),
          time_type: Schema.Literals(['startTime', 'endTime']).pipe(
            Schema.withDecodingDefault(Effect.succeed('startTime')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          call_logs: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                accepted_by: Schema.optionalKey(
                  Schema.Struct({
                    extension_number: Schema.optionalKey(Schema.String),
                    location: Schema.optionalKey(Schema.String),
                    name: Schema.optionalKey(Schema.String),
                    number_type: Schema.optionalKey(Schema.String),
                    phone_number: Schema.optionalKey(Schema.String),
                  }).annotate({ description: 'Indicates who accepted the call.' }),
                ),
                call_id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Unique identifier of the phone call.' }),
                ),
                callee_name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Contact name of callee' }),
                ),
                callee_number: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Number of callee' }),
                ),
                callee_number_type: Schema.optionalKey(
                  Schema.String.annotate({
                    description: "Type of callee's number. 1 - internal | 2 - external",
                  }),
                ),
                caller_name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Contact name of caller' }),
                ),
                caller_number: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Number of caller' }),
                ),
                caller_number_type: Schema.optionalKey(
                  Schema.String.annotate({
                    description: "Type of caller's number. 1 - internal | 2 - external",
                  }),
                ),
                charge: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Billing charge for the call.' }),
                ),
                client_code: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Client code.' }),
                ),
                date_time: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Start time of the call' }),
                ),
                direction: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Direction of the call. "inbound" | "outbound"',
                  }),
                ),
                duration: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Duration of the call in seconds.',
                  }),
                ),
                forwarded_by: Schema.optionalKey(
                  Schema.Struct({
                    extension_number: Schema.optionalKey(Schema.String),
                    location: Schema.optionalKey(Schema.String),
                    name: Schema.optionalKey(Schema.String),
                    number_type: Schema.optionalKey(Schema.String),
                    phone_number: Schema.optionalKey(Schema.String),
                  }).annotate({ description: 'Indicates where the call was forwarded from.' }),
                ),
                forwarded_to: Schema.optionalKey(
                  Schema.Struct({
                    extension_number: Schema.optionalKey(Schema.String),
                    location: Schema.optionalKey(Schema.String),
                    name: Schema.optionalKey(Schema.String),
                    number_type: Schema.optionalKey(Schema.String),
                    phone_number: Schema.optionalKey(Schema.String),
                  }).annotate({ description: 'Indicates who the call was forwarded to.' }),
                ),
                has_recording: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Whether the call has a recording or not.',
                  }),
                ),
                has_voicemail: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Whether the call has voicemail or not.',
                  }),
                ),
                id: Schema.optionalKey(Schema.String.annotate({ description: 'Call Log ID' })),
                outgoing_by: Schema.optionalKey(
                  Schema.Struct({
                    extension_number: Schema.optionalKey(Schema.String),
                    location: Schema.optionalKey(Schema.String),
                    name: Schema.optionalKey(Schema.String),
                    number_type: Schema.optionalKey(Schema.String),
                    phone_number: Schema.optionalKey(Schema.String),
                  }),
                ),
                path: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Path of the call log.' }),
                ),
                rate: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Billing rate for the call.' }),
                ),
                recording_type: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Recording type. <br>\n* `1` - On-demand recording.<br>\n* `2` - Automatic recording.',
                  }),
                ),
                result: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Result of the call. "call_connected" | "recorded" | "no_answer"',
                  }),
                ),
                site: Schema.optionalKey(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Target [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) in which the phone number was assigned. Sites allow you to organize the phone users in your organization. For example, you sites could be created based on different office locations.',
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Name of the site where the phone number is assigned.',
                      }),
                    ),
                  }),
                ),
                user_id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'User ID or user email.' }),
                ),
                waiting_time: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Waiting time for the call, in seconds.',
                  }),
                ),
              }),
            ).annotate({ description: 'Call Log' }),
          ),
          from: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Date from which you would like to view the logs.',
            }),
          ),
          next_page_token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
            }),
          ),
          page_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Total number of pages' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of records returned within a single API call for each page.',
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Date up to which you would like to view the phone log.',
            }),
          ),
          total_records: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The total number of records returned.',
            }),
          ),
        }).annotate({ description: 'Phone User Call Logs' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneUsersUserIdCallLogsCallLogId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, callLogId: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneUsersUserIdCallingPlans: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          calling_plans: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                type: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      '[Type](https://marketplace.zoom.us/docs/api-reference/other-references/plans#zoom-phone-calling-plans) of the calling plan.',
                  }),
                ),
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneUsersUserIdCallingPlansType: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, type: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneUsersUserIdPhoneNumbers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          phone_numbers: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'ID for phone number' }),
                ),
                number: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Phone number in E164 format.' }),
                ),
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          phone_numbers: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'ID of the phone number' }),
                ),
                number: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The phone number that is assigned to the user.',
                  }),
                ),
              }),
            ).annotate({ description: 'Assigned phone number' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneUsersUserIdPhoneNumbersPhoneNumberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String, phoneNumberId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneUsersUserIdRecordings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300)).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
          next_page_token: Schema.optionalKey(Schema.String),
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          to: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ description: 'Start date for the query.' }),
          ),
          next_page_token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
            }),
          ),
          page_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Total number of pages.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of records returned within a single API call for each page.',
            }),
          ),
          recordings: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                callee_name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Contact name of callee' }),
                ),
                callee_number: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Number of callee' }),
                ),
                callee_number_type: Schema.optionalKey(
                  Schema.String.annotate({
                    description: "Type of callee's number. 1 - internal | 2 - external",
                  }),
                ),
                caller_name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Contact name of caller' }),
                ),
                caller_number: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Number of caller' }),
                ),
                caller_number_type: Schema.optionalKey(
                  Schema.String.annotate({
                    description: "Type of caller's number. 1 - internal | 2 - external",
                  }),
                ),
                date_time: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Date and time at which the record is received',
                  }),
                ),
                direction: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Direction of the call. "inbound" | "outbound"',
                  }),
                ),
                download_url: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      "Download url for the recording. For security purposes, you must provide an OAuth access token in the auth header to download the recording file using this url. <br>\n\nExample request:<br>\n```\ncurl --request GET \\\n  --url {download_url} \\\n  --header 'authorization: Bearer {access_token} \\\n  --header 'content-type: application/json'\n```\n",
                  }),
                ),
                duration: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Duration of the call formatted as hh:mm:ss, for example: `05:01` for five minutes and one second.',
                  }),
                ),
                id: Schema.optionalKey(Schema.String.annotate({ description: 'ID of recording' })),
              }),
            ).annotate({ description: 'Recordings' }),
          ),
          to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ description: 'End date.' }),
          ),
          total_records: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The total number of records returned.',
            }),
          ),
        }).annotate({ description: 'Phone User Recordings' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneUsersUserIdSettings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          area_code: Schema.optionalKey(
            Schema.String.annotate({ description: 'Area Code of User' }),
          ),
          company_number: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The [company number](https://support.zoom.us/hc/en-us/articles/360028553691) can be used by external callers to reach your phone users (by dialing the main company number and the user's extension). It can also be used by phone users as their caller ID when making calls.",
            }),
          ),
          desk_phone: Schema.optionalKey(
            Schema.Struct({
              keys_positions: Schema.optionalKey(
                Schema.Struct({
                  primary_number: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Primary number of the user.' }),
                  ),
                }),
              ),
            }).annotate({
              description: 'Contains information on phones or devices provisioned for the user.',
            }),
          ),
          outbound_caller: Schema.optionalKey(
            Schema.Struct({
              number: Schema.optionalKey(
                Schema.String.annotate({ description: 'Outbound calling number' }),
              ),
            }).annotate({ description: 'Outbound Caller Info' }),
          ),
          outbound_caller_ids: Schema.optionalKey(
            Schema.Struct({
              is_default: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the outbound caller ID is the default or not. If `true`, the outbound caller ID is the default caller ID.',
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'Outbound caller name.' }),
              ),
              number: Schema.optionalKey(
                Schema.String.annotate({ description: 'Outbound caller number.' }),
              ),
            }),
          ),
          voice_mail: Schema.optionalKey(
            Schema.Struct({
              access_user_id: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The user that is allowed to access voicemail messages for the extension.',
                }),
              ),
              delete: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Specifies whether the user has delete permissions. The default is **false**.',
                }),
              ),
              download: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Specifies whether the user has download permissions. The default is **false**.',
                }),
              ),
              shared_id: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Unique identifier of the shared voicemail that the user can access.',
                }),
              ),
            }).annotate({
              description:
                '[Shared voicemail access](https://support.zoom.us/hc/en-us/articles/360033863991-Sharing-and-controlling-access-to-a-voicemail-inbox) assigned to user.',
            }),
          ),
        }).annotate({ description: 'Phone User Setting' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneUsersUserIdSettingsSettingType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          settingType: Schema.String,
          voice_mail: Schema.optionalKey(
            Schema.Struct({
              access_user_id: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Specify the user ID of a user with whom to share voicemail access permissions. ',
                }),
              ),
              delete: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Specifies whether the user has delete permissions. The default is **false**.',
                }),
              ),
              download: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Specifies whether the user has download permissions. The default is **false**.',
                }),
              ),
            }).annotate({ description: 'Update the voicemail setting.' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voice_mail: Schema.optionalKey(
            Schema.Struct({
              access_user_id: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The user that is allowed to access voicemail messages for the extension.',
                }),
              ),
              delete: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Specifies whether the user has delete permissions. The default is **false**.',
                }),
              ),
              download: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Specifies whether the user has download permissions. The default is **false**.',
                }),
              ),
              shared_id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Unique identifier of the voicemail that the user can access.',
                }),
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
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          settingType: Schema.String,
          shared_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPhoneUsersUserIdSettingsSettingType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          settingType: Schema.String,
          userId: Schema.String,
          voice_mail: Schema.optionalKey(
            Schema.Struct({
              access_user_id: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Specify the user ID of the user whose voicemail permissions need to be updated.',
                }),
              ),
              delete: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Specify whether the user has delete permissions. The default is **false**.',
                }),
              ),
              download: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Specify whether the user has download permissions. The default is **false**.',
                }),
              ),
              shared_id: Schema.optionalKey(
                Schema.String.annotate({ description: '\nSpecify the ID of the voicemail.' }),
              ),
            }).annotate({ description: 'Update the voicemail setting.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneUsersUserIdVoiceMails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300)).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
          status: Schema.Literals(['all', 'read', 'unread']).pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          next_page_token: Schema.optionalKey(Schema.String),
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          to: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ description: 'Start date for the query.' }),
          ),
          next_page_token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
            }),
          ),
          page_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Total number of page' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Size of each page' }),
          ),
          to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ description: 'End date.' }),
          ),
          total_records: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Total number of records',
            }),
          ),
          voice_mails: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                callee_name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Contact name of callee' }),
                ),
                callee_number: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Number of callee' }),
                ),
                callee_number_type: Schema.optionalKey(
                  Schema.String.annotate({
                    description: "Type of callee's number. 1 - internal | 2 - external",
                  }),
                ),
                caller_name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Contact name of caller' }),
                ),
                caller_number: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Number of caller ' }),
                ),
                caller_number_type: Schema.optionalKey(
                  Schema.String.annotate({
                    description: "Type of caller's number. 1 - internal | 2 - external",
                  }),
                ),
                date_time: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Date the voice mail started' }),
                ),
                download_url: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Download url of attachment' }),
                ),
                duration: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Duration of the voice mail, formatted as hh:mm:ss, for example: `06:30` for six minutes and thirty seconds.',
                  }),
                ),
                id: Schema.optionalKey(Schema.String.annotate({ description: 'Id of voice mail' })),
                status: Schema.optionalKey(
                  Schema.Literals(['read', 'unread']).annotate({
                    description: "Status of the voice mail. Can be either 'read' or 'unread'",
                  }),
                ),
              }),
            ).annotate({ description: 'Voice Mails' }),
          ),
        }).annotate({ description: 'Phone User Voice Mails' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneVoiceMailsVoicemailId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ voicemailId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
