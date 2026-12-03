import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'

const t = initTRPC.create()

export const pastWebinarsRouter = t.router({
  getPastWebinarsWebinarUUIDAbsentees: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          occurrence_id: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300)).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
          next_page_token: Schema.optionalKey(Schema.String),
          WebinarUUID: Schema.String,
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
            registrants: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  ...Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Registrant ID.' }),
                    ),
                  }).fields,
                  ...Schema.Struct({
                    address: Schema.optionalKey(
                      Schema.String.annotate({ description: "Registrant's address." }),
                    ),
                    city: Schema.optionalKey(
                      Schema.String.annotate({ description: "Registrant's city." }),
                    ),
                    comments: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'A field that allows registrants to provide any questions or comments that they might have.',
                      }),
                    ),
                    country: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
                      }),
                    ),
                    custom_questions: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          title: Schema.optionalKey(Schema.String),
                          value: Schema.optionalKey(Schema.String),
                        }).annotate({ description: 'Custom Question.' }),
                      ).annotate({ description: 'Custom questions.' }),
                    ),
                    email: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 128, {
                        expected: 'a string of at most 128 characters',
                      }),
                    ).annotate({ description: 'A valid email address of the registrant.' }),
                    first_name: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 64, {
                        expected: 'a string of at most 64 characters',
                      }),
                    ).annotate({ description: "Registrant's first name." }),
                    industry: Schema.optionalKey(
                      Schema.String.annotate({ description: "Registrant's Industry." }),
                    ),
                    job_title: Schema.optionalKey(
                      Schema.String.annotate({ description: "Registrant's job title." }),
                    ),
                    last_name: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 64, {
                          expected: 'a string of at most 64 characters',
                        }),
                      ).annotate({ description: "Registrant's last name." }),
                    ),
                    no_of_employees: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
                      }),
                    ),
                    org: Schema.optionalKey(
                      Schema.String.annotate({ description: "Registrant's Organization." }),
                    ),
                    phone: Schema.optionalKey(
                      Schema.String.annotate({ description: "Registrant's Phone number." }),
                    ),
                    purchasing_time_frame: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
                      }),
                    ),
                    role_in_purchase_process: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
                      }),
                    ),
                    state: Schema.optionalKey(
                      Schema.String.annotate({ description: "Registrant's State/Province." }),
                    ),
                    zip: Schema.optionalKey(
                      Schema.String.annotate({ description: "Registrant's Zip/Postal Code." }),
                    ),
                  })
                    .annotate({ description: 'Registrant base object.' })
                    .annotate({ description: ' Registrant.' }).fields,
                  ...Schema.Struct({
                    create_time: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'The time at which the registrant registered.' }),
                    ),
                    join_url: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The URL using which an approved registrant can join the webinar.',
                      }),
                    ),
                    status: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          "The status of the registrant's registration. <br> `approved`: User has been successfully approved for the webinar.<br> `pending`:  The registration is still pending.<br> `denied`: User has been denied from joining the webinar.",
                      }),
                    ),
                  }).fields,
                }),
              ).annotate({ description: 'List of registrant objects.' }),
            ),
          }).fields,
        })
          .annotate({ description: 'List of users.' })
          .annotate({ description: 'List of users.' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPastWebinarsWebinarIdFiles: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ webinarId: Schema.String })))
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
  getPastWebinarsWebinarIdInstances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webinarId: Schema.Union([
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
          webinars: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                start_time: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'Start time.' }),
                ),
                uuid: Schema.optionalKey(Schema.String.annotate({ description: 'Webinar UUID.' })),
              }),
            ).annotate({ description: 'List of ended webinar instances.' }),
          ),
        }).annotate({ description: 'List of webinars.' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPastWebinarsWebinarIdParticipants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webinarId: Schema.String,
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
          page_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of pages returned for this request.',
            }),
          ),
          page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300))
            .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
            .annotate({
              description: 'The total number of records returned from a single API call.',
            }),
          participants: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Unique identifier of the participant.' }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Name of the participant.' }),
                ),
                user_email: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                  ).annotate({ description: 'Email address of the participant.' }),
                ),
              }),
            ),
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
  getPastWebinarsWebinarIdPolls: t.procedure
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
            ).annotate({ description: 'The start time of the Webinar.' }),
          ),
          uuid: Schema.optionalKey(Schema.String.annotate({ description: 'Webinar UUID.' })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPastWebinarsWebinarIdQa: t.procedure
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
                  Schema.String.annotate({ description: 'Email address of the user.' }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Name of the user. If "anonymous" option is enabled for the Q&A, the participant\'s  information will be kept anonymous and the value of `name` field will be "Anonymous Attendee".',
                  }),
                ),
                question_details: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      answer: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Answer submitted for the question.',
                        }),
                      ),
                      question: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Question asked during the Q&A.' }),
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
            ).annotate({ description: 'The start time of the Webinar.' }),
          ),
          uuid: Schema.optionalKey(Schema.String.annotate({ description: 'Webinar UUID.' })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
