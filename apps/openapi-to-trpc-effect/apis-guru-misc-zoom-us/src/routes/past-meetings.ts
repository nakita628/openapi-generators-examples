import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'

const t = initTRPC.create()

export const pastMeetingsRouter = t.router({
  getPastMeetingsMeetingIdFiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.Union([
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
            ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          in_meeting_files: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                download_url: Schema.optionalKey(
                  Schema.String.annotate({ description: 'URL to download the file.' }),
                ),
                file_name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Name of the file.' }),
                ),
                file_size: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Size of the file in bytes.',
                  }),
                ),
              }),
            ),
          ),
          total_records: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The total number of files found.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPastMeetingsMeetingIdInstances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.Union([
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
            ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetings: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                start_time: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'Start time' }),
                ),
                uuid: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      "Meeting UUID. Unique meeting ID. Each meeting instance will generate its own Meeting UUID (i.e., after a meeting ends, a new UUID will be generated for the next instance of the meeting). Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.\n\n",
                  }),
                ),
              }),
            ).annotate({ description: 'List of ended meeting instances.' }),
          ),
        }).annotate({ description: 'List of Meetings' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPastMeetingsMeetingIdPolls: t.procedure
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
                  Schema.String.annotate({
                    description: 'Email address of the user who submitted answers to the poll.',
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Name of the user who submitted answers to the poll. If "anonymous" option is enabled for a poll, the participant\'s polling information will be kept anonymous and the value of `name` field will be "Anonymous Attendee".',
                  }),
                ),
                question_details: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      answer: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Answer submitted by the user.' }),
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
                        Schema.String.annotate({ description: 'Question asked during the poll.' }),
                      ),
                    }),
                  ),
                ),
              }),
            ),
          ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'The start time of the meeting.' }),
          ),
          uuid: Schema.optionalKey(Schema.String.annotate({ description: 'Meeting UUID.' })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPastMeetingsMeetingUUID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ meetingUUID: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          duration: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Meeting duration.' }),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Meeting end time (GMT).' }),
          ),
          host_id: Schema.optionalKey(Schema.String.annotate({ description: 'Host ID.' })),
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
            ).annotate({ description: 'Meeting start time (GMT).' }),
          ),
          topic: Schema.optionalKey(Schema.String.annotate({ description: 'Meeting topic.' })),
          total_minutes: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Sum of meeting minutes from all participants in the meeting.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Meeting type.' }),
          ),
          user_email: Schema.optionalKey(Schema.String.annotate({ description: 'User email.' })),
          user_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'User display name.' }),
          ),
          uuid: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({ description: 'Meeting UUID.' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPastMeetingsMeetingUUIDParticipants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingUUID: Schema.String,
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
                  id: Schema.optionalKey(
                    Schema.String.check(Schema.isUUID()).annotate({
                      description:
                        'Universally unique identifier of the Participant. It is the same as the User ID of the participant if the participant joins the meeting by logging into Zoom. If the participant joins the meeting without logging in, the value of this field will be blank.',
                    }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Participant display name.' }),
                  ),
                  user_email: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Email address of the user. This field will be returned if the user logged into Zoom to join the meeting.',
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
})
