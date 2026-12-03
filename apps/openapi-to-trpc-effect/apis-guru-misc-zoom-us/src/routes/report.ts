import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'

const t = initTRPC.create()

export const reportRouter = t.router({
  getReportActivities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          next_page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          activity_logs: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                client_type: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The client interface type using which the activity was performed.',
                  }),
                ),
                email: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Email address of the user used for the activity. ',
                  }),
                ),
                ip_address: Schema.optionalKey(
                  Schema.String.annotate({ description: "The IP address of the user's device." }),
                ),
                time: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'Time during which the activity occurred. ' }),
                ),
                type: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The type of activity: <br>`Sign in`: Sign in activity by user.<br>`Sign out`: Sign out activity by user.',
                  }),
                ),
                version: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Zoom client version of the user.' }),
                ),
              }),
            ).annotate({ description: 'Array of activity logs.' }),
          ),
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Start date from which you want the activity logs report to be generated.',
            }),
          ),
          next_page_token: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Next page token is used to paginate through large result sets.',
            }),
          ),
          page_size: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The number of records returned within a single API call.',
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.annotate({
              description: 'End date until which you want the activity logs report to be generated',
            }),
          ),
        }).annotate({ description: 'Report object' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportCloudRecording: t.procedure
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
              ).annotate({ description: 'Start date for this report' }),
            ),
            to: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ).annotate({ description: 'End date for this report' }),
            ),
          }).fields,
          ...Schema.Struct({
            cloud_recording_storage: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  date: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ description: 'Date of the usage' }),
                  ),
                  free_usage: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Free storage' }),
                  ),
                  plan_usage: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Paid storage' }),
                  ),
                  usage: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Storage used on the date' }),
                  ),
                }),
              ).annotate({ description: 'Array of cloud usage objects' }),
            ),
          }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportDaily: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          month: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dates: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                date: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ).annotate({ description: 'Date for this object.' }),
                ),
                meeting_minutes: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of meeting minutes on this date.',
                  }),
                ),
                meetings: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of meetings on this date.',
                  }),
                ),
                new_users: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of new users on this date.',
                  }),
                ),
                participants: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of participants on this date.',
                  }),
                ),
              }),
            ).annotate({ description: 'Array of date objects.' }),
          ),
          month: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Month for this report.' }),
          ),
          year: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Year for this report.' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportMeetingsMeetingId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ meetingId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_keys: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                key: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 64, {
                      expected: 'a string of at most 64 characters',
                    }),
                  ).annotate({ description: 'Custom key associated with the user.' }),
                ),
                value: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 256, {
                      expected: 'a string of at most 256 characters',
                    }),
                  ).annotate({ description: 'Value of the custom key associated with the user.' }),
                ),
              }),
            )
              .check(Schema.isMaxLength(10))
              .annotate({ description: 'Custom keys and values assigned to the meeting.' }),
          ),
          dept: Schema.optionalKey(
            Schema.String.annotate({ description: 'Department of the host.' }),
          ),
          duration: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Meeting duration.' }),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Meeting end time.' }),
          ),
          id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
              }),
          ),
          participants_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of meeting participants.',
            }),
          ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Meeting start time.' }),
          ),
          topic: Schema.optionalKey(Schema.String.annotate({ description: 'Meeting topic.' })),
          total_minutes: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Number of meeting minutes. This represents the total amount of meeting minutes attended by each participant including the host, for meetings hosted by the user. For instance if there were one host(named A) and one participant(named B) in a meeting, the value of total_minutes would be calculated as below:\n\n**total_minutes** = Total Meeting Attendance Minutes of A + Total Meeting Attendance Minutes of B',
            }),
          ),
          tracking_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                field: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Tracking fields type.' }),
                ),
                value: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Tracking fields value.' }),
                ),
              }),
            ).annotate({ description: 'Tracking fields.' }),
          ),
          type: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Meeting type.' }),
          ),
          user_email: Schema.optionalKey(Schema.String.annotate({ description: 'User email.' })),
          user_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'User display name.' }),
          ),
          uuid: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                "Meeting UUID. Each meeting instance will generate its own UUID(i.e., after a meeting ends, a new UUID will be generated for the next instance of the meeting). Please double encode your UUID when using it for API calls if the UUID begins with a '/' or contains '//' in it.",
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportMeetingsMeetingIdParticipants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.String,
          page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300)).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
          next_page_token: Schema.optionalKey(Schema.String),
          include_fields: Schema.optionalKey(Schema.Literal('registrant_id')),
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
            page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300))
              .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
              .annotate({
                description: 'The number of records returned within a single API call.',
              }),
            total_records: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The number of all records available across pages.',
              }),
            ),
          }).annotate({ description: 'Pagination object.' }).fields,
          ...Schema.Struct({
            participants: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  customer_key: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 15, {
                        expected: 'a string of at most 15 characters',
                      }),
                    ).annotate({
                      description:
                        'Another identifier for the participant. Can be a number or characters, maximum length of 15 characters. ',
                    }),
                  ),
                  duration: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Participant duration.',
                    }),
                  ),
                  failover: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Indicates if failover happened during the meeting.',
                    }),
                  ),
                  id: Schema.optionalKey(
                    Schema.String.check(Schema.isUUID()).annotate({
                      description:
                        'Universally unique identifier of the Participant. It is the same as the User ID of the participant if the participant joins the meeting by logging into Zoom. If the participant joins the meeting without logging in, the value of this field will be blank..',
                    }),
                  ),
                  join_time: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ description: 'Participant join time.' }),
                  ),
                  leave_time: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ description: 'Participant leave time.' }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Participant display name.' }),
                  ),
                  registrant_id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Unique identifier of the registrant. This field is only returned if you entered "registrant_id" as the value of `include_fields` query parameter.',
                    }),
                  ),
                  user_email: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Participant email.' }),
                  ),
                  user_id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Participant ID. This is a unique ID assigned to the participant joining a meeting and is valid for that meeting only.',
                    }),
                  ),
                }),
              ).annotate({ description: 'Array of meeting participant objects.' }),
            ),
          }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportMeetingsMeetingIdPolls: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ meetingId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
              }),
          ),
          questions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                email: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Participant email.' }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Participant display name.<br> If "anonymous" option is enabled for a [poll](https://support.zoom.us/hc/en-us/articles/213756303-Polling-for-Meet), the participant\'s polling information will be kept anonymous and the value of `name` field will be "Anonymous Attendee".',
                  }),
                ),
                question_details: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      answer: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Given answer.' }),
                      ),
                      date_time: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ).annotate({
                          description:
                            'Date and time at which the answer to the poll was submitted.',
                        }),
                      ),
                      polling_id: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Unique identifier of the poll.' }),
                      ),
                      question: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Asked question.' }),
                      ),
                    }),
                  ).annotate({ description: 'Array of questions from user.' }),
                ),
              }),
            ).annotate({ description: 'Array of meeting question objects.' }),
          ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Meeting start time.' }),
          ),
          uuid: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                "Meeting UUID. Each meeting instance will generate its own UUID(i.e., after a meeting ends, a new UUID will be generated for the next instance of the meeting). Please double encode your UUID when using it for API calls if the UUID begins with a '/' or contains '//' in it.",
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportOperationlogs: t.procedure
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
          category_type: Schema.optionalKey(
            Schema.Literals([
              'all',
              'user',
              'user_settings',
              'account',
              'billing',
              'im',
              'recording',
              'phone_contacts',
              'webinar',
              'sub_account',
              'role',
              'zoom_rooms',
            ]),
          ),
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
                  action: Schema.optionalKey(Schema.String.annotate({ description: 'Action' })),
                  category_type: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Category type' }),
                  ),
                  operation_detail: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Operation detail' }),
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
  getReportTelephone: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(Schema.Literals([1, 3])),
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
            from: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ).annotate({ description: 'Start date for this report.' }),
            ),
            next_page_token: Schema.Number.check(Schema.isInt())
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({ description: 'The page number of the current results.' }),
            page_count: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The number of pages returned for the request made.',
              }),
            ),
            page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300))
              .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
              .annotate({ description: 'The number of records returned with a single API call.' }),
            to: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ).annotate({ description: 'End date for this report.' }),
            ),
            total_records: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The total number of all the records available across pages.',
              }),
            ),
          }).fields,
          ...Schema.Struct({
            telephony_usage: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  call_in_number: Schema.optionalKey(
                    Schema.String.annotate({ description: "Caller's call-in number." }),
                  ),
                  country_name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Country name.' }),
                  ),
                  dept: Schema.optionalKey(
                    Schema.String.annotate({ description: 'User department.' }),
                  ),
                  duration: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Call leg duration',
                    }),
                  ),
                  end_time: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ description: 'Call leg end time' }),
                  ),
                  host_email: Schema.optionalKey(
                    Schema.String.annotate({ description: 'User email.' }),
                  ),
                  host_id: Schema.optionalKey(
                    Schema.String.annotate({ description: 'The user ID of the meeting host.' }),
                  ),
                  host_name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'User display name.' }),
                  ),
                  meeting_id: Schema.optionalKey(
                    Schema.Union([
                      Schema.BigInt,
                      Schema.Number.check(Schema.isInt()),
                      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                    ])
                      .pipe(
                        Schema.decodeTo(
                          Schema.BigInt,
                          SchemaTransformation.transform({
                            decode: (input) => BigInt(input),
                            encode: (output) => output,
                          }),
                        ),
                      )
                      .check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                      )
                      .annotate({
                        description:
                          '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
                      }),
                  ),
                  meeting_type: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Meeting type.' }),
                  ),
                  phone_number: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Toll-free telephone number. ' }),
                  ),
                  rate: Schema.optionalKey(
                    Schema.Number.annotate({ description: 'Calling rate for the telephone call.' }),
                  ),
                  signaled_number: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The number that is signaled to Zoom. ',
                    }),
                  ),
                  start_time: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ description: 'Call leg start time' }),
                  ),
                  total: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'Total cost (USD) for Call Out. Calculated as plan rate by duration.',
                    }),
                  ),
                  type: Schema.optionalKey(
                    Schema.Literals([
                      'toll-free',
                      'call-out',
                      'call-in',
                      'US toll-number',
                      'global toll-number',
                      'premium',
                      'premium call-in',
                    ]).annotate({ description: 'Call type.' }),
                  ),
                  uuid: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Meeting UUID.' }),
                  ),
                }),
              ).annotate({ description: 'Array of telephony objects.' }),
            ),
          }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(Schema.Literals(['active', 'inactive'])),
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
            from: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ).annotate({ description: 'Start date for this report.' }),
            ),
            next_page_token: Schema.optionalKey(Schema.String),
            page_count: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The number of pages returned for the request made.',
              }),
            ),
            page_number: Schema.Number.check(Schema.isInt())
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({ description: 'The page number of the current results.' }),
            page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300))
              .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
              .annotate({ description: 'The number of records returned with a single API call.' }),
            to: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ).annotate({ description: 'End date for this report.' }),
            ),
            total_records: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The total number of all the records available across pages.',
              }),
            ),
          }).fields,
          ...Schema.Struct({
            total_meeting_minutes: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Number of meeting minutes for this range.',
              }),
            ),
            total_meetings: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Number of meetings for this range.',
              }),
            ),
            total_participants: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Number of participants for this range.',
              }),
            ),
            users: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  custom_attributes: Schema.optionalKey(
                    Schema.Struct({
                      key: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Identifier for the custom attribute.',
                        }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Name of the custom attribute.' }),
                      ),
                      value: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Value of the custom attribute.' }),
                      ),
                    }).annotate({
                      description: 'Custom attribute(s) that have been assigned to the user.',
                    }),
                  ),
                  dept: Schema.optionalKey(
                    Schema.String.annotate({ description: 'User department.' }),
                  ),
                  email: Schema.optionalKey(Schema.String.annotate({ description: 'User email.' })),
                  id: Schema.optionalKey(
                    Schema.String.check(Schema.isUUID()).annotate({ description: 'User ID.' }),
                  ),
                  meeting_minutes: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Number of meeting minutes for user.',
                    }),
                  ),
                  meetings: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Number of meetings for user.',
                    }),
                  ),
                  participants: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Number of participants in meetings for user.',
                    }),
                  ),
                  type: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({ description: 'User type.' }),
                  ),
                  user_name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'User display name.' }),
                  ),
                }),
              ).annotate({ description: 'Array of user objects.' }),
            ),
          }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportUsersUserIdMeetings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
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
          type: Schema.Literals(['past', 'pastOne']).pipe(
            Schema.withDecodingDefault(Effect.succeed('past')),
          ),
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
            from: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ).annotate({ description: 'Start date for this report.' }),
            ),
            meetings: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  custom_keys: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        key: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 64, {
                              expected: 'a string of at most 64 characters',
                            }),
                          ).annotate({ description: 'Custom key associated with the user.' }),
                        ),
                        value: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 256, {
                              expected: 'a string of at most 256 characters',
                            }),
                          ).annotate({
                            description: 'Value of the custom key associated with the user.',
                          }),
                        ),
                      }),
                    )
                      .check(Schema.isMaxLength(10))
                      .annotate({ description: 'Custom keys and values assigned to the meeting.' }),
                  ),
                  duration: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Meeting duration.',
                    }),
                  ),
                  end_time: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ description: 'Meeting end time.' }),
                  ),
                  id: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-):            Unique identifier of the meeting in "**long**" format(represented as int64\ndata type in JSON), also known as the meeting number.\n',
                    }),
                  ),
                  participants_count: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Number of meeting participants.',
                    }),
                  ),
                  source: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Indicates whether the meeting was created directly through Zoom or through an API request.',
                    }),
                  ),
                  start_time: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ description: 'Meeting start time.' }),
                  ),
                  topic: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Meeting topic.' }),
                  ),
                  total_minutes: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Sum of meeting minutes from all participants in the meeting.',
                    }),
                  ),
                  type: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        '\nMeeting Type:<br> `1` - Instant Meeting<br> `2` - Scheduled Meeting<br> `3` - Recurring Meeting with no fixed time.<br>\n`4` - This value is returned if the meeting was started using a Personal Meeting ID. <br>\n`8` - Recurring Meeting with a fixed time. ',
                    }),
                  ),
                  user_email: Schema.optionalKey(
                    Schema.String.annotate({ description: 'User email.' }),
                  ),
                  user_name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'User display name.' }),
                  ),
                  uuid: Schema.optionalKey(
                    Schema.String.check(Schema.isUUID()).annotate({
                      description:
                        "Meeting UUID. Each meeting instance will generate its own UUID(i.e., after a meeting ends, a new UUID will be generated for the next instance of the meeting). Please double encode your UUID when using it for API calls if the UUID begins with a '/' or contains '//' in it.",
                    }),
                  ),
                }),
              ).annotate({ description: 'Array of meeting objects.' }),
            ),
            next_page_token: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
              }),
            ),
            to: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ).annotate({ description: 'End date for this report.' }),
            ),
          }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportWebinarsWebinarId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ webinarId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_keys: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                key: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 64, {
                      expected: 'a string of at most 64 characters',
                    }),
                  ).annotate({ description: 'Custom key associated with the user.' }),
                ),
                value: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 256, {
                      expected: 'a string of at most 256 characters',
                    }),
                  ).annotate({ description: 'Value of the custom key associated with the user.' }),
                ),
              }),
            )
              .check(Schema.isMaxLength(10))
              .annotate({ description: 'Custom keys and values assigned to the meeting.' }),
          ),
          dept: Schema.optionalKey(
            Schema.String.annotate({ description: 'Department of the host.' }),
          ),
          duration: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Meeting duration.' }),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Meeting end time.' }),
          ),
          id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
              }),
          ),
          participants_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of meeting participants.',
            }),
          ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Meeting start time.' }),
          ),
          topic: Schema.optionalKey(Schema.String.annotate({ description: 'Meeting topic.' })),
          total_minutes: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Number of Webinar minutes. This represents the total amount of Webinar minutes attended by each participant including the host, for a Webinar hosted by the user. For instance if there were one host(named A) and one participant(named B) in a Webinar, the value of total_minutes would be calculated as below:\n\n**total_minutes** = Total Webinar Attendance Minutes of A + Total Webinar Attendance Minutes of B',
            }),
          ),
          tracking_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                field: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Tracking fields type.' }),
                ),
                value: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Tracking fields value.' }),
                ),
              }),
            ).annotate({ description: 'Tracking fields.' }),
          ),
          type: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Meeting type.' }),
          ),
          user_email: Schema.optionalKey(Schema.String.annotate({ description: 'User email.' })),
          user_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'User display name.' }),
          ),
          uuid: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                "Webinar UUID. Each webinar instance will generate its own UUID(i.e., after a meeting ends, a new UUID will be generated when the next instance of the webinar starts). Double encode the UUID when using it for API calls if the UUID begins with a '/' or contains '//' in it.",
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportWebinarsWebinarIdParticipants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webinarId: Schema.String,
          page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300)).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
          next_page_token: Schema.optionalKey(Schema.String),
          include_fields: Schema.optionalKey(Schema.Literal('registrant_id')),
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
            page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300))
              .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
              .annotate({
                description: 'The number of records returned within a single API call.',
              }),
            total_records: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The number of all records available across pages.',
              }),
            ),
          }).annotate({ description: 'Pagination object.' }).fields,
          ...Schema.Struct({
            participants: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  customer_key: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 15, {
                        expected: 'a string of at most 15 characters',
                      }),
                    ).annotate({
                      description:
                        'Another identifier for the participant. Can be a number or characters, maximum length of 15 characters. ',
                    }),
                  ),
                  duration: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Participant duration.',
                    }),
                  ),
                  failover: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Indicates if failover happened during the webinar.',
                    }),
                  ),
                  id: Schema.optionalKey(
                    Schema.String.check(Schema.isUUID()).annotate({
                      description:
                        'Universally unique identifier of the Participant. It is the same as the User ID of the participant if the participant joins the meeting by logging into Zoom. If the participant joins the meeting without logging in, the value of this field will be blank.',
                    }),
                  ),
                  join_time: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ description: 'Participant join time.' }),
                  ),
                  leave_time: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ description: 'Participant leave time.' }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Participant display name.' }),
                  ),
                  user_email: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Participant email.' }),
                  ),
                  user_id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Participant ID. This is a unique ID assigned to the participant joining the webinar and is valid for that webinar only.',
                    }),
                  ),
                }),
              ).annotate({ description: 'Array of webinar participant objects.' }),
            ),
          }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportWebinarsWebinarIdPolls: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ webinarId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
              }),
          ),
          questions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                email: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Participant email.' }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Participant display name.<br><br> If the poll was created as an anonymous poll, participant\'s information will remain anonymous and the value of the `name` field will be "Anonymous Attendee".',
                  }),
                ),
                question_details: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      answer: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Given answer.' }),
                      ),
                      date_time: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ).annotate({
                          description:
                            'Date and time at which the answer to the poll was submitted.',
                        }),
                      ),
                      polling_id: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Unique identifier of the poll.' }),
                      ),
                      question: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Asked question.' }),
                      ),
                    }),
                  ).annotate({ description: 'Array of questions from user.' }),
                ),
              }),
            ).annotate({ description: 'Array of webinar question objects.' }),
          ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Webinar start time.' }),
          ),
          uuid: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                "Webinar UUID. Each webinar instance will generate its own UUID(i.e., after a Webinar ends, a new UUID will be generated for the next instance of the Webinar). Please double encode your UUID when using it for API calls if the UUID begins with a '/' or contains '//' in it.",
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportWebinarsWebinarIdQa: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ webinarId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
              }),
          ),
          questions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                email: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Participant email.' }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Participant display name.<br> \n\nIf anonymous [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Getting-Started-with-Question-Answer) option is enabled and if a participant submits the Q&A without providing their name, the value of the `name` field will be "Anonymous Attendee".',
                  }),
                ),
                question_details: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      answer: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Given answer.' }),
                      ),
                      question: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Asked question.' }),
                      ),
                    }),
                  ).annotate({ description: 'Array of questions from user.' }),
                ),
              }),
            ).annotate({ description: 'Array of webinar question objects.' }),
          ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Webinar start time.' }),
          ),
          uuid: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                "Webinar UUID. Each Webinar instance will generate its own UUID(i.e., after a Webinar ends, a new UUID will be generated for the next instance of the Webinar). Please double encode your UUID when using it for API calls if the UUID begins with a '/' or contains '//' in it.",
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
