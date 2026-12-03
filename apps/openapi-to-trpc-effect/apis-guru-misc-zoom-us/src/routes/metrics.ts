import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'

const t = initTRPC.create()

export const metricsRouter = t.router({
  getMetricsClientFeedback: t.procedure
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
          client_feedbacks: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                feedback_id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Feedback Id' }),
                ),
                feedback_name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Feedback Name' }),
                ),
                participants_count: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'The number of participants that upvoted the feedback.',
                  }),
                ),
              }),
            ),
          ),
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
          total_records: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of all records available across pages',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsClientFeedbackFeedbackId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          feedbackId: Schema.String,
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
          page_size: Schema.Number.check(Schema.isInt()).pipe(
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
            client_feedback_details: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  email: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Email address of the participant.' }),
                  ),
                  meeting_id: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Meeting ID' }),
                  ),
                  participant_name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Participant Name' }),
                  ),
                  time: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({
                      description: 'Time at which the feedback was submitted by the participant.',
                    }),
                  ),
                }),
              ),
            ),
          }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsClientSatisfaction: t.procedure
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
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_satisfaction: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                date: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ).annotate({ description: 'Date of the report.' }),
                ),
                good_count: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'The total number of "thumbs up" received for this meeting.',
                  }),
                ),
                none_count: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      "The total number of attendees who didn't submit any response (neither thumbs up nor thumbs down).",
                  }),
                ),
                not_good_count: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'The total number of "thumbs down" received for this meeting.',
                  }),
                ),
                satisfaction_percent: Schema.optionalKey(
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
                        'Satisfaction Percentage.\nThe satisfaction percentage is calculated as `(good_count + none_count)` / `total_count`.',
                    }),
                ),
              }),
            ),
          ),
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ description: "Start date for this report in 'yyyy-mm-dd' format." }),
          ),
          to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ description: "End date for this report in 'yyyy-mm-dd' format." }),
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
  getMetricsCrc: t.procedure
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
              ).annotate({ description: 'Start date for this report.' }),
            ),
            to: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ).annotate({ description: 'End date for this report.' }),
            ),
          }).fields,
          ...Schema.Struct({
            crc_ports_usage: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  crc_ports_hour_usage: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        hour: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Hour in the day, during which the CRC was used. For example if the CRC was used at 11 pm, the value of this field will be 23.',
                          }),
                        ),
                        max_usage: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description:
                              'The maximum number of concurrent ports that are being used in that hour.',
                          }),
                        ),
                        total_usage: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'The total number of H.323/SIP connections in that hour.',
                          }),
                        ),
                      }),
                    ),
                  ),
                  date_time: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ description: 'The date and time of the port usage.' }),
                  ),
                }),
              ),
            ),
          }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsIm: t.procedure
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
            to: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ).annotate({ description: 'End date for this report.' }),
            ),
          }).fields,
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
            users: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  calls_receive: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Total number of instant meeting calls received by the user.',
                    }),
                  ),
                  calls_send: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Total number of instant meeting calls made by the user.',
                    }),
                  ),
                  email: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                    ).annotate({ description: 'User email.' }),
                  ),
                  emoji_receive: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Total number of emojis received by the user.',
                    }),
                  ),
                  emoji_send: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Total number of emojis sent by the user.',
                    }),
                  ),
                  files_receive: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Total number of files received by the user.',
                    }),
                  ),
                  files_send: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Total number of files sent by the user.',
                    }),
                  ),
                  group_receive: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Total number of messages received by the user in channels.',
                    }),
                  ),
                  group_send: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Total number of messages sent by the user in channels.',
                    }),
                  ),
                  images_receive: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Total number of images received by the user.',
                    }),
                  ),
                  images_send: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Total number of images sent by the user.',
                    }),
                  ),
                  total_receive: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Total number of messages received by the user.',
                    }),
                  ),
                  total_send: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Total number of messages sent by the user.',
                    }),
                  ),
                  user_id: Schema.optionalKey(Schema.String.annotate({ description: 'User ID.' })),
                  user_name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'User display name.' }),
                  ),
                  videos_receive: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Total number of video files received by the user. ',
                    }),
                  ),
                  videos_send: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Total number of video files sent by the user.',
                    }),
                  ),
                  voice_receive: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Total number of voice files received by the user.',
                    }),
                  ),
                  voice_send: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Total number of voice files sent by the user.',
                    }),
                  ),
                }),
              ),
            ),
          }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsIssuesZoomrooms: t.procedure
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
            total_records: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The number of all records available across pages',
              }),
            ),
          }).fields,
          ...Schema.Struct({
            zoom_rooms: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(Schema.String.annotate({ description: 'Zoom Room ID' })),
                  issues_count: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Issue Count of Zoom Room',
                    }),
                  ),
                  room_name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Zoom Room Name' }),
                  ),
                }),
              ),
            ),
          }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsIssuesZoomroomsZoomroomId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          zoomroomId: Schema.String,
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
            issue_details: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  issue: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Zoom Room Issue Detail.<br> The value of the this field could be one of the following:<br>\n* `Room Controller disconnected`<br>\n* `Room Controller connected`\n* `Selected camera has disconnected`\n* `Selected camera is reconnected`\n* `Selected microphone has disconnected`\n* `Selected microphone is reconnected`\n* `Selected speaker has disconnected`\n* `Selected speaker is reconnected`\n* `Zoom room is offline`\n* `Zoom room is online`\n* `High CPU usage is detected`\n* `Low bandwidth network is detected`\n* `{name} battery is low`\n* `{name} battery is normal`\n* `{name} disconnected`\n* `{name} connected`\n* `{name} is not charging`\n\nPossible values for {name}: <br>\n* Zoom Rooms Computer \n* Controller\n* Scheduling Display',
                    }),
                  ),
                  time: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ description: 'Time at which the issue was encountered.' }),
                  ),
                }),
              ),
            ),
          }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsMeetings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['past', 'pastOne', 'live']).pipe(
            Schema.withDecodingDefault(Effect.succeed('live')),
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
          page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300)).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
          next_page_token: Schema.optionalKey(Schema.String),
          include_fields: Schema.optionalKey(Schema.Literal('tracking_fields')),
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
              ).annotate({ description: "Start date for this report in 'yyyy-mm-dd' format." }),
            ),
            to: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ).annotate({ description: "End date for this report in 'yyyy-mm-dd' format." }),
            ),
          }).fields,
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
                          ).annotate({ description: 'Custom key associated with the meeting.' }),
                        ),
                        value: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 256, {
                              expected: 'a string of at most 256 characters',
                            }),
                          ).annotate({
                            description: 'Value of the custom key associated with the meeting.',
                          }),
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
                    Schema.String.annotate({
                      description:
                        'Meeting duration. Formatted as hh:mm:ss, for example: `16:08` for 16 minutes and 8 seconds.',
                    }),
                  ),
                  email: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Email address of the host.' }),
                  ),
                  end_time: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ description: 'Meeting end time.' }),
                  ),
                  has_3rd_party_audio: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Indicates whether or not [third party audio](https://support.zoom.us/hc/en-us/articles/202470795-3rd-Party-Audio-Conference) was used in the meeting.',
                    }),
                  ),
                  has_pstn: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Indicates whether or not the PSTN was used in the meeting.',
                    }),
                  ),
                  has_recording: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Indicates whether or not the recording feature was used in the meeting. ',
                    }),
                  ),
                  has_screen_share: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Indicates whether or not screenshare feature was used in the meeting.',
                    }),
                  ),
                  has_sip: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Indicates whether or not someone joined the meeting using SIP.',
                    }),
                  ),
                  has_video: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Indicates whether or not video was used in the meeting.',
                    }),
                  ),
                  has_voip: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Indicates whether or not VoIP was used in the meeting.',
                    }),
                  ),
                  host: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Host display name.' }),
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
                  in_room_participants: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The number of Zoom Room participants in the meeting.',
                    }),
                  ),
                  participants: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Meeting participant count.',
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
                  tracking_fields: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        field: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 64, {
                              expected: 'a string of at most 64 characters',
                            }),
                          ).annotate({ description: 'Label of the tracking field.' }),
                        ),
                        value: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 256, {
                              expected: 'a string of at most 256 characters',
                            }),
                          ).annotate({ description: 'Value of the tracking field.' }),
                        ),
                      }),
                    ).annotate({
                      description: 'Tracking fields and values assigned to the meeting.',
                    }),
                  ),
                  user_type: Schema.optionalKey(
                    Schema.String.annotate({ description: 'License type of the user.' }),
                  ),
                  uuid: Schema.optionalKey(
                    Schema.String.check(Schema.isUUID()).annotate({
                      description:
                        "Meeting UUID. Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.",
                    }),
                  ),
                }).annotate({ description: 'Meeting metric details.' }),
              ).annotate({ description: 'Array of meeting objects.' }),
            ),
          }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsMeetingsMeetingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.String,
          type: Schema.Literals(['past', 'pastOne', 'live']).pipe(
            Schema.withDecodingDefault(Effect.succeed('live')),
          ),
        }),
      ),
    )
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
                  ).annotate({ description: 'Custom key associated with the meetinh.' }),
                ),
                value: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 256, {
                      expected: 'a string of at most 256 characters',
                    }),
                  ).annotate({
                    description: 'Value of the custom key associated with the meeting.',
                  }),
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
            Schema.String.annotate({ description: 'Meeting duration.' }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({ description: 'Email address of the host.' }),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Meeting end time.' }),
          ),
          has_3rd_party_audio: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates whether or not [third party audio](https://support.zoom.us/hc/en-us/articles/202470795-3rd-Party-Audio-Conference) was used in the meeting.',
            }),
          ),
          has_pstn: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether or not the PSTN was used in the meeting.',
            }),
          ),
          has_recording: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates whether or not the recording feature was used in the meeting. ',
            }),
          ),
          has_screen_share: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether or not screenshare feature was used in the meeting.',
            }),
          ),
          has_sip: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether or not someone joined the meeting using SIP.',
            }),
          ),
          has_video: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether or not video was used in the meeting.',
            }),
          ),
          has_voip: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether or not VoIP was used in the meeting.',
            }),
          ),
          host: Schema.optionalKey(Schema.String.annotate({ description: 'Host display name.' })),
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
          in_room_participants: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of Zoom Room participants in the meeting.',
            }),
          ),
          participants: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Meeting participant count.',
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
          user_type: Schema.optionalKey(
            Schema.String.annotate({ description: 'License type of the user.' }),
          ),
          uuid: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                "Meeting UUID. Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.",
            }),
          ),
        }).annotate({ description: 'Meeting metric details.' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsMeetingsMeetingIdParticipants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.String,
          type: Schema.Literals(['past', 'pastOne', 'live']).pipe(
            Schema.withDecodingDefault(Effect.succeed('live')),
          ),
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
                  audio_quality: Schema.optionalKey(
                    Schema.Literals([' ', 'good', 'fair', 'poor', 'bad']).annotate({
                      description: 'Audio quality of the participant.',
                    }),
                  ),
                  camera: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The type of camera used by participant during the meeting.',
                    }),
                  ),
                  connection_type: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Participant connection type.' }),
                  ),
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
                  data_center: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "Data Center where participant's meeting data is stored.",
                    }),
                  ),
                  device: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The type of device using which the participant joined the meeting. The possible values for this field are:\n* `Phone`: Participant joined via PSTN.\n* `H.323/SIP`: Participant joined via an H.323 or SIP device.\n* `Windows`: Participant joined via VoIP using a Windows device.\n* `Mac`: Participant joined via VoIP using a Mac device.\n* `iOS`: Participant joined via VoIP using an iOS device.\n* `Android`: Participant joined via VoIP using an Android device.',
                    }),
                  ),
                  domain: Schema.optionalKey(
                    Schema.String.annotate({ description: "Participant's PC domain." }),
                  ),
                  email: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                    ).annotate({ description: 'Email address of the participant.' }),
                  ),
                  harddisk_id: Schema.optionalKey(
                    Schema.String.annotate({ description: "Participant's hard disk ID." }),
                  ),
                  id: Schema.optionalKey(
                    Schema.String.check(Schema.isUUID()).annotate({
                      description:
                        'Universally unique identifier of the Participant. It is the same as the User ID of the participant if the participant joins the meeting by logging into Zoom. If the participant joins the meeting without logging in, the value of this field will be blank.',
                    }),
                  ),
                  in_room_participants: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The number of participants who joined via Zoom Room.',
                    }),
                  ),
                  ip_address: Schema.optionalKey(
                    Schema.String.annotate({ description: "Participant's IP address." }),
                  ),
                  join_time: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({
                      description: 'The time at which participant joined the meeting.',
                    }),
                  ),
                  leave_reason: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Possible reasons for why participant left the meeting.',
                    }),
                  ),
                  leave_time: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({
                      description:
                        'The time at which a participant left the meeting. For live meetings, this field will only be returned if a participant has left the ongoing meeting.',
                    }),
                  ),
                  location: Schema.optionalKey(
                    Schema.String.annotate({ description: "Participant's location." }),
                  ),
                  mac_addr: Schema.optionalKey(
                    Schema.String.annotate({ description: "Participant's MAC address." }),
                  ),
                  microphone: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The type of Microphone that participant used during the meeting.',
                    }),
                  ),
                  network_type: Schema.optionalKey(
                    Schema.Literals([
                      'Wired',
                      'Wifi',
                      'PPP',
                      'Cellular (3G and 4G)',
                      'Others',
                    ]).annotate({ description: "Participant's network type." }),
                  ),
                  pc_name: Schema.optionalKey(
                    Schema.String.annotate({ description: "Name of Participant's PC." }),
                  ),
                  recording: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Indicates whether or not recording was used during the meeting.',
                    }),
                  ),
                  registrant_id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Unique identifier of the registrant. This field is only returned if you entered "registrant_id" as the value of `include_fields` query parameter. This is not supported for `live` meeting types.',
                    }),
                  ),
                  screen_share_quality: Schema.optionalKey(
                    Schema.Literals([' ', 'good', 'fair', 'poor', 'bad']).annotate({
                      description: 'Screen share quality of the participant.',
                    }),
                  ),
                  share_application: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Indicates whether or not a user selected to share an iPhone/iPad app during the screenshare. ',
                    }),
                  ),
                  share_desktop: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Indicates whether or not a user selected to share their desktop during the screenshare. ',
                    }),
                  ),
                  share_whiteboard: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Indicates whether or not a user selected to share their whiteboard during the screenshare. ',
                    }),
                  ),
                  speaker: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The type of speaker participant used during the meeting.',
                    }),
                  ),
                  status: Schema.optionalKey(
                    Schema.Literals(['in_meeting', 'in_waiting_room']).annotate({
                      description:
                        'Indicates whether the participant is in the waiting room or in the meeting. \n\nThe value of this field can be `in_meeting` or `in_waiting_room`.',
                    }),
                  ),
                  user_id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Participant ID. This is a unique ID assigned to the participant joining a meeting and is valid for that meeting only.',
                    }),
                  ),
                  user_name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Participant display name.' }),
                  ),
                  version: Schema.optionalKey(
                    Schema.String.annotate({ description: "Participant's Zoom Client version." }),
                  ),
                  video_quality: Schema.optionalKey(
                    Schema.Literals([' ', 'good', 'fair', 'poor', 'bad']).annotate({
                      description: 'Video quality of the participant.',
                    }),
                  ),
                }),
              ).annotate({
                description:
                  'Array of participant session objects. If a participant left a meeting and rejoined the same meeting, their information will appear multiple times (as many times as they joined the meeting).',
              }),
            ),
          }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsMeetingsMeetingIdParticipantsQos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.String,
          type: Schema.Literals(['past', 'pastOne', 'live']).pipe(
            Schema.withDecodingDefault(Effect.succeed('live')),
          ),
          page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(10)).pipe(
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
            next_page_token: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceed the current page size. The expiration period for this token is 15 minutes.',
              }),
            ),
            page_count: Schema.optionalKey(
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
                .annotate({ description: 'The number of pages returned for the request made.' }),
            ),
            page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(10))
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({ description: 'The number of items per page.' }),
            total_records: Schema.optionalKey(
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
                .annotate({ description: 'The number of all records available across pages.' }),
            ),
          }).annotate({ description: 'Pagination object.' }).fields,
          ...Schema.Struct({
            participants: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  device: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The type of device using which the participant joined the meeting.',
                    }),
                  ),
                  domain: Schema.optionalKey(
                    Schema.String.annotate({ description: "Participant's PC domain." }),
                  ),
                  harddisk_id: Schema.optionalKey(
                    Schema.String.annotate({ description: "Participant's hard disk ID." }),
                  ),
                  ip_address: Schema.optionalKey(
                    Schema.String.annotate({ description: "Participant's IP address." }),
                  ),
                  join_time: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({
                      description: 'The time at which participant joined the meeting.',
                    }),
                  ),
                  leave_time: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ description: 'The time at which participant left the meeting.' }),
                  ),
                  location: Schema.optionalKey(
                    Schema.String.annotate({ description: "Participant's location." }),
                  ),
                  mac_addr: Schema.optionalKey(
                    Schema.String.annotate({ description: "Participant's MAC address." }),
                  ),
                  pc_name: Schema.optionalKey(
                    Schema.String.annotate({ description: "Participant's PC name." }),
                  ),
                  user_id: Schema.optionalKey(
                    Schema.String.check(Schema.isUUID()).annotate({
                      description: 'Participant ID.',
                    }),
                  ),
                  user_name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Participant display name.' }),
                  ),
                  user_qos: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        as_device_from_crc: Schema.optionalKey(
                          Schema.Struct({
                            avg_loss: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                              }),
                            ),
                            bitrate: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                              }),
                            ),
                            jitter: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            latency: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            max_loss: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                              }),
                            ),
                          }).annotate({
                            description:
                              'QoS metrics on screen shares by a participant who joined the meeting via a Cloud Room Connector.',
                          }),
                        ),
                        as_device_to_crc: Schema.optionalKey(
                          Schema.Struct({
                            avg_loss: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                              }),
                            ),
                            bitrate: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                              }),
                            ),
                            jitter: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            latency: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            max_loss: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                              }),
                            ),
                          }).annotate({
                            description:
                              'QoS metrics on screen shares output being received by a participant who joined the meeting via a Cloud Room Connector.',
                          }),
                        ),
                        as_input: Schema.optionalKey(
                          Schema.Struct({
                            ...Schema.Struct({
                              avg_loss: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                }),
                              ),
                              bitrate: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                }),
                              ),
                              jitter: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                }),
                              ),
                              latency: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                }),
                              ),
                              max_loss: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                }),
                              ),
                            }).annotate({ description: 'Quality of Service object.' }).fields,
                            ...Schema.Struct({
                              frame_rate: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                }),
                              ),
                              resolution: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The number of pixels in each dimension that can be displayed by your video camera.',
                                }),
                              ),
                            }).fields,
                          }).annotate({ description: 'Quality of service object.' }),
                        ),
                        as_output: Schema.optionalKey(
                          Schema.Struct({
                            ...Schema.Struct({
                              avg_loss: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                }),
                              ),
                              bitrate: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                }),
                              ),
                              jitter: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                }),
                              ),
                              latency: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                }),
                              ),
                              max_loss: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                }),
                              ),
                            }).annotate({ description: 'Quality of Service object.' }).fields,
                            ...Schema.Struct({
                              frame_rate: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                }),
                              ),
                              resolution: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The number of pixels in each dimension that can be displayed by your video camera.',
                                }),
                              ),
                            }).fields,
                          }).annotate({ description: 'Quality of service object.' }),
                        ),
                        audio_device_from_crc: Schema.optionalKey(
                          Schema.Struct({
                            avg_loss: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                              }),
                            ),
                            bitrate: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                              }),
                            ),
                            jitter: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            latency: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            max_loss: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                              }),
                            ),
                          }).annotate({
                            description:
                              'QoS metrics on audio being sent by a participant who joined the meeting via a Cloud Room Connector.',
                          }),
                        ),
                        audio_device_to_crc: Schema.optionalKey(
                          Schema.Struct({
                            avg_loss: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                              }),
                            ),
                            bitrate: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                              }),
                            ),
                            jitter: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            latency: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            max_loss: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                              }),
                            ),
                          }).annotate({
                            description:
                              'QoS metrics on audio received by a participant who joined the meeting via a Cloud Room Connector.',
                          }),
                        ),
                        audio_input: Schema.optionalKey(
                          Schema.Struct({
                            avg_loss: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                              }),
                            ),
                            bitrate: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                              }),
                            ),
                            jitter: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            latency: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            max_loss: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                              }),
                            ),
                          }).annotate({ description: 'Quality of Service object.' }),
                        ),
                        audio_output: Schema.optionalKey(
                          Schema.Struct({
                            avg_loss: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                              }),
                            ),
                            bitrate: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                              }),
                            ),
                            jitter: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            latency: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            max_loss: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                              }),
                            ),
                          }).annotate({ description: 'Quality of Service object.' }),
                        ),
                        cpu_usage: Schema.optionalKey(
                          Schema.Struct({
                            system_max_cpu_usage: Schema.optionalKey(
                              Schema.String.annotate({ description: 'System Maximum CPU Usage' }),
                            ),
                            zoom_avg_cpu_usage: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Zoom Average CPU Usage' }),
                            ),
                            zoom_max_cpu_usage: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Zoom Maximum CPU Usage' }),
                            ),
                            zoom_min_cpu_usage: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Zoom Minimum CPU Usage' }),
                            ),
                          }),
                        ),
                        date_time: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ).annotate({ description: 'Date-time of QOS' }),
                        ),
                        video_device_from_crc: Schema.optionalKey(
                          Schema.Struct({
                            avg_loss: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                              }),
                            ),
                            bitrate: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                              }),
                            ),
                            jitter: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            latency: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            max_loss: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                              }),
                            ),
                          }).annotate({
                            description:
                              'QoS metrics on video input being sent from a Cloud Room Connector used by the participant to join the meeting.',
                          }),
                        ),
                        video_device_to_crc: Schema.optionalKey(
                          Schema.Struct({
                            avg_loss: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                              }),
                            ),
                            bitrate: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                              }),
                            ),
                            jitter: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            latency: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            max_loss: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                              }),
                            ),
                          }).annotate({
                            description:
                              'QoS metrics on video output received by a participant who joined the meeting via a Cloud Room Connector.',
                          }),
                        ),
                        video_input: Schema.optionalKey(
                          Schema.Struct({
                            ...Schema.Struct({
                              avg_loss: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                }),
                              ),
                              bitrate: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                }),
                              ),
                              jitter: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                }),
                              ),
                              latency: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                }),
                              ),
                              max_loss: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                }),
                              ),
                            }).annotate({ description: 'Quality of Service object.' }).fields,
                            ...Schema.Struct({
                              frame_rate: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                }),
                              ),
                              resolution: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The number of pixels in each dimension that can be displayed by your video camera.',
                                }),
                              ),
                            }).fields,
                          }).annotate({ description: 'Quality of service object.' }),
                        ),
                        video_output: Schema.optionalKey(
                          Schema.Struct({
                            ...Schema.Struct({
                              avg_loss: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                }),
                              ),
                              bitrate: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                }),
                              ),
                              jitter: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                }),
                              ),
                              latency: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                }),
                              ),
                              max_loss: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                }),
                              ),
                            }).annotate({ description: 'Quality of Service object.' }).fields,
                            ...Schema.Struct({
                              frame_rate: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                }),
                              ),
                              resolution: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The number of pixels in each dimension that can be displayed by your video camera.',
                                }),
                              ),
                            }).fields,
                          }).annotate({ description: 'Quality of service object.' }),
                        ),
                      }),
                    ).annotate({ description: 'Quality of service provided to the user.' }),
                  ),
                  version: Schema.optionalKey(
                    Schema.String.annotate({ description: "Participant's Zoom Client version." }),
                  ),
                }).annotate({ description: 'Participant QOS.' }),
              ).annotate({ description: 'Array of user objects.' }),
            ),
          }).fields,
        }).annotate({ description: 'Participant QOS list.' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsMeetingsMeetingIdParticipantsSatisfaction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.String,
          type: Schema.Literals(['past', 'pastOne', 'live']).pipe(
            Schema.withDecodingDefault(Effect.succeed('live')),
          ),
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
          participants: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                date_time: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'Date and time at which the feedback was submitted.' }),
                ),
                email: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                  ).annotate({ description: 'Email address of the participant.' }),
                ),
                quality: Schema.optionalKey(
                  Schema.Literals(['GOOD', 'NOT GOOD']).annotate({
                    description:
                      'Feedback submitted by the participant. \n\n* `GOOD`: Thumbs up.\n* `NOT GOOD`: Thumbs down.',
                  }),
                ),
                user_id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'User ID of the participant.' }),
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
  getMetricsMeetingsMeetingIdParticipantsSharing: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.String,
          type: Schema.Literals(['past', 'pastOne', 'live']).pipe(
            Schema.withDecodingDefault(Effect.succeed('live')),
          ),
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
                  details: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        content: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Type of content shared.' }),
                        ),
                        end_time: Schema.optionalKey(
                          Schema.String.annotate({ description: 'End time of sharing.' }),
                        ),
                        start_time: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Start time of sharing.' }),
                        ),
                      }),
                    ).annotate({ description: 'Array of sharing and recording details.' }),
                  ),
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Universally unique identifier of the Participant. It is the same as the User ID of the participant if the participant joins the meeting by logging into Zoom. If the participant joins the meeting without logging in, the value of this field will be blank.',
                    }),
                  ),
                  user_id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Participant ID. This is a unique ID assigned to the participant joining a meeting and is valid for that meeting only.',
                    }),
                  ),
                  user_name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Participant display name.' }),
                  ),
                }),
              ).annotate({ description: 'Array of participants.' }),
            ),
          }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsMeetingsMeetingIdParticipantsParticipantIdQos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.String,
          participantId: Schema.String,
          type: Schema.Literals(['past', 'pastOne', 'live']).pipe(
            Schema.withDecodingDefault(Effect.succeed('live')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          device: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The type of device using which the participant joined the meeting.',
            }),
          ),
          domain: Schema.optionalKey(
            Schema.String.annotate({ description: "Participant's PC domain." }),
          ),
          harddisk_id: Schema.optionalKey(
            Schema.String.annotate({ description: "Participant's hard disk ID." }),
          ),
          ip_address: Schema.optionalKey(
            Schema.String.annotate({ description: "Participant's IP address." }),
          ),
          join_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'The time at which participant joined the meeting.' }),
          ),
          leave_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'The time at which participant left the meeting.' }),
          ),
          location: Schema.optionalKey(
            Schema.String.annotate({ description: "Participant's location." }),
          ),
          mac_addr: Schema.optionalKey(
            Schema.String.annotate({ description: "Participant's MAC address." }),
          ),
          pc_name: Schema.optionalKey(
            Schema.String.annotate({ description: "Participant's PC name." }),
          ),
          user_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({ description: 'Participant ID.' }),
          ),
          user_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Participant display name.' }),
          ),
          user_qos: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                as_device_from_crc: Schema.optionalKey(
                  Schema.Struct({
                    avg_loss: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                      }),
                    ),
                    bitrate: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                      }),
                    ),
                    jitter: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    latency: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    max_loss: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                      }),
                    ),
                  }).annotate({
                    description:
                      'QoS metrics on screen shares by a participant who joined the meeting via a Cloud Room Connector.',
                  }),
                ),
                as_device_to_crc: Schema.optionalKey(
                  Schema.Struct({
                    avg_loss: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                      }),
                    ),
                    bitrate: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                      }),
                    ),
                    jitter: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    latency: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    max_loss: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                      }),
                    ),
                  }).annotate({
                    description:
                      'QoS metrics on screen shares output being received by a participant who joined the meeting via a Cloud Room Connector.',
                  }),
                ),
                as_input: Schema.optionalKey(
                  Schema.Struct({
                    ...Schema.Struct({
                      avg_loss: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                        }),
                      ),
                      bitrate: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                        }),
                      ),
                      jitter: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                        }),
                      ),
                      latency: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                        }),
                      ),
                      max_loss: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                        }),
                      ),
                    }).annotate({ description: 'Quality of Service object.' }).fields,
                    ...Schema.Struct({
                      frame_rate: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                        }),
                      ),
                      resolution: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The number of pixels in each dimension that can be displayed by your video camera.',
                        }),
                      ),
                    }).fields,
                  }).annotate({ description: 'Quality of service object.' }),
                ),
                as_output: Schema.optionalKey(
                  Schema.Struct({
                    ...Schema.Struct({
                      avg_loss: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                        }),
                      ),
                      bitrate: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                        }),
                      ),
                      jitter: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                        }),
                      ),
                      latency: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                        }),
                      ),
                      max_loss: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                        }),
                      ),
                    }).annotate({ description: 'Quality of Service object.' }).fields,
                    ...Schema.Struct({
                      frame_rate: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                        }),
                      ),
                      resolution: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The number of pixels in each dimension that can be displayed by your video camera.',
                        }),
                      ),
                    }).fields,
                  }).annotate({ description: 'Quality of service object.' }),
                ),
                audio_device_from_crc: Schema.optionalKey(
                  Schema.Struct({
                    avg_loss: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                      }),
                    ),
                    bitrate: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                      }),
                    ),
                    jitter: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    latency: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    max_loss: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                      }),
                    ),
                  }).annotate({
                    description:
                      'QoS metrics on audio being sent by a participant who joined the meeting via a Cloud Room Connector.',
                  }),
                ),
                audio_device_to_crc: Schema.optionalKey(
                  Schema.Struct({
                    avg_loss: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                      }),
                    ),
                    bitrate: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                      }),
                    ),
                    jitter: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    latency: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    max_loss: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                      }),
                    ),
                  }).annotate({
                    description:
                      'QoS metrics on audio received by a participant who joined the meeting via a Cloud Room Connector.',
                  }),
                ),
                audio_input: Schema.optionalKey(
                  Schema.Struct({
                    avg_loss: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                      }),
                    ),
                    bitrate: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                      }),
                    ),
                    jitter: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    latency: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    max_loss: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                      }),
                    ),
                  }).annotate({ description: 'Quality of Service object.' }),
                ),
                audio_output: Schema.optionalKey(
                  Schema.Struct({
                    avg_loss: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                      }),
                    ),
                    bitrate: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                      }),
                    ),
                    jitter: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    latency: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    max_loss: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                      }),
                    ),
                  }).annotate({ description: 'Quality of Service object.' }),
                ),
                cpu_usage: Schema.optionalKey(
                  Schema.Struct({
                    system_max_cpu_usage: Schema.optionalKey(
                      Schema.String.annotate({ description: 'System Maximum CPU Usage' }),
                    ),
                    zoom_avg_cpu_usage: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Zoom Average CPU Usage' }),
                    ),
                    zoom_max_cpu_usage: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Zoom Maximum CPU Usage' }),
                    ),
                    zoom_min_cpu_usage: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Zoom Minimum CPU Usage' }),
                    ),
                  }),
                ),
                date_time: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'Date-time of QOS' }),
                ),
                video_device_from_crc: Schema.optionalKey(
                  Schema.Struct({
                    avg_loss: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                      }),
                    ),
                    bitrate: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                      }),
                    ),
                    jitter: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    latency: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    max_loss: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                      }),
                    ),
                  }).annotate({
                    description:
                      'QoS metrics on video input being sent from a Cloud Room Connector used by the participant to join the meeting.',
                  }),
                ),
                video_device_to_crc: Schema.optionalKey(
                  Schema.Struct({
                    avg_loss: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                      }),
                    ),
                    bitrate: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                      }),
                    ),
                    jitter: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    latency: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    max_loss: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                      }),
                    ),
                  }).annotate({
                    description:
                      'QoS metrics on video output received by a participant who joined the meeting via a Cloud Room Connector.',
                  }),
                ),
                video_input: Schema.optionalKey(
                  Schema.Struct({
                    ...Schema.Struct({
                      avg_loss: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                        }),
                      ),
                      bitrate: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                        }),
                      ),
                      jitter: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                        }),
                      ),
                      latency: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                        }),
                      ),
                      max_loss: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                        }),
                      ),
                    }).annotate({ description: 'Quality of Service object.' }).fields,
                    ...Schema.Struct({
                      frame_rate: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                        }),
                      ),
                      resolution: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The number of pixels in each dimension that can be displayed by your video camera.',
                        }),
                      ),
                    }).fields,
                  }).annotate({ description: 'Quality of service object.' }),
                ),
                video_output: Schema.optionalKey(
                  Schema.Struct({
                    ...Schema.Struct({
                      avg_loss: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                        }),
                      ),
                      bitrate: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                        }),
                      ),
                      jitter: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                        }),
                      ),
                      latency: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                        }),
                      ),
                      max_loss: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                        }),
                      ),
                    }).annotate({ description: 'Quality of Service object.' }).fields,
                    ...Schema.Struct({
                      frame_rate: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                        }),
                      ),
                      resolution: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The number of pixels in each dimension that can be displayed by your video camera.',
                        }),
                      ),
                    }).fields,
                  }).annotate({ description: 'Quality of service object.' }),
                ),
              }),
            ).annotate({ description: 'Quality of service provided to the user.' }),
          ),
          version: Schema.optionalKey(
            Schema.String.annotate({ description: "Participant's Zoom Client version." }),
          ),
        }).annotate({ description: 'Participant QOS.' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsWebinars: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['past', 'live']).pipe(
            Schema.withDecodingDefault(Effect.succeed('live')),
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
            from: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ).annotate({ description: "Start date for this report in 'yyyy-mm-dd' format." }),
            ),
            to: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ).annotate({ description: "End date for this report in 'yyyy-mm-dd' format." }),
            ),
          }).fields,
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
            webinars: Schema.optionalKey(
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
                          ).annotate({ description: 'Custom key associated with the Webinar.' }),
                        ),
                        value: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 256, {
                              expected: 'a string of at most 256 characters',
                            }),
                          ).annotate({
                            description: 'Value of the custom key associated with the Webinar.',
                          }),
                        ),
                      }),
                    )
                      .check(Schema.isMaxLength(10))
                      .annotate({ description: 'Custom keys and values assigned to the Webinar.' }),
                  ),
                  dept: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Department of the host.' }),
                  ),
                  duration: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Webinar duration, formatted as hh:mm:ss, for example: `10:00` for ten minutes.',
                    }),
                  ),
                  email: Schema.optionalKey(Schema.String.annotate({ description: 'User email.' })),
                  end_time: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ description: 'Webinar end time.' }),
                  ),
                  has_3rd_party_audio: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Indicates whether or not TSP was used for the Webinar.',
                    }),
                  ),
                  has_pstn: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Indicates whether or not PSTN was used for the Webinar.',
                    }),
                  ),
                  has_recording: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Indicates whether or not recording was used for the Webinar.',
                    }),
                  ),
                  has_screen_share: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Indicates whether or not screen sharing was used for the Webinar.',
                    }),
                  ),
                  has_sip: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Indicates whether or not SIP was used for the Webinar.',
                    }),
                  ),
                  has_video: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Indicates whether or not video was used for the Webinar.',
                    }),
                  ),
                  has_voip: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Indicates whether or not VoIP was used for the Webinar.',
                    }),
                  ),
                  host: Schema.optionalKey(
                    Schema.String.annotate({ description: 'User display name.' }),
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
                          'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
                      }),
                  ),
                  participants: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Webinar participant count.',
                    }),
                  ),
                  start_time: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ description: 'Webinar start time.' }),
                  ),
                  topic: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Webinar topic.' }),
                  ),
                  user_type: Schema.optionalKey(
                    Schema.String.annotate({ description: 'User type.' }),
                  ),
                  uuid: Schema.optionalKey(
                    Schema.String.check(Schema.isUUID()).annotate({ description: 'Webinar UUID.' }),
                  ),
                }).annotate({ description: 'Webinar metric details.' }),
              ).annotate({ description: 'Array of webinar objects.' }),
            ),
          }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsWebinarsWebinarId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webinarId: Schema.String,
          type: Schema.Literals(['past', 'live']).pipe(
            Schema.withDecodingDefault(Effect.succeed('live')),
          ),
        }),
      ),
    )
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
                  ).annotate({ description: 'Custom key associated with the Webinar.' }),
                ),
                value: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 256, {
                      expected: 'a string of at most 256 characters',
                    }),
                  ).annotate({
                    description: 'Value of the custom key associated with the Webinar.',
                  }),
                ),
              }),
            )
              .check(Schema.isMaxLength(10))
              .annotate({ description: 'Custom keys and values assigned to the Webinar.' }),
          ),
          dept: Schema.optionalKey(
            Schema.String.annotate({ description: 'Department of the host.' }),
          ),
          duration: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Webinar duration, formatted as hh:mm:ss, for example: `10:00` for ten minutes.',
            }),
          ),
          email: Schema.optionalKey(Schema.String.annotate({ description: 'User email.' })),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Webinar end time.' }),
          ),
          has_3rd_party_audio: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether or not TSP was used for the Webinar.',
            }),
          ),
          has_pstn: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether or not PSTN was used for the Webinar.',
            }),
          ),
          has_recording: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether or not recording was used for the Webinar.',
            }),
          ),
          has_screen_share: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether or not screen sharing was used for the Webinar.',
            }),
          ),
          has_sip: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether or not SIP was used for the Webinar.',
            }),
          ),
          has_video: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether or not video was used for the Webinar.',
            }),
          ),
          has_voip: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether or not VoIP was used for the Webinar.',
            }),
          ),
          host: Schema.optionalKey(Schema.String.annotate({ description: 'User display name.' })),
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
          participants: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Webinar participant count.',
            }),
          ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Webinar start time.' }),
          ),
          topic: Schema.optionalKey(Schema.String.annotate({ description: 'Webinar topic.' })),
          user_type: Schema.optionalKey(Schema.String.annotate({ description: 'User type.' })),
          uuid: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({ description: 'Webinar UUID.' }),
          ),
        }).annotate({ description: 'Webinar metric details.' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsWebinarsWebinarIdParticipants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webinarId: Schema.String,
          type: Schema.Literals(['past', 'live']).pipe(
            Schema.withDecodingDefault(Effect.succeed('live')),
          ),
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
                  audio_quality: Schema.optionalKey(
                    Schema.Literals([' ', 'good', 'fair', 'poor', 'bad']).annotate({
                      description: 'Audio quality of the participant.',
                    }),
                  ),
                  connection_type: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Participant connection type.' }),
                  ),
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
                  data_center: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Participant data center.' }),
                  ),
                  device: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        '\n\nThe type of device using which the participant joined the webinar. The possible values for this field are:\n* `Phone`: Participant joined via PSTN.\n* `H.323/SIP`: Participant joined via an H.323 or SIP device.\n* `Windows`: Participant joined via VoIP using a Windows device.\n* `Mac`: Participant joined via VoIP using a Mac device.\n* `iOS`: Participant joined via VoIP using an iOS device.\n* `Android`: Participant joined via VoIP using an Android device.',
                    }),
                  ),
                  domain: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Participant domain.' }),
                  ),
                  email: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Email address of the participant.' }),
                  ),
                  harddisk_id: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Participant hard disk ID.' }),
                  ),
                  id: Schema.optionalKey(
                    Schema.String.check(Schema.isUUID()).annotate({
                      description:
                        'Universally unique identifier of the Participant. It is the same as the User ID of the participant if the participant joins the meeting by logging into Zoom. If the participant joins the meeting without logging in, the value of this field will be blank.',
                    }),
                  ),
                  ip_address: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Participant IP address.' }),
                  ),
                  join_time: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ description: 'Participant join time.' }),
                  ),
                  leave_reason: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Possible reasons for why a participant left the Webinar.\n',
                    }),
                  ),
                  leave_time: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ description: 'Participant leave time.' }),
                  ),
                  location: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Participant location.' }),
                  ),
                  mac_addr: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Participant MAC address.' }),
                  ),
                  microphone: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Participant microphone.' }),
                  ),
                  network_type: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Participant network type.' }),
                  ),
                  pc_name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Participant PC name.' }),
                  ),
                  recording: Schema.optionalKey(
                    Schema.Boolean.annotate({ description: 'Participant record?' }),
                  ),
                  registrant_id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Unique identifier of the registrant. This field is only returned if you entered "registrant_id" as the value of `include_fields` query parameter.',
                    }),
                  ),
                  screen_share_quality: Schema.optionalKey(
                    Schema.Literals([' ', 'good', 'fair', 'poor', 'bad']).annotate({
                      description: 'Screen share quality of the participant.',
                    }),
                  ),
                  share_application: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Did the participant share an application?',
                    }),
                  ),
                  share_desktop: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Did the participant share their desktop?',
                    }),
                  ),
                  share_whiteboard: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Did the participant share their whiteboard?',
                    }),
                  ),
                  speaker: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Participant speaker.' }),
                  ),
                  user_id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Participant ID. This is a unique ID assigned to the participant joining a meeting and is valid for that meeting only.',
                    }),
                  ),
                  user_name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Participant display name.' }),
                  ),
                  version: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Participant version.' }),
                  ),
                  video_quality: Schema.optionalKey(
                    Schema.Literals([' ', 'good', 'fair', 'poor', 'bad']).annotate({
                      description: 'Video quality of the participant.',
                    }),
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
  getMetricsWebinarsWebinarIdParticipantsQos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webinarId: Schema.String,
          type: Schema.Literals(['past', 'live']).pipe(
            Schema.withDecodingDefault(Effect.succeed('live')),
          ),
          page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(10)).pipe(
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
            next_page_token: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceed the current page size. The expiration period for this token is 15 minutes.',
              }),
            ),
            page_count: Schema.optionalKey(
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
                .annotate({ description: 'The number of pages returned for the request made.' }),
            ),
            page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(10))
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({ description: 'The number of items per page.' }),
            total_records: Schema.optionalKey(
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
                .annotate({ description: 'The number of all records available across pages.' }),
            ),
          }).annotate({ description: 'Pagination object.' }).fields,
          ...Schema.Struct({
            participants: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  device: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The type of device using which the participant joined the meeting.',
                    }),
                  ),
                  domain: Schema.optionalKey(
                    Schema.String.annotate({ description: "Participant's PC domain." }),
                  ),
                  harddisk_id: Schema.optionalKey(
                    Schema.String.annotate({ description: "Participant's hard disk ID." }),
                  ),
                  ip_address: Schema.optionalKey(
                    Schema.String.annotate({ description: "Participant's IP address." }),
                  ),
                  join_time: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({
                      description: 'The time at which participant joined the meeting.',
                    }),
                  ),
                  leave_time: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ description: 'The time at which participant left the meeting.' }),
                  ),
                  location: Schema.optionalKey(
                    Schema.String.annotate({ description: "Participant's location." }),
                  ),
                  mac_addr: Schema.optionalKey(
                    Schema.String.annotate({ description: "Participant's MAC address." }),
                  ),
                  pc_name: Schema.optionalKey(
                    Schema.String.annotate({ description: "Participant's PC name." }),
                  ),
                  user_id: Schema.optionalKey(
                    Schema.String.check(Schema.isUUID()).annotate({
                      description: 'Participant ID.',
                    }),
                  ),
                  user_name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Participant display name.' }),
                  ),
                  user_qos: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        as_device_from_crc: Schema.optionalKey(
                          Schema.Struct({
                            avg_loss: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                              }),
                            ),
                            bitrate: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                              }),
                            ),
                            jitter: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            latency: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            max_loss: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                              }),
                            ),
                          }).annotate({
                            description:
                              'QoS metrics on screen shares by a participant who joined the meeting via a Cloud Room Connector.',
                          }),
                        ),
                        as_device_to_crc: Schema.optionalKey(
                          Schema.Struct({
                            avg_loss: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                              }),
                            ),
                            bitrate: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                              }),
                            ),
                            jitter: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            latency: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            max_loss: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                              }),
                            ),
                          }).annotate({
                            description:
                              'QoS metrics on screen shares output being received by a participant who joined the meeting via a Cloud Room Connector.',
                          }),
                        ),
                        as_input: Schema.optionalKey(
                          Schema.Struct({
                            ...Schema.Struct({
                              avg_loss: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                }),
                              ),
                              bitrate: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                }),
                              ),
                              jitter: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                }),
                              ),
                              latency: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                }),
                              ),
                              max_loss: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                }),
                              ),
                            }).annotate({ description: 'Quality of Service object.' }).fields,
                            ...Schema.Struct({
                              frame_rate: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                }),
                              ),
                              resolution: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The number of pixels in each dimension that can be displayed by your video camera.',
                                }),
                              ),
                            }).fields,
                          }).annotate({ description: 'Quality of service object.' }),
                        ),
                        as_output: Schema.optionalKey(
                          Schema.Struct({
                            ...Schema.Struct({
                              avg_loss: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                }),
                              ),
                              bitrate: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                }),
                              ),
                              jitter: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                }),
                              ),
                              latency: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                }),
                              ),
                              max_loss: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                }),
                              ),
                            }).annotate({ description: 'Quality of Service object.' }).fields,
                            ...Schema.Struct({
                              frame_rate: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                }),
                              ),
                              resolution: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The number of pixels in each dimension that can be displayed by your video camera.',
                                }),
                              ),
                            }).fields,
                          }).annotate({ description: 'Quality of service object.' }),
                        ),
                        audio_device_from_crc: Schema.optionalKey(
                          Schema.Struct({
                            avg_loss: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                              }),
                            ),
                            bitrate: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                              }),
                            ),
                            jitter: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            latency: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            max_loss: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                              }),
                            ),
                          }).annotate({
                            description:
                              'QoS metrics on audio being sent by a participant who joined the meeting via a Cloud Room Connector.',
                          }),
                        ),
                        audio_device_to_crc: Schema.optionalKey(
                          Schema.Struct({
                            avg_loss: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                              }),
                            ),
                            bitrate: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                              }),
                            ),
                            jitter: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            latency: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            max_loss: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                              }),
                            ),
                          }).annotate({
                            description:
                              'QoS metrics on audio received by a participant who joined the meeting via a Cloud Room Connector.',
                          }),
                        ),
                        audio_input: Schema.optionalKey(
                          Schema.Struct({
                            avg_loss: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                              }),
                            ),
                            bitrate: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                              }),
                            ),
                            jitter: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            latency: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            max_loss: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                              }),
                            ),
                          }).annotate({ description: 'Quality of Service object.' }),
                        ),
                        audio_output: Schema.optionalKey(
                          Schema.Struct({
                            avg_loss: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                              }),
                            ),
                            bitrate: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                              }),
                            ),
                            jitter: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            latency: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            max_loss: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                              }),
                            ),
                          }).annotate({ description: 'Quality of Service object.' }),
                        ),
                        cpu_usage: Schema.optionalKey(
                          Schema.Struct({
                            system_max_cpu_usage: Schema.optionalKey(
                              Schema.String.annotate({ description: 'System Maximum CPU Usage' }),
                            ),
                            zoom_avg_cpu_usage: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Zoom Average CPU Usage' }),
                            ),
                            zoom_max_cpu_usage: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Zoom Maximum CPU Usage' }),
                            ),
                            zoom_min_cpu_usage: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Zoom Minimum CPU Usage' }),
                            ),
                          }),
                        ),
                        date_time: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ).annotate({ description: 'Date-time of QOS' }),
                        ),
                        video_device_from_crc: Schema.optionalKey(
                          Schema.Struct({
                            avg_loss: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                              }),
                            ),
                            bitrate: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                              }),
                            ),
                            jitter: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            latency: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            max_loss: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                              }),
                            ),
                          }).annotate({
                            description:
                              'QoS metrics on video input being sent from a Cloud Room Connector used by the participant to join the meeting.',
                          }),
                        ),
                        video_device_to_crc: Schema.optionalKey(
                          Schema.Struct({
                            avg_loss: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                              }),
                            ),
                            bitrate: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                              }),
                            ),
                            jitter: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            latency: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            max_loss: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                              }),
                            ),
                          }).annotate({
                            description:
                              'QoS metrics on video output received by a participant who joined the meeting via a Cloud Room Connector.',
                          }),
                        ),
                        video_input: Schema.optionalKey(
                          Schema.Struct({
                            ...Schema.Struct({
                              avg_loss: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                }),
                              ),
                              bitrate: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                }),
                              ),
                              jitter: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                }),
                              ),
                              latency: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                }),
                              ),
                              max_loss: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                }),
                              ),
                            }).annotate({ description: 'Quality of Service object.' }).fields,
                            ...Schema.Struct({
                              frame_rate: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                }),
                              ),
                              resolution: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The number of pixels in each dimension that can be displayed by your video camera.',
                                }),
                              ),
                            }).fields,
                          }).annotate({ description: 'Quality of service object.' }),
                        ),
                        video_output: Schema.optionalKey(
                          Schema.Struct({
                            ...Schema.Struct({
                              avg_loss: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                }),
                              ),
                              bitrate: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                }),
                              ),
                              jitter: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                }),
                              ),
                              latency: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                }),
                              ),
                              max_loss: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                }),
                              ),
                            }).annotate({ description: 'Quality of Service object.' }).fields,
                            ...Schema.Struct({
                              frame_rate: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                }),
                              ),
                              resolution: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The number of pixels in each dimension that can be displayed by your video camera.',
                                }),
                              ),
                            }).fields,
                          }).annotate({ description: 'Quality of service object.' }),
                        ),
                      }),
                    ).annotate({ description: 'Quality of service provided to the user.' }),
                  ),
                  version: Schema.optionalKey(
                    Schema.String.annotate({ description: "Participant's Zoom Client version." }),
                  ),
                }).annotate({ description: 'Participant QOS.' }),
              ).annotate({ description: 'Array of user objects.' }),
            ),
          }).fields,
        }).annotate({ description: 'Participant QOS list.' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsWebinarsWebinarIdParticipantsSatisfaction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['past', 'pastOne', 'live']).pipe(
            Schema.withDecodingDefault(Effect.succeed('live')),
          ),
          page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300)).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
          next_page_token: Schema.optionalKey(Schema.String),
          webinarId: Schema.String,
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
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of records returned within a single API call.',
            }),
          ),
          participants: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                date_time: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'Date and time at which the feedback was submitted.' }),
                ),
                email: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                  ).annotate({ description: 'Email address of the participant.' }),
                ),
                quality: Schema.optionalKey(
                  Schema.Literals(['GOOD', 'NOT GOOD']).annotate({
                    description:
                      'Feedback submitted by the participant. \n\n* `GOOD`: Thumbs up.\n* `NOT GOOD`: Thumbs down.',
                  }),
                ),
                user_id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'User ID of the participant.' }),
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
  getMetricsWebinarsWebinarIdParticipantsSharing: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webinarId: Schema.String,
          type: Schema.Literals(['past', 'live']).pipe(
            Schema.withDecodingDefault(Effect.succeed('live')),
          ),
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
                  details: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        content: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Type of content shared.' }),
                        ),
                        end_time: Schema.optionalKey(
                          Schema.String.annotate({ description: 'End time of sharing.' }),
                        ),
                        start_time: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Start time of sharing.' }),
                        ),
                      }),
                    ).annotate({ description: 'Array of sharing and recording details.' }),
                  ),
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Universally unique identifier of the Participant. It is the same as the User ID of the participant if the participant joins the meeting by logging into Zoom. If the participant joins the meeting without logging in, the value of this field will be blank.',
                    }),
                  ),
                  user_id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Participant ID. This is a unique ID assigned to the participant joining a meeting and is valid for that meeting only.',
                    }),
                  ),
                  user_name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Participant display name.' }),
                  ),
                }),
              ).annotate({ description: 'Array of participants.' }),
            ),
          }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsWebinarsWebinarIdParticipantsParticipantIdQos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webinarId: Schema.String,
          participantId: Schema.String,
          type: Schema.Literals(['past', 'live']).pipe(
            Schema.withDecodingDefault(Effect.succeed('live')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          device: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The type of device using which the participant joined the meeting.',
            }),
          ),
          domain: Schema.optionalKey(
            Schema.String.annotate({ description: "Participant's PC domain." }),
          ),
          harddisk_id: Schema.optionalKey(
            Schema.String.annotate({ description: "Participant's hard disk ID." }),
          ),
          ip_address: Schema.optionalKey(
            Schema.String.annotate({ description: "Participant's IP address." }),
          ),
          join_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'The time at which participant joined the meeting.' }),
          ),
          leave_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'The time at which participant left the meeting.' }),
          ),
          location: Schema.optionalKey(
            Schema.String.annotate({ description: "Participant's location." }),
          ),
          mac_addr: Schema.optionalKey(
            Schema.String.annotate({ description: "Participant's MAC address." }),
          ),
          pc_name: Schema.optionalKey(
            Schema.String.annotate({ description: "Participant's PC name." }),
          ),
          user_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({ description: 'Participant ID.' }),
          ),
          user_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Participant display name.' }),
          ),
          user_qos: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                as_device_from_crc: Schema.optionalKey(
                  Schema.Struct({
                    avg_loss: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                      }),
                    ),
                    bitrate: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                      }),
                    ),
                    jitter: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    latency: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    max_loss: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                      }),
                    ),
                  }).annotate({
                    description:
                      'QoS metrics on screen shares by a participant who joined the meeting via a Cloud Room Connector.',
                  }),
                ),
                as_device_to_crc: Schema.optionalKey(
                  Schema.Struct({
                    avg_loss: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                      }),
                    ),
                    bitrate: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                      }),
                    ),
                    jitter: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    latency: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    max_loss: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                      }),
                    ),
                  }).annotate({
                    description:
                      'QoS metrics on screen shares output being received by a participant who joined the meeting via a Cloud Room Connector.',
                  }),
                ),
                as_input: Schema.optionalKey(
                  Schema.Struct({
                    ...Schema.Struct({
                      avg_loss: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                        }),
                      ),
                      bitrate: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                        }),
                      ),
                      jitter: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                        }),
                      ),
                      latency: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                        }),
                      ),
                      max_loss: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                        }),
                      ),
                    }).annotate({ description: 'Quality of Service object.' }).fields,
                    ...Schema.Struct({
                      frame_rate: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                        }),
                      ),
                      resolution: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The number of pixels in each dimension that can be displayed by your video camera.',
                        }),
                      ),
                    }).fields,
                  }).annotate({ description: 'Quality of service object.' }),
                ),
                as_output: Schema.optionalKey(
                  Schema.Struct({
                    ...Schema.Struct({
                      avg_loss: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                        }),
                      ),
                      bitrate: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                        }),
                      ),
                      jitter: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                        }),
                      ),
                      latency: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                        }),
                      ),
                      max_loss: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                        }),
                      ),
                    }).annotate({ description: 'Quality of Service object.' }).fields,
                    ...Schema.Struct({
                      frame_rate: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                        }),
                      ),
                      resolution: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The number of pixels in each dimension that can be displayed by your video camera.',
                        }),
                      ),
                    }).fields,
                  }).annotate({ description: 'Quality of service object.' }),
                ),
                audio_device_from_crc: Schema.optionalKey(
                  Schema.Struct({
                    avg_loss: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                      }),
                    ),
                    bitrate: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                      }),
                    ),
                    jitter: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    latency: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    max_loss: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                      }),
                    ),
                  }).annotate({
                    description:
                      'QoS metrics on audio being sent by a participant who joined the meeting via a Cloud Room Connector.',
                  }),
                ),
                audio_device_to_crc: Schema.optionalKey(
                  Schema.Struct({
                    avg_loss: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                      }),
                    ),
                    bitrate: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                      }),
                    ),
                    jitter: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    latency: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    max_loss: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                      }),
                    ),
                  }).annotate({
                    description:
                      'QoS metrics on audio received by a participant who joined the meeting via a Cloud Room Connector.',
                  }),
                ),
                audio_input: Schema.optionalKey(
                  Schema.Struct({
                    avg_loss: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                      }),
                    ),
                    bitrate: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                      }),
                    ),
                    jitter: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    latency: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    max_loss: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                      }),
                    ),
                  }).annotate({ description: 'Quality of Service object.' }),
                ),
                audio_output: Schema.optionalKey(
                  Schema.Struct({
                    avg_loss: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                      }),
                    ),
                    bitrate: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                      }),
                    ),
                    jitter: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    latency: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    max_loss: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                      }),
                    ),
                  }).annotate({ description: 'Quality of Service object.' }),
                ),
                cpu_usage: Schema.optionalKey(
                  Schema.Struct({
                    system_max_cpu_usage: Schema.optionalKey(
                      Schema.String.annotate({ description: 'System Maximum CPU Usage' }),
                    ),
                    zoom_avg_cpu_usage: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Zoom Average CPU Usage' }),
                    ),
                    zoom_max_cpu_usage: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Zoom Maximum CPU Usage' }),
                    ),
                    zoom_min_cpu_usage: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Zoom Minimum CPU Usage' }),
                    ),
                  }),
                ),
                date_time: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'Date-time of QOS' }),
                ),
                video_device_from_crc: Schema.optionalKey(
                  Schema.Struct({
                    avg_loss: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                      }),
                    ),
                    bitrate: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                      }),
                    ),
                    jitter: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    latency: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    max_loss: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                      }),
                    ),
                  }).annotate({
                    description:
                      'QoS metrics on video input being sent from a Cloud Room Connector used by the participant to join the meeting.',
                  }),
                ),
                video_device_to_crc: Schema.optionalKey(
                  Schema.Struct({
                    avg_loss: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                      }),
                    ),
                    bitrate: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                      }),
                    ),
                    jitter: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    latency: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    max_loss: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                      }),
                    ),
                  }).annotate({
                    description:
                      'QoS metrics on video output received by a participant who joined the meeting via a Cloud Room Connector.',
                  }),
                ),
                video_input: Schema.optionalKey(
                  Schema.Struct({
                    ...Schema.Struct({
                      avg_loss: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                        }),
                      ),
                      bitrate: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                        }),
                      ),
                      jitter: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                        }),
                      ),
                      latency: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                        }),
                      ),
                      max_loss: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                        }),
                      ),
                    }).annotate({ description: 'Quality of Service object.' }).fields,
                    ...Schema.Struct({
                      frame_rate: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                        }),
                      ),
                      resolution: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The number of pixels in each dimension that can be displayed by your video camera.',
                        }),
                      ),
                    }).fields,
                  }).annotate({ description: 'Quality of service object.' }),
                ),
                video_output: Schema.optionalKey(
                  Schema.Struct({
                    ...Schema.Struct({
                      avg_loss: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                        }),
                      ),
                      bitrate: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                        }),
                      ),
                      jitter: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                        }),
                      ),
                      latency: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                        }),
                      ),
                      max_loss: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                        }),
                      ),
                    }).annotate({ description: 'Quality of Service object.' }).fields,
                    ...Schema.Struct({
                      frame_rate: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                        }),
                      ),
                      resolution: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The number of pixels in each dimension that can be displayed by your video camera.',
                        }),
                      ),
                    }).fields,
                  }).annotate({ description: 'Quality of service object.' }),
                ),
              }),
            ).annotate({ description: 'Quality of service provided to the user.' }),
          ),
          version: Schema.optionalKey(
            Schema.String.annotate({ description: "Participant's Zoom Client version." }),
          ),
        }).annotate({ description: 'Participant QOS.' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsZoomrooms: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
            total_records: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The total number of all the records available across pages.',
              }),
            ),
          }).annotate({ description: 'Pagination Object.' }).fields,
          ...Schema.Struct({
            zoom_rooms: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  account_type: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Zoom room email type.' }),
                  ),
                  calender_name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Zoom calendar name.' }),
                  ),
                  camera: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Zoom room camera.' }),
                  ),
                  device_ip: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Zoom room device IP.' }),
                  ),
                  email: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Zoom room email.' }),
                  ),
                  health: Schema.optionalKey(Schema.String),
                  id: Schema.optionalKey(Schema.String.annotate({ description: 'Zoom room ID.' })),
                  issues: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({ description: 'Zoom Room issues.' }),
                  ),
                  last_start_time: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Zoom room last start time.' }),
                  ),
                  location: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Zoom room location.' }),
                  ),
                  microphone: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Zoom room microphone.' }),
                  ),
                  room_name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Zoom room name.' }),
                  ),
                  speaker: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Zoom room speaker.' }),
                  ),
                  status: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Zoom room status.' }),
                  ),
                }).annotate({ description: 'Zoom room.' }),
              ).annotate({ description: 'Array of Zoom Rooms' }),
            ),
          }).fields,
        }).annotate({ description: 'Zoom Room List' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsZoomroomsIssues: t.procedure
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
            total_records: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The number of all records available across pages',
              }),
            ),
          }).fields,
          ...Schema.Struct({
            issues: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  issue_name: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Issue Name.<br> The value of the this field could be one of the following:<br>\n* `Room Controller disconnected`<br>\n* `Room Controller connected`\n* `Selected camera has disconnected`\n* `Selected camera is reconnected`\n* `Selected microphone has disconnected`\n* `Selected microphone is reconnected`\n* `Selected speaker has disconnected`\n* `Selected speaker is reconnected`\n* `Zoom room is offline`\n* `Zoom room is online`\n* `High CPU usage is detected`\n* `Low bandwidth network is detected`\n* `{name} battery is low`\n* `{name} battery is normal`\n* `{name} disconnected`\n* `{name} connected`\n* `{name} is not charging`\n\nPossible values for {name}: <br>\n* Zoom Rooms Computer \n* Controller\n* Scheduling Display',
                    }),
                  ),
                  zoom_rooms_count: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Zoom Room Count of Issue',
                    }),
                  ),
                }),
              ),
            ),
          }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsZoomroomsZoomroomId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          zoomroomId: Schema.String,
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
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            account_type: Schema.optionalKey(
              Schema.String.annotate({ description: 'Zoom room email type.' }),
            ),
            calender_name: Schema.optionalKey(
              Schema.String.annotate({ description: 'Zoom calendar name.' }),
            ),
            camera: Schema.optionalKey(
              Schema.String.annotate({ description: 'Zoom room camera.' }),
            ),
            device_ip: Schema.optionalKey(
              Schema.String.annotate({ description: 'Zoom room device IP.' }),
            ),
            email: Schema.optionalKey(Schema.String.annotate({ description: 'Zoom room email.' })),
            health: Schema.optionalKey(
              Schema.String.annotate({ description: 'Health of the Zoom Room.' }),
            ),
            id: Schema.optionalKey(Schema.String.annotate({ description: 'Zoom room ID.' })),
            issues: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'Issues encountered by the Zoom Room.',
              }),
            ),
            last_start_time: Schema.optionalKey(
              Schema.String.annotate({ description: 'Zoom room last start time.' }),
            ),
            location: Schema.optionalKey(
              Schema.String.annotate({ description: 'Zoom room location.' }),
            ),
            microphone: Schema.optionalKey(
              Schema.String.annotate({ description: 'Zoom room microphone.' }),
            ),
            room_name: Schema.optionalKey(
              Schema.String.annotate({ description: 'Zoom room name.' }),
            ),
            speaker: Schema.optionalKey(
              Schema.String.annotate({ description: 'Zoom room speaker.' }),
            ),
            status: Schema.optionalKey(
              Schema.String.annotate({ description: 'Zoom room status.' }),
            ),
          }).annotate({ description: 'Zoom room.' }).fields,
          ...Schema.Struct({
            live_meeting: Schema.optionalKey(
              Schema.Struct({
                custom_keys: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      key: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 64, {
                            expected: 'a string of at most 64 characters',
                          }),
                        ).annotate({ description: 'Custom key associated with the meetinh.' }),
                      ),
                      value: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 256, {
                            expected: 'a string of at most 256 characters',
                          }),
                        ).annotate({
                          description: 'Value of the custom key associated with the meeting.',
                        }),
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
                  Schema.String.annotate({ description: 'Meeting duration.' }),
                ),
                email: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Email address of the host.' }),
                ),
                end_time: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'Meeting end time.' }),
                ),
                has_3rd_party_audio: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Indicates whether or not [third party audio](https://support.zoom.us/hc/en-us/articles/202470795-3rd-Party-Audio-Conference) was used in the meeting.',
                  }),
                ),
                has_pstn: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Indicates whether or not the PSTN was used in the meeting.',
                  }),
                ),
                has_recording: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Indicates whether or not the recording feature was used in the meeting. ',
                  }),
                ),
                has_screen_share: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Indicates whether or not screenshare feature was used in the meeting.',
                  }),
                ),
                has_sip: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Indicates whether or not someone joined the meeting using SIP.',
                  }),
                ),
                has_video: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Indicates whether or not video was used in the meeting.',
                  }),
                ),
                has_voip: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Indicates whether or not VoIP was used in the meeting.',
                  }),
                ),
                host: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Host display name.' }),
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
                in_room_participants: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'The number of Zoom Room participants in the meeting.',
                  }),
                ),
                participants: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Meeting participant count.',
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
                user_type: Schema.optionalKey(
                  Schema.String.annotate({ description: 'License type of the user.' }),
                ),
                uuid: Schema.optionalKey(
                  Schema.String.check(Schema.isUUID()).annotate({
                    description:
                      "Meeting UUID. Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.",
                  }),
                ),
              }).annotate({ description: 'Meeting metric details.' }),
            ),
            past_meetings: Schema.Struct({
              ...Schema.Struct({
                from: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ).annotate({ description: "Start date for this report in 'yyyy-mm-dd' format." }),
                ),
                to: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ).annotate({ description: "End date for this report in 'yyyy-mm-dd' format." }),
                ),
              }).fields,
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
                              ).annotate({
                                description: 'Custom key associated with the meetinh.',
                              }),
                            ),
                            value: Schema.optionalKey(
                              Schema.String.check(
                                Schema.makeFilter((input) => [...input].length <= 256, {
                                  expected: 'a string of at most 256 characters',
                                }),
                              ).annotate({
                                description: 'Value of the custom key associated with the meeting.',
                              }),
                            ),
                          }),
                        )
                          .check(Schema.isMaxLength(10))
                          .annotate({
                            description: 'Custom keys and values assigned to the meeting.',
                          }),
                      ),
                      dept: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Department of the host.' }),
                      ),
                      duration: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Meeting duration.' }),
                      ),
                      email: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Email address of the host.' }),
                      ),
                      end_time: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ).annotate({ description: 'Meeting end time.' }),
                      ),
                      has_3rd_party_audio: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Indicates whether or not [third party audio](https://support.zoom.us/hc/en-us/articles/202470795-3rd-Party-Audio-Conference) was used in the meeting.',
                        }),
                      ),
                      has_pstn: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'Indicates whether or not the PSTN was used in the meeting.',
                        }),
                      ),
                      has_recording: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Indicates whether or not the recording feature was used in the meeting. ',
                        }),
                      ),
                      has_screen_share: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Indicates whether or not screenshare feature was used in the meeting.',
                        }),
                      ),
                      has_sip: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Indicates whether or not someone joined the meeting using SIP.',
                        }),
                      ),
                      has_video: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'Indicates whether or not video was used in the meeting.',
                        }),
                      ),
                      has_voip: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'Indicates whether or not VoIP was used in the meeting.',
                        }),
                      ),
                      host: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Host display name.' }),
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
                      in_room_participants: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'The number of Zoom Room participants in the meeting.',
                        }),
                      ),
                      participants: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Meeting participant count.',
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
                      user_type: Schema.optionalKey(
                        Schema.String.annotate({ description: 'License type of the user.' }),
                      ),
                      uuid: Schema.optionalKey(
                        Schema.String.check(Schema.isUUID()).annotate({
                          description:
                            "Meeting UUID. Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.",
                        }),
                      ),
                    }).annotate({ description: 'Meeting metric details.' }),
                  ).annotate({ description: 'Array of meeting objects.' }),
                ),
              }).fields,
            }),
          }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
