import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const metricsRouter = t.router({
  getMetricsClientFeedback: t.procedure
    .input(
      v.object({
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
      }),
    )
    .output(
      v.partial(
        v.object({
          client_feedbacks: v.array(
            v.partial(
              v.object({
                feedback_id: v.pipe(v.string(), v.description('Feedback Id')),
                feedback_name: v.pipe(v.string(), v.description('Feedback Name')),
                participants_count: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The number of participants that upvoted the feedback.'),
                ),
              }),
            ),
          ),
          from: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('Start date for this report'),
          ),
          to: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('End date for this report'),
          ),
          total_records: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of all records available across pages'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsClientFeedbackFeedbackId: t.procedure
    .input(
      v.object({
        feedbackId: v.string(),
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
        page_size: v.optional(v.pipe(v.number(), v.integer()), 30),
        next_page_token: v.optional(v.string()),
      }),
    )
    .output(
      v.intersect([
        v.partial(
          v.object({
            from: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              v.description('Start date for this report'),
            ),
            to: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              v.description('End date for this report'),
            ),
          }),
        ),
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
            client_feedback_details: v.array(
              v.partial(
                v.object({
                  email: v.pipe(v.string(), v.description('Email address of the participant.')),
                  meeting_id: v.pipe(v.string(), v.description('Meeting ID')),
                  participant_name: v.pipe(v.string(), v.description('Participant Name')),
                  time: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('Time at which the feedback was submitted by the participant.'),
                  ),
                }),
              ),
            ),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsClientSatisfaction: t.procedure
    .input(
      v.partial(
        v.object({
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
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          client_satisfaction: v.array(
            v.partial(
              v.object({
                date: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ),
                  v.description('Date of the report.'),
                ),
                good_count: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The total number of "thumbs up" received for this meeting.'),
                ),
                none_count: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    "The total number of attendees who didn't submit any response (neither thumbs up nor thumbs down).",
                  ),
                ),
                not_good_count: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The total number of "thumbs down" received for this meeting.'),
                ),
                satisfaction_percent: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description(
                    'Satisfaction Percentage.\nThe satisfaction percentage is calculated as `(good_count + none_count)` / `total_count`.',
                  ),
                ),
              }),
            ),
          ),
          from: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description("Start date for this report in 'yyyy-mm-dd' format."),
          ),
          to: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description("End date for this report in 'yyyy-mm-dd' format."),
          ),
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
  getMetricsCrc: t.procedure
    .input(
      v.object({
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
      }),
    )
    .output(
      v.intersect([
        v.partial(
          v.object({
            from: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              v.description('Start date for this report.'),
            ),
            to: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              v.description('End date for this report.'),
            ),
          }),
        ),
        v.partial(
          v.object({
            crc_ports_usage: v.array(
              v.partial(
                v.object({
                  crc_ports_hour_usage: v.array(
                    v.partial(
                      v.object({
                        hour: v.pipe(
                          v.string(),
                          v.description(
                            'Hour in the day, during which the CRC was used. For example if the CRC was used at 11 pm, the value of this field will be 23.',
                          ),
                        ),
                        max_usage: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            'The maximum number of concurrent ports that are being used in that hour.',
                          ),
                        ),
                        total_usage: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('The total number of H.323/SIP connections in that hour.'),
                        ),
                      }),
                    ),
                  ),
                  date_time: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('The date and time of the port usage.'),
                  ),
                }),
              ),
            ),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsIm: t.procedure
    .input(
      v.object({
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
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
        next_page_token: v.optional(v.string()),
      }),
    )
    .output(
      v.intersect([
        v.partial(
          v.object({
            from: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              v.description('Start date for this report.'),
            ),
            to: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              v.description('End date for this report.'),
            ),
          }),
        ),
        v.pipe(
          v.object({
            next_page_token: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                ),
              ),
            ),
            page_count: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The number of pages returned for the request made.'),
              ),
            ),
            page_size: v.pipe(
              v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
              v.description('The number of records returned within a single API call.'),
            ),
            total_records: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The number of all records available across pages.'),
              ),
            ),
          }),
          v.description('Pagination object.'),
        ),
        v.partial(
          v.object({
            users: v.array(
              v.partial(
                v.object({
                  calls_receive: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Total number of instant meeting calls received by the user.'),
                  ),
                  calls_send: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Total number of instant meeting calls made by the user.'),
                  ),
                  email: v.pipe(v.pipe(v.string(), v.email()), v.description('User email.')),
                  emoji_receive: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Total number of emojis received by the user.'),
                  ),
                  emoji_send: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Total number of emojis sent by the user.'),
                  ),
                  files_receive: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Total number of files received by the user.'),
                  ),
                  files_send: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Total number of files sent by the user.'),
                  ),
                  group_receive: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Total number of messages received by the user in channels.'),
                  ),
                  group_send: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Total number of messages sent by the user in channels.'),
                  ),
                  images_receive: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Total number of images received by the user.'),
                  ),
                  images_send: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Total number of images sent by the user.'),
                  ),
                  total_receive: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Total number of messages received by the user.'),
                  ),
                  total_send: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Total number of messages sent by the user.'),
                  ),
                  user_id: v.pipe(v.string(), v.description('User ID.')),
                  user_name: v.pipe(v.string(), v.description('User display name.')),
                  videos_receive: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Total number of video files received by the user. '),
                  ),
                  videos_send: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Total number of video files sent by the user.'),
                  ),
                  voice_receive: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Total number of voice files received by the user.'),
                  ),
                  voice_send: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Total number of voice files sent by the user.'),
                  ),
                }),
              ),
            ),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsIssuesZoomrooms: t.procedure
    .input(
      v.object({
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
      }),
    )
    .output(
      v.intersect([
        v.partial(
          v.object({
            from: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              v.description('Start date for this report'),
            ),
            to: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              v.description('End date for this report'),
            ),
            total_records: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The number of all records available across pages'),
            ),
          }),
        ),
        v.partial(
          v.object({
            zoom_rooms: v.array(
              v.partial(
                v.object({
                  id: v.pipe(v.string(), v.description('Zoom Room ID')),
                  issues_count: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Issue Count of Zoom Room'),
                  ),
                  room_name: v.pipe(v.string(), v.description('Zoom Room Name')),
                }),
              ),
            ),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsIssuesZoomroomsZoomroomId: t.procedure
    .input(
      v.object({
        zoomroomId: v.string(),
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
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
        next_page_token: v.optional(v.string()),
      }),
    )
    .output(
      v.intersect([
        v.partial(
          v.object({
            from: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              v.description('Start date for this report'),
            ),
            to: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              v.description('End date for this report'),
            ),
          }),
        ),
        v.pipe(
          v.object({
            next_page_token: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                ),
              ),
            ),
            page_count: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The number of pages returned for the request made.'),
              ),
            ),
            page_size: v.pipe(
              v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
              v.description('The number of records returned within a single API call.'),
            ),
            total_records: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The number of all records available across pages.'),
              ),
            ),
          }),
          v.description('Pagination object.'),
        ),
        v.partial(
          v.object({
            issue_details: v.array(
              v.partial(
                v.object({
                  issue: v.pipe(
                    v.string(),
                    v.description(
                      'Zoom Room Issue Detail.<br> The value of the this field could be one of the following:<br>\n* `Room Controller disconnected`<br>\n* `Room Controller connected`\n* `Selected camera has disconnected`\n* `Selected camera is reconnected`\n* `Selected microphone has disconnected`\n* `Selected microphone is reconnected`\n* `Selected speaker has disconnected`\n* `Selected speaker is reconnected`\n* `Zoom room is offline`\n* `Zoom room is online`\n* `High CPU usage is detected`\n* `Low bandwidth network is detected`\n* `{name} battery is low`\n* `{name} battery is normal`\n* `{name} disconnected`\n* `{name} connected`\n* `{name} is not charging`\n\nPossible values for {name}: <br>\n* Zoom Rooms Computer \n* Controller\n* Scheduling Display',
                    ),
                  ),
                  time: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('Time at which the issue was encountered.'),
                  ),
                }),
              ),
            ),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsMeetings: t.procedure
    .input(
      v.object({
        type: v.optional(v.picklist(['past', 'pastOne', 'live']), 'live'),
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
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
        next_page_token: v.optional(v.string()),
        include_fields: v.optional(v.literal('tracking_fields')),
      }),
    )
    .output(
      v.intersect([
        v.partial(
          v.object({
            from: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              v.description("Start date for this report in 'yyyy-mm-dd' format."),
            ),
            to: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              v.description("End date for this report in 'yyyy-mm-dd' format."),
            ),
          }),
        ),
        v.pipe(
          v.object({
            next_page_token: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                ),
              ),
            ),
            page_count: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The number of pages returned for the request made.'),
              ),
            ),
            page_size: v.pipe(
              v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
              v.description('The number of records returned within a single API call.'),
            ),
            total_records: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The number of all records available across pages.'),
              ),
            ),
          }),
          v.description('Pagination object.'),
        ),
        v.partial(
          v.object({
            meetings: v.pipe(
              v.array(
                v.pipe(
                  v.partial(
                    v.object({
                      custom_keys: v.pipe(
                        v.pipe(
                          v.array(
                            v.partial(
                              v.object({
                                key: v.pipe(
                                  v.pipe(v.string(), v.maxCodePoints(64)),
                                  v.description('Custom key associated with the meeting.'),
                                ),
                                value: v.pipe(
                                  v.pipe(v.string(), v.maxCodePoints(256)),
                                  v.description(
                                    'Value of the custom key associated with the meeting.',
                                  ),
                                ),
                              }),
                            ),
                          ),
                          v.maxLength(10),
                        ),
                        v.description('Custom keys and values assigned to the meeting.'),
                      ),
                      dept: v.pipe(v.string(), v.description('Department of the host.')),
                      duration: v.pipe(
                        v.string(),
                        v.description(
                          'Meeting duration. Formatted as hh:mm:ss, for example: `16:08` for 16 minutes and 8 seconds.',
                        ),
                      ),
                      email: v.pipe(v.string(), v.description('Email address of the host.')),
                      end_time: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description('Meeting end time.'),
                      ),
                      has_3rd_party_audio: v.pipe(
                        v.boolean(),
                        v.description(
                          'Indicates whether or not [third party audio](https://support.zoom.us/hc/en-us/articles/202470795-3rd-Party-Audio-Conference) was used in the meeting.',
                        ),
                      ),
                      has_pstn: v.pipe(
                        v.boolean(),
                        v.description('Indicates whether or not the PSTN was used in the meeting.'),
                      ),
                      has_recording: v.pipe(
                        v.boolean(),
                        v.description(
                          'Indicates whether or not the recording feature was used in the meeting. ',
                        ),
                      ),
                      has_screen_share: v.pipe(
                        v.boolean(),
                        v.description(
                          'Indicates whether or not screenshare feature was used in the meeting.',
                        ),
                      ),
                      has_sip: v.pipe(
                        v.boolean(),
                        v.description(
                          'Indicates whether or not someone joined the meeting using SIP.',
                        ),
                      ),
                      has_video: v.pipe(
                        v.boolean(),
                        v.description('Indicates whether or not video was used in the meeting.'),
                      ),
                      has_voip: v.pipe(
                        v.boolean(),
                        v.description('Indicates whether or not VoIP was used in the meeting.'),
                      ),
                      host: v.pipe(v.string(), v.description('Host display name.')),
                      id: v.pipe(
                        v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        v.description(
                          '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
                        ),
                      ),
                      in_room_participants: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('The number of Zoom Room participants in the meeting.'),
                      ),
                      participants: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Meeting participant count.'),
                      ),
                      start_time: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description('Meeting start time.'),
                      ),
                      topic: v.pipe(v.string(), v.description('Meeting topic.')),
                      tracking_fields: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              field: v.pipe(
                                v.pipe(v.string(), v.maxCodePoints(64)),
                                v.description('Label of the tracking field.'),
                              ),
                              value: v.pipe(
                                v.pipe(v.string(), v.maxCodePoints(256)),
                                v.description('Value of the tracking field.'),
                              ),
                            }),
                          ),
                        ),
                        v.description('Tracking fields and values assigned to the meeting.'),
                      ),
                      user_type: v.pipe(v.string(), v.description('License type of the user.')),
                      uuid: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                          ),
                        ),
                        v.description(
                          "Meeting UUID. Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.",
                        ),
                      ),
                    }),
                  ),
                  v.description('Meeting metric details.'),
                ),
              ),
              v.description('Array of meeting objects.'),
            ),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsMeetingsMeetingId: t.procedure
    .input(
      v.object({
        meetingId: v.string(),
        type: v.optional(v.picklist(['past', 'pastOne', 'live']), 'live'),
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            custom_keys: v.pipe(
              v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      key: v.pipe(
                        v.pipe(v.string(), v.maxCodePoints(64)),
                        v.description('Custom key associated with the meetinh.'),
                      ),
                      value: v.pipe(
                        v.pipe(v.string(), v.maxCodePoints(256)),
                        v.description('Value of the custom key associated with the meeting.'),
                      ),
                    }),
                  ),
                ),
                v.maxLength(10),
              ),
              v.description('Custom keys and values assigned to the meeting.'),
            ),
            dept: v.pipe(v.string(), v.description('Department of the host.')),
            duration: v.pipe(v.string(), v.description('Meeting duration.')),
            email: v.pipe(v.string(), v.description('Email address of the host.')),
            end_time: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Meeting end time.'),
            ),
            has_3rd_party_audio: v.pipe(
              v.boolean(),
              v.description(
                'Indicates whether or not [third party audio](https://support.zoom.us/hc/en-us/articles/202470795-3rd-Party-Audio-Conference) was used in the meeting.',
              ),
            ),
            has_pstn: v.pipe(
              v.boolean(),
              v.description('Indicates whether or not the PSTN was used in the meeting.'),
            ),
            has_recording: v.pipe(
              v.boolean(),
              v.description(
                'Indicates whether or not the recording feature was used in the meeting. ',
              ),
            ),
            has_screen_share: v.pipe(
              v.boolean(),
              v.description(
                'Indicates whether or not screenshare feature was used in the meeting.',
              ),
            ),
            has_sip: v.pipe(
              v.boolean(),
              v.description('Indicates whether or not someone joined the meeting using SIP.'),
            ),
            has_video: v.pipe(
              v.boolean(),
              v.description('Indicates whether or not video was used in the meeting.'),
            ),
            has_voip: v.pipe(
              v.boolean(),
              v.description('Indicates whether or not VoIP was used in the meeting.'),
            ),
            host: v.pipe(v.string(), v.description('Host display name.')),
            id: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
              ),
            ),
            in_room_participants: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The number of Zoom Room participants in the meeting.'),
            ),
            participants: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Meeting participant count.'),
            ),
            start_time: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Meeting start time.'),
            ),
            topic: v.pipe(v.string(), v.description('Meeting topic.')),
            user_type: v.pipe(v.string(), v.description('License type of the user.')),
            uuid: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description(
                "Meeting UUID. Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.",
              ),
            ),
          }),
        ),
        v.description('Meeting metric details.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsMeetingsMeetingIdParticipants: t.procedure
    .input(
      v.object({
        meetingId: v.string(),
        type: v.optional(v.picklist(['past', 'pastOne', 'live']), 'live'),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
        next_page_token: v.optional(v.string()),
        include_fields: v.optional(v.literal('registrant_id')),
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
                  'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                ),
              ),
            ),
            page_count: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The number of pages returned for the request made.'),
              ),
            ),
            page_size: v.pipe(
              v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
              v.description('The number of records returned within a single API call.'),
            ),
            total_records: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The number of all records available across pages.'),
              ),
            ),
          }),
          v.description('Pagination object.'),
        ),
        v.partial(
          v.object({
            participants: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    audio_quality: v.pipe(
                      v.picklist([' ', 'good', 'fair', 'poor', 'bad']),
                      v.description('Audio quality of the participant.'),
                    ),
                    camera: v.pipe(
                      v.string(),
                      v.description('The type of camera used by participant during the meeting.'),
                    ),
                    connection_type: v.pipe(
                      v.string(),
                      v.description('Participant connection type.'),
                    ),
                    customer_key: v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(15)),
                      v.description(
                        'Another identifier for the participant. Can be a number or characters, maximum length of 15 characters. ',
                      ),
                    ),
                    data_center: v.pipe(
                      v.string(),
                      v.description("Data Center where participant's meeting data is stored."),
                    ),
                    device: v.pipe(
                      v.string(),
                      v.description(
                        'The type of device using which the participant joined the meeting. The possible values for this field are:\n* `Phone`: Participant joined via PSTN.\n* `H.323/SIP`: Participant joined via an H.323 or SIP device.\n* `Windows`: Participant joined via VoIP using a Windows device.\n* `Mac`: Participant joined via VoIP using a Mac device.\n* `iOS`: Participant joined via VoIP using an iOS device.\n* `Android`: Participant joined via VoIP using an Android device.',
                      ),
                    ),
                    domain: v.pipe(v.string(), v.description("Participant's PC domain.")),
                    email: v.pipe(
                      v.pipe(v.string(), v.email()),
                      v.description('Email address of the participant.'),
                    ),
                    harddisk_id: v.pipe(v.string(), v.description("Participant's hard disk ID.")),
                    id: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                        ),
                      ),
                      v.description(
                        'Universally unique identifier of the Participant. It is the same as the User ID of the participant if the participant joins the meeting by logging into Zoom. If the participant joins the meeting without logging in, the value of this field will be blank.',
                      ),
                    ),
                    in_room_participants: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The number of participants who joined via Zoom Room.'),
                    ),
                    ip_address: v.pipe(v.string(), v.description("Participant's IP address.")),
                    join_time: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('The time at which participant joined the meeting.'),
                    ),
                    leave_reason: v.pipe(
                      v.string(),
                      v.description('Possible reasons for why participant left the meeting.'),
                    ),
                    leave_time: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'The time at which a participant left the meeting. For live meetings, this field will only be returned if a participant has left the ongoing meeting.',
                      ),
                    ),
                    location: v.pipe(v.string(), v.description("Participant's location.")),
                    mac_addr: v.pipe(v.string(), v.description("Participant's MAC address.")),
                    microphone: v.pipe(
                      v.string(),
                      v.description(
                        'The type of Microphone that participant used during the meeting.',
                      ),
                    ),
                    network_type: v.pipe(
                      v.picklist(['Wired', 'Wifi', 'PPP', 'Cellular (3G and 4G)', 'Others']),
                      v.description("Participant's network type."),
                    ),
                    pc_name: v.pipe(v.string(), v.description("Name of Participant's PC.")),
                    recording: v.pipe(
                      v.boolean(),
                      v.description(
                        'Indicates whether or not recording was used during the meeting.',
                      ),
                    ),
                    registrant_id: v.pipe(
                      v.string(),
                      v.description(
                        'Unique identifier of the registrant. This field is only returned if you entered "registrant_id" as the value of `include_fields` query parameter. This is not supported for `live` meeting types.',
                      ),
                    ),
                    screen_share_quality: v.pipe(
                      v.picklist([' ', 'good', 'fair', 'poor', 'bad']),
                      v.description('Screen share quality of the participant.'),
                    ),
                    share_application: v.pipe(
                      v.boolean(),
                      v.description(
                        'Indicates whether or not a user selected to share an iPhone/iPad app during the screenshare. ',
                      ),
                    ),
                    share_desktop: v.pipe(
                      v.boolean(),
                      v.description(
                        'Indicates whether or not a user selected to share their desktop during the screenshare. ',
                      ),
                    ),
                    share_whiteboard: v.pipe(
                      v.boolean(),
                      v.description(
                        'Indicates whether or not a user selected to share their whiteboard during the screenshare. ',
                      ),
                    ),
                    speaker: v.pipe(
                      v.string(),
                      v.description('The type of speaker participant used during the meeting.'),
                    ),
                    status: v.pipe(
                      v.picklist(['in_meeting', 'in_waiting_room']),
                      v.description(
                        'Indicates whether the participant is in the waiting room or in the meeting. \n\nThe value of this field can be `in_meeting` or `in_waiting_room`.',
                      ),
                    ),
                    user_id: v.pipe(
                      v.string(),
                      v.description(
                        'Participant ID. This is a unique ID assigned to the participant joining a meeting and is valid for that meeting only.',
                      ),
                    ),
                    user_name: v.pipe(v.string(), v.description('Participant display name.')),
                    version: v.pipe(
                      v.string(),
                      v.description("Participant's Zoom Client version."),
                    ),
                    video_quality: v.pipe(
                      v.picklist([' ', 'good', 'fair', 'poor', 'bad']),
                      v.description('Video quality of the participant.'),
                    ),
                  }),
                ),
              ),
              v.description(
                'Array of participant session objects. If a participant left a meeting and rejoined the same meeting, their information will appear multiple times (as many times as they joined the meeting).',
              ),
            ),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsMeetingsMeetingIdParticipantsQos: t.procedure
    .input(
      v.object({
        meetingId: v.string(),
        type: v.optional(v.picklist(['past', 'pastOne', 'live']), 'live'),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(10)), 1),
        next_page_token: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.intersect([
          v.pipe(
            v.object({
              next_page_token: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceed the current page size. The expiration period for this token is 15 minutes.',
                  ),
                ),
              ),
              page_count: v.optional(
                v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description('The number of pages returned for the request made.'),
                ),
              ),
              page_size: v.pipe(
                v.optional(v.pipe(v.number(), v.integer(), v.maxValue(10)), 1),
                v.description('The number of items per page.'),
              ),
              total_records: v.optional(
                v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description('The number of all records available across pages.'),
                ),
              ),
            }),
            v.description('Pagination object.'),
          ),
          v.partial(
            v.object({
              participants: v.pipe(
                v.array(
                  v.pipe(
                    v.partial(
                      v.object({
                        device: v.pipe(
                          v.string(),
                          v.description(
                            'The type of device using which the participant joined the meeting.',
                          ),
                        ),
                        domain: v.pipe(v.string(), v.description("Participant's PC domain.")),
                        harddisk_id: v.pipe(
                          v.string(),
                          v.description("Participant's hard disk ID."),
                        ),
                        ip_address: v.pipe(v.string(), v.description("Participant's IP address.")),
                        join_time: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description('The time at which participant joined the meeting.'),
                        ),
                        leave_time: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description('The time at which participant left the meeting.'),
                        ),
                        location: v.pipe(v.string(), v.description("Participant's location.")),
                        mac_addr: v.pipe(v.string(), v.description("Participant's MAC address.")),
                        pc_name: v.pipe(v.string(), v.description("Participant's PC name.")),
                        user_id: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                            ),
                          ),
                          v.description('Participant ID.'),
                        ),
                        user_name: v.pipe(v.string(), v.description('Participant display name.')),
                        user_qos: v.pipe(
                          v.array(
                            v.partial(
                              v.object({
                                as_device_from_crc: v.pipe(
                                  v.partial(
                                    v.object({
                                      avg_loss: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                        ),
                                      ),
                                      bitrate: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                        ),
                                      ),
                                      jitter: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                        ),
                                      ),
                                      latency: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                        ),
                                      ),
                                      max_loss: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.description(
                                    'QoS metrics on screen shares by a participant who joined the meeting via a Cloud Room Connector.',
                                  ),
                                ),
                                as_device_to_crc: v.pipe(
                                  v.partial(
                                    v.object({
                                      avg_loss: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                        ),
                                      ),
                                      bitrate: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                        ),
                                      ),
                                      jitter: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                        ),
                                      ),
                                      latency: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                        ),
                                      ),
                                      max_loss: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.description(
                                    'QoS metrics on screen shares output being received by a participant who joined the meeting via a Cloud Room Connector.',
                                  ),
                                ),
                                as_input: v.pipe(
                                  v.intersect([
                                    v.pipe(
                                      v.partial(
                                        v.object({
                                          avg_loss: v.pipe(
                                            v.string(),
                                            v.description(
                                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                            ),
                                          ),
                                          bitrate: v.pipe(
                                            v.string(),
                                            v.description(
                                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                            ),
                                          ),
                                          jitter: v.pipe(
                                            v.string(),
                                            v.description(
                                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                            ),
                                          ),
                                          latency: v.pipe(
                                            v.string(),
                                            v.description(
                                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                            ),
                                          ),
                                          max_loss: v.pipe(
                                            v.string(),
                                            v.description(
                                              'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                            ),
                                          ),
                                        }),
                                      ),
                                      v.description('Quality of Service object.'),
                                    ),
                                    v.partial(
                                      v.object({
                                        frame_rate: v.pipe(
                                          v.string(),
                                          v.description(
                                            'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                          ),
                                        ),
                                        resolution: v.pipe(
                                          v.string(),
                                          v.description(
                                            'The number of pixels in each dimension that can be displayed by your video camera.',
                                          ),
                                        ),
                                      }),
                                    ),
                                  ]),
                                  v.description('Quality of service object.'),
                                ),
                                as_output: v.pipe(
                                  v.intersect([
                                    v.pipe(
                                      v.partial(
                                        v.object({
                                          avg_loss: v.pipe(
                                            v.string(),
                                            v.description(
                                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                            ),
                                          ),
                                          bitrate: v.pipe(
                                            v.string(),
                                            v.description(
                                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                            ),
                                          ),
                                          jitter: v.pipe(
                                            v.string(),
                                            v.description(
                                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                            ),
                                          ),
                                          latency: v.pipe(
                                            v.string(),
                                            v.description(
                                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                            ),
                                          ),
                                          max_loss: v.pipe(
                                            v.string(),
                                            v.description(
                                              'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                            ),
                                          ),
                                        }),
                                      ),
                                      v.description('Quality of Service object.'),
                                    ),
                                    v.partial(
                                      v.object({
                                        frame_rate: v.pipe(
                                          v.string(),
                                          v.description(
                                            'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                          ),
                                        ),
                                        resolution: v.pipe(
                                          v.string(),
                                          v.description(
                                            'The number of pixels in each dimension that can be displayed by your video camera.',
                                          ),
                                        ),
                                      }),
                                    ),
                                  ]),
                                  v.description('Quality of service object.'),
                                ),
                                audio_device_from_crc: v.pipe(
                                  v.partial(
                                    v.object({
                                      avg_loss: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                        ),
                                      ),
                                      bitrate: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                        ),
                                      ),
                                      jitter: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                        ),
                                      ),
                                      latency: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                        ),
                                      ),
                                      max_loss: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.description(
                                    'QoS metrics on audio being sent by a participant who joined the meeting via a Cloud Room Connector.',
                                  ),
                                ),
                                audio_device_to_crc: v.pipe(
                                  v.partial(
                                    v.object({
                                      avg_loss: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                        ),
                                      ),
                                      bitrate: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                        ),
                                      ),
                                      jitter: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                        ),
                                      ),
                                      latency: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                        ),
                                      ),
                                      max_loss: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.description(
                                    'QoS metrics on audio received by a participant who joined the meeting via a Cloud Room Connector.',
                                  ),
                                ),
                                audio_input: v.pipe(
                                  v.partial(
                                    v.object({
                                      avg_loss: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                        ),
                                      ),
                                      bitrate: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                        ),
                                      ),
                                      jitter: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                        ),
                                      ),
                                      latency: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                        ),
                                      ),
                                      max_loss: v.pipe(
                                        v.string(),
                                        v.description(
                                          'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.description('Quality of Service object.'),
                                ),
                                audio_output: v.pipe(
                                  v.partial(
                                    v.object({
                                      avg_loss: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                        ),
                                      ),
                                      bitrate: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                        ),
                                      ),
                                      jitter: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                        ),
                                      ),
                                      latency: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                        ),
                                      ),
                                      max_loss: v.pipe(
                                        v.string(),
                                        v.description(
                                          'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.description('Quality of Service object.'),
                                ),
                                cpu_usage: v.partial(
                                  v.object({
                                    system_max_cpu_usage: v.pipe(
                                      v.string(),
                                      v.description('System Maximum CPU Usage'),
                                    ),
                                    zoom_avg_cpu_usage: v.pipe(
                                      v.string(),
                                      v.description('Zoom Average CPU Usage'),
                                    ),
                                    zoom_max_cpu_usage: v.pipe(
                                      v.string(),
                                      v.description('Zoom Maximum CPU Usage'),
                                    ),
                                    zoom_min_cpu_usage: v.pipe(
                                      v.string(),
                                      v.description('Zoom Minimum CPU Usage'),
                                    ),
                                  }),
                                ),
                                date_time: v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                    ),
                                  ),
                                  v.description('Date-time of QOS'),
                                ),
                                video_device_from_crc: v.pipe(
                                  v.partial(
                                    v.object({
                                      avg_loss: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                        ),
                                      ),
                                      bitrate: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                        ),
                                      ),
                                      jitter: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                        ),
                                      ),
                                      latency: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                        ),
                                      ),
                                      max_loss: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.description(
                                    'QoS metrics on video input being sent from a Cloud Room Connector used by the participant to join the meeting.',
                                  ),
                                ),
                                video_device_to_crc: v.pipe(
                                  v.partial(
                                    v.object({
                                      avg_loss: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                        ),
                                      ),
                                      bitrate: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                        ),
                                      ),
                                      jitter: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                        ),
                                      ),
                                      latency: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                        ),
                                      ),
                                      max_loss: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.description(
                                    'QoS metrics on video output received by a participant who joined the meeting via a Cloud Room Connector.',
                                  ),
                                ),
                                video_input: v.pipe(
                                  v.intersect([
                                    v.pipe(
                                      v.partial(
                                        v.object({
                                          avg_loss: v.pipe(
                                            v.string(),
                                            v.description(
                                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                            ),
                                          ),
                                          bitrate: v.pipe(
                                            v.string(),
                                            v.description(
                                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                            ),
                                          ),
                                          jitter: v.pipe(
                                            v.string(),
                                            v.description(
                                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                            ),
                                          ),
                                          latency: v.pipe(
                                            v.string(),
                                            v.description(
                                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                            ),
                                          ),
                                          max_loss: v.pipe(
                                            v.string(),
                                            v.description(
                                              'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                            ),
                                          ),
                                        }),
                                      ),
                                      v.description('Quality of Service object.'),
                                    ),
                                    v.partial(
                                      v.object({
                                        frame_rate: v.pipe(
                                          v.string(),
                                          v.description(
                                            'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                          ),
                                        ),
                                        resolution: v.pipe(
                                          v.string(),
                                          v.description(
                                            'The number of pixels in each dimension that can be displayed by your video camera.',
                                          ),
                                        ),
                                      }),
                                    ),
                                  ]),
                                  v.description('Quality of service object.'),
                                ),
                                video_output: v.pipe(
                                  v.intersect([
                                    v.pipe(
                                      v.partial(
                                        v.object({
                                          avg_loss: v.pipe(
                                            v.string(),
                                            v.description(
                                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                            ),
                                          ),
                                          bitrate: v.pipe(
                                            v.string(),
                                            v.description(
                                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                            ),
                                          ),
                                          jitter: v.pipe(
                                            v.string(),
                                            v.description(
                                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                            ),
                                          ),
                                          latency: v.pipe(
                                            v.string(),
                                            v.description(
                                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                            ),
                                          ),
                                          max_loss: v.pipe(
                                            v.string(),
                                            v.description(
                                              'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                            ),
                                          ),
                                        }),
                                      ),
                                      v.description('Quality of Service object.'),
                                    ),
                                    v.partial(
                                      v.object({
                                        frame_rate: v.pipe(
                                          v.string(),
                                          v.description(
                                            'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                          ),
                                        ),
                                        resolution: v.pipe(
                                          v.string(),
                                          v.description(
                                            'The number of pixels in each dimension that can be displayed by your video camera.',
                                          ),
                                        ),
                                      }),
                                    ),
                                  ]),
                                  v.description('Quality of service object.'),
                                ),
                              }),
                            ),
                          ),
                          v.description('Quality of service provided to the user.'),
                        ),
                        version: v.pipe(
                          v.string(),
                          v.description("Participant's Zoom Client version."),
                        ),
                      }),
                    ),
                    v.description('Participant QOS.'),
                  ),
                ),
                v.description('Array of user objects.'),
              ),
            }),
          ),
        ]),
        v.description('Participant QOS list.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsMeetingsMeetingIdParticipantsSatisfaction: t.procedure
    .input(
      v.object({
        meetingId: v.string(),
        type: v.optional(v.picklist(['past', 'pastOne', 'live']), 'live'),
        next_page_token: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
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
            v.pipe(v.number(), v.integer()),
            v.description('The number of records returned within a single API call.'),
          ),
          participants: v.array(
            v.partial(
              v.object({
                date_time: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('Date and time at which the feedback was submitted.'),
                ),
                email: v.pipe(
                  v.pipe(v.string(), v.email()),
                  v.description('Email address of the participant.'),
                ),
                quality: v.pipe(
                  v.picklist(['GOOD', 'NOT GOOD']),
                  v.description(
                    'Feedback submitted by the participant. \n\n* `GOOD`: Thumbs up.\n* `NOT GOOD`: Thumbs down.',
                  ),
                ),
                user_id: v.pipe(v.string(), v.description('User ID of the participant.')),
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
      v.object({
        meetingId: v.string(),
        type: v.optional(v.picklist(['past', 'pastOne', 'live']), 'live'),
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
                  'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                ),
              ),
            ),
            page_count: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The number of pages returned for the request made.'),
              ),
            ),
            page_size: v.pipe(
              v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
              v.description('The number of records returned within a single API call.'),
            ),
            total_records: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The number of all records available across pages.'),
              ),
            ),
          }),
          v.description('Pagination object.'),
        ),
        v.partial(
          v.object({
            participants: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    details: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            content: v.pipe(v.string(), v.description('Type of content shared.')),
                            end_time: v.pipe(v.string(), v.description('End time of sharing.')),
                            start_time: v.pipe(v.string(), v.description('Start time of sharing.')),
                          }),
                        ),
                      ),
                      v.description('Array of sharing and recording details.'),
                    ),
                    id: v.pipe(
                      v.string(),
                      v.description(
                        'Universally unique identifier of the Participant. It is the same as the User ID of the participant if the participant joins the meeting by logging into Zoom. If the participant joins the meeting without logging in, the value of this field will be blank.',
                      ),
                    ),
                    user_id: v.pipe(
                      v.string(),
                      v.description(
                        'Participant ID. This is a unique ID assigned to the participant joining a meeting and is valid for that meeting only.',
                      ),
                    ),
                    user_name: v.pipe(v.string(), v.description('Participant display name.')),
                  }),
                ),
              ),
              v.description('Array of participants.'),
            ),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsMeetingsMeetingIdParticipantsParticipantIdQos: t.procedure
    .input(
      v.object({
        meetingId: v.string(),
        participantId: v.string(),
        type: v.optional(v.picklist(['past', 'pastOne', 'live']), 'live'),
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            device: v.pipe(
              v.string(),
              v.description('The type of device using which the participant joined the meeting.'),
            ),
            domain: v.pipe(v.string(), v.description("Participant's PC domain.")),
            harddisk_id: v.pipe(v.string(), v.description("Participant's hard disk ID.")),
            ip_address: v.pipe(v.string(), v.description("Participant's IP address.")),
            join_time: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('The time at which participant joined the meeting.'),
            ),
            leave_time: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('The time at which participant left the meeting.'),
            ),
            location: v.pipe(v.string(), v.description("Participant's location.")),
            mac_addr: v.pipe(v.string(), v.description("Participant's MAC address.")),
            pc_name: v.pipe(v.string(), v.description("Participant's PC name.")),
            user_id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Participant ID.'),
            ),
            user_name: v.pipe(v.string(), v.description('Participant display name.')),
            user_qos: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    as_device_from_crc: v.pipe(
                      v.partial(
                        v.object({
                          avg_loss: v.pipe(
                            v.string(),
                            v.description(
                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                            ),
                          ),
                          bitrate: v.pipe(
                            v.string(),
                            v.description(
                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                            ),
                          ),
                          jitter: v.pipe(
                            v.string(),
                            v.description(
                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                            ),
                          ),
                          latency: v.pipe(
                            v.string(),
                            v.description(
                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                            ),
                          ),
                          max_loss: v.pipe(
                            v.string(),
                            v.description(
                              'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'QoS metrics on screen shares by a participant who joined the meeting via a Cloud Room Connector.',
                      ),
                    ),
                    as_device_to_crc: v.pipe(
                      v.partial(
                        v.object({
                          avg_loss: v.pipe(
                            v.string(),
                            v.description(
                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                            ),
                          ),
                          bitrate: v.pipe(
                            v.string(),
                            v.description(
                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                            ),
                          ),
                          jitter: v.pipe(
                            v.string(),
                            v.description(
                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                            ),
                          ),
                          latency: v.pipe(
                            v.string(),
                            v.description(
                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                            ),
                          ),
                          max_loss: v.pipe(
                            v.string(),
                            v.description(
                              'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'QoS metrics on screen shares output being received by a participant who joined the meeting via a Cloud Room Connector.',
                      ),
                    ),
                    as_input: v.pipe(
                      v.intersect([
                        v.pipe(
                          v.partial(
                            v.object({
                              avg_loss: v.pipe(
                                v.string(),
                                v.description(
                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                ),
                              ),
                              bitrate: v.pipe(
                                v.string(),
                                v.description(
                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                ),
                              ),
                              jitter: v.pipe(
                                v.string(),
                                v.description(
                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                ),
                              ),
                              latency: v.pipe(
                                v.string(),
                                v.description(
                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                ),
                              ),
                              max_loss: v.pipe(
                                v.string(),
                                v.description(
                                  'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                ),
                              ),
                            }),
                          ),
                          v.description('Quality of Service object.'),
                        ),
                        v.partial(
                          v.object({
                            frame_rate: v.pipe(
                              v.string(),
                              v.description(
                                'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                              ),
                            ),
                            resolution: v.pipe(
                              v.string(),
                              v.description(
                                'The number of pixels in each dimension that can be displayed by your video camera.',
                              ),
                            ),
                          }),
                        ),
                      ]),
                      v.description('Quality of service object.'),
                    ),
                    as_output: v.pipe(
                      v.intersect([
                        v.pipe(
                          v.partial(
                            v.object({
                              avg_loss: v.pipe(
                                v.string(),
                                v.description(
                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                ),
                              ),
                              bitrate: v.pipe(
                                v.string(),
                                v.description(
                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                ),
                              ),
                              jitter: v.pipe(
                                v.string(),
                                v.description(
                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                ),
                              ),
                              latency: v.pipe(
                                v.string(),
                                v.description(
                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                ),
                              ),
                              max_loss: v.pipe(
                                v.string(),
                                v.description(
                                  'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                ),
                              ),
                            }),
                          ),
                          v.description('Quality of Service object.'),
                        ),
                        v.partial(
                          v.object({
                            frame_rate: v.pipe(
                              v.string(),
                              v.description(
                                'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                              ),
                            ),
                            resolution: v.pipe(
                              v.string(),
                              v.description(
                                'The number of pixels in each dimension that can be displayed by your video camera.',
                              ),
                            ),
                          }),
                        ),
                      ]),
                      v.description('Quality of service object.'),
                    ),
                    audio_device_from_crc: v.pipe(
                      v.partial(
                        v.object({
                          avg_loss: v.pipe(
                            v.string(),
                            v.description(
                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                            ),
                          ),
                          bitrate: v.pipe(
                            v.string(),
                            v.description(
                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                            ),
                          ),
                          jitter: v.pipe(
                            v.string(),
                            v.description(
                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                            ),
                          ),
                          latency: v.pipe(
                            v.string(),
                            v.description(
                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                            ),
                          ),
                          max_loss: v.pipe(
                            v.string(),
                            v.description(
                              'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'QoS metrics on audio being sent by a participant who joined the meeting via a Cloud Room Connector.',
                      ),
                    ),
                    audio_device_to_crc: v.pipe(
                      v.partial(
                        v.object({
                          avg_loss: v.pipe(
                            v.string(),
                            v.description(
                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                            ),
                          ),
                          bitrate: v.pipe(
                            v.string(),
                            v.description(
                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                            ),
                          ),
                          jitter: v.pipe(
                            v.string(),
                            v.description(
                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                            ),
                          ),
                          latency: v.pipe(
                            v.string(),
                            v.description(
                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                            ),
                          ),
                          max_loss: v.pipe(
                            v.string(),
                            v.description(
                              'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'QoS metrics on audio received by a participant who joined the meeting via a Cloud Room Connector.',
                      ),
                    ),
                    audio_input: v.pipe(
                      v.partial(
                        v.object({
                          avg_loss: v.pipe(
                            v.string(),
                            v.description(
                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                            ),
                          ),
                          bitrate: v.pipe(
                            v.string(),
                            v.description(
                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                            ),
                          ),
                          jitter: v.pipe(
                            v.string(),
                            v.description(
                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                            ),
                          ),
                          latency: v.pipe(
                            v.string(),
                            v.description(
                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                            ),
                          ),
                          max_loss: v.pipe(
                            v.string(),
                            v.description(
                              'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                            ),
                          ),
                        }),
                      ),
                      v.description('Quality of Service object.'),
                    ),
                    audio_output: v.pipe(
                      v.partial(
                        v.object({
                          avg_loss: v.pipe(
                            v.string(),
                            v.description(
                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                            ),
                          ),
                          bitrate: v.pipe(
                            v.string(),
                            v.description(
                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                            ),
                          ),
                          jitter: v.pipe(
                            v.string(),
                            v.description(
                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                            ),
                          ),
                          latency: v.pipe(
                            v.string(),
                            v.description(
                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                            ),
                          ),
                          max_loss: v.pipe(
                            v.string(),
                            v.description(
                              'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                            ),
                          ),
                        }),
                      ),
                      v.description('Quality of Service object.'),
                    ),
                    cpu_usage: v.partial(
                      v.object({
                        system_max_cpu_usage: v.pipe(
                          v.string(),
                          v.description('System Maximum CPU Usage'),
                        ),
                        zoom_avg_cpu_usage: v.pipe(
                          v.string(),
                          v.description('Zoom Average CPU Usage'),
                        ),
                        zoom_max_cpu_usage: v.pipe(
                          v.string(),
                          v.description('Zoom Maximum CPU Usage'),
                        ),
                        zoom_min_cpu_usage: v.pipe(
                          v.string(),
                          v.description('Zoom Minimum CPU Usage'),
                        ),
                      }),
                    ),
                    date_time: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('Date-time of QOS'),
                    ),
                    video_device_from_crc: v.pipe(
                      v.partial(
                        v.object({
                          avg_loss: v.pipe(
                            v.string(),
                            v.description(
                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                            ),
                          ),
                          bitrate: v.pipe(
                            v.string(),
                            v.description(
                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                            ),
                          ),
                          jitter: v.pipe(
                            v.string(),
                            v.description(
                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                            ),
                          ),
                          latency: v.pipe(
                            v.string(),
                            v.description(
                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                            ),
                          ),
                          max_loss: v.pipe(
                            v.string(),
                            v.description(
                              'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'QoS metrics on video input being sent from a Cloud Room Connector used by the participant to join the meeting.',
                      ),
                    ),
                    video_device_to_crc: v.pipe(
                      v.partial(
                        v.object({
                          avg_loss: v.pipe(
                            v.string(),
                            v.description(
                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                            ),
                          ),
                          bitrate: v.pipe(
                            v.string(),
                            v.description(
                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                            ),
                          ),
                          jitter: v.pipe(
                            v.string(),
                            v.description(
                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                            ),
                          ),
                          latency: v.pipe(
                            v.string(),
                            v.description(
                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                            ),
                          ),
                          max_loss: v.pipe(
                            v.string(),
                            v.description(
                              'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'QoS metrics on video output received by a participant who joined the meeting via a Cloud Room Connector.',
                      ),
                    ),
                    video_input: v.pipe(
                      v.intersect([
                        v.pipe(
                          v.partial(
                            v.object({
                              avg_loss: v.pipe(
                                v.string(),
                                v.description(
                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                ),
                              ),
                              bitrate: v.pipe(
                                v.string(),
                                v.description(
                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                ),
                              ),
                              jitter: v.pipe(
                                v.string(),
                                v.description(
                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                ),
                              ),
                              latency: v.pipe(
                                v.string(),
                                v.description(
                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                ),
                              ),
                              max_loss: v.pipe(
                                v.string(),
                                v.description(
                                  'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                ),
                              ),
                            }),
                          ),
                          v.description('Quality of Service object.'),
                        ),
                        v.partial(
                          v.object({
                            frame_rate: v.pipe(
                              v.string(),
                              v.description(
                                'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                              ),
                            ),
                            resolution: v.pipe(
                              v.string(),
                              v.description(
                                'The number of pixels in each dimension that can be displayed by your video camera.',
                              ),
                            ),
                          }),
                        ),
                      ]),
                      v.description('Quality of service object.'),
                    ),
                    video_output: v.pipe(
                      v.intersect([
                        v.pipe(
                          v.partial(
                            v.object({
                              avg_loss: v.pipe(
                                v.string(),
                                v.description(
                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                ),
                              ),
                              bitrate: v.pipe(
                                v.string(),
                                v.description(
                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                ),
                              ),
                              jitter: v.pipe(
                                v.string(),
                                v.description(
                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                ),
                              ),
                              latency: v.pipe(
                                v.string(),
                                v.description(
                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                ),
                              ),
                              max_loss: v.pipe(
                                v.string(),
                                v.description(
                                  'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                ),
                              ),
                            }),
                          ),
                          v.description('Quality of Service object.'),
                        ),
                        v.partial(
                          v.object({
                            frame_rate: v.pipe(
                              v.string(),
                              v.description(
                                'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                              ),
                            ),
                            resolution: v.pipe(
                              v.string(),
                              v.description(
                                'The number of pixels in each dimension that can be displayed by your video camera.',
                              ),
                            ),
                          }),
                        ),
                      ]),
                      v.description('Quality of service object.'),
                    ),
                  }),
                ),
              ),
              v.description('Quality of service provided to the user.'),
            ),
            version: v.pipe(v.string(), v.description("Participant's Zoom Client version.")),
          }),
        ),
        v.description('Participant QOS.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsWebinars: t.procedure
    .input(
      v.object({
        type: v.optional(v.picklist(['past', 'live']), 'live'),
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
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
        next_page_token: v.optional(v.string()),
      }),
    )
    .output(
      v.intersect([
        v.partial(
          v.object({
            from: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              v.description("Start date for this report in 'yyyy-mm-dd' format."),
            ),
            to: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              v.description("End date for this report in 'yyyy-mm-dd' format."),
            ),
          }),
        ),
        v.pipe(
          v.object({
            next_page_token: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                ),
              ),
            ),
            page_count: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The number of pages returned for the request made.'),
              ),
            ),
            page_size: v.pipe(
              v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
              v.description('The number of records returned within a single API call.'),
            ),
            total_records: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The number of all records available across pages.'),
              ),
            ),
          }),
          v.description('Pagination object.'),
        ),
        v.partial(
          v.object({
            webinars: v.pipe(
              v.array(
                v.pipe(
                  v.partial(
                    v.object({
                      custom_keys: v.pipe(
                        v.pipe(
                          v.array(
                            v.partial(
                              v.object({
                                key: v.pipe(
                                  v.pipe(v.string(), v.maxCodePoints(64)),
                                  v.description('Custom key associated with the Webinar.'),
                                ),
                                value: v.pipe(
                                  v.pipe(v.string(), v.maxCodePoints(256)),
                                  v.description(
                                    'Value of the custom key associated with the Webinar.',
                                  ),
                                ),
                              }),
                            ),
                          ),
                          v.maxLength(10),
                        ),
                        v.description('Custom keys and values assigned to the Webinar.'),
                      ),
                      dept: v.pipe(v.string(), v.description('Department of the host.')),
                      duration: v.pipe(
                        v.string(),
                        v.description(
                          'Webinar duration, formatted as hh:mm:ss, for example: `10:00` for ten minutes.',
                        ),
                      ),
                      email: v.pipe(v.string(), v.description('User email.')),
                      end_time: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description('Webinar end time.'),
                      ),
                      has_3rd_party_audio: v.pipe(
                        v.boolean(),
                        v.description('Indicates whether or not TSP was used for the Webinar.'),
                      ),
                      has_pstn: v.pipe(
                        v.boolean(),
                        v.description('Indicates whether or not PSTN was used for the Webinar.'),
                      ),
                      has_recording: v.pipe(
                        v.boolean(),
                        v.description(
                          'Indicates whether or not recording was used for the Webinar.',
                        ),
                      ),
                      has_screen_share: v.pipe(
                        v.boolean(),
                        v.description(
                          'Indicates whether or not screen sharing was used for the Webinar.',
                        ),
                      ),
                      has_sip: v.pipe(
                        v.boolean(),
                        v.description('Indicates whether or not SIP was used for the Webinar.'),
                      ),
                      has_video: v.pipe(
                        v.boolean(),
                        v.description('Indicates whether or not video was used for the Webinar.'),
                      ),
                      has_voip: v.pipe(
                        v.boolean(),
                        v.description('Indicates whether or not VoIP was used for the Webinar.'),
                      ),
                      host: v.pipe(v.string(), v.description('User display name.')),
                      id: v.pipe(
                        v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        v.description(
                          'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
                        ),
                      ),
                      participants: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Webinar participant count.'),
                      ),
                      start_time: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description('Webinar start time.'),
                      ),
                      topic: v.pipe(v.string(), v.description('Webinar topic.')),
                      user_type: v.pipe(v.string(), v.description('User type.')),
                      uuid: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                          ),
                        ),
                        v.description('Webinar UUID.'),
                      ),
                    }),
                  ),
                  v.description('Webinar metric details.'),
                ),
              ),
              v.description('Array of webinar objects.'),
            ),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsWebinarsWebinarId: t.procedure
    .input(
      v.object({ webinarId: v.string(), type: v.optional(v.picklist(['past', 'live']), 'live') }),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            custom_keys: v.pipe(
              v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      key: v.pipe(
                        v.pipe(v.string(), v.maxCodePoints(64)),
                        v.description('Custom key associated with the Webinar.'),
                      ),
                      value: v.pipe(
                        v.pipe(v.string(), v.maxCodePoints(256)),
                        v.description('Value of the custom key associated with the Webinar.'),
                      ),
                    }),
                  ),
                ),
                v.maxLength(10),
              ),
              v.description('Custom keys and values assigned to the Webinar.'),
            ),
            dept: v.pipe(v.string(), v.description('Department of the host.')),
            duration: v.pipe(
              v.string(),
              v.description(
                'Webinar duration, formatted as hh:mm:ss, for example: `10:00` for ten minutes.',
              ),
            ),
            email: v.pipe(v.string(), v.description('User email.')),
            end_time: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Webinar end time.'),
            ),
            has_3rd_party_audio: v.pipe(
              v.boolean(),
              v.description('Indicates whether or not TSP was used for the Webinar.'),
            ),
            has_pstn: v.pipe(
              v.boolean(),
              v.description('Indicates whether or not PSTN was used for the Webinar.'),
            ),
            has_recording: v.pipe(
              v.boolean(),
              v.description('Indicates whether or not recording was used for the Webinar.'),
            ),
            has_screen_share: v.pipe(
              v.boolean(),
              v.description('Indicates whether or not screen sharing was used for the Webinar.'),
            ),
            has_sip: v.pipe(
              v.boolean(),
              v.description('Indicates whether or not SIP was used for the Webinar.'),
            ),
            has_video: v.pipe(
              v.boolean(),
              v.description('Indicates whether or not video was used for the Webinar.'),
            ),
            has_voip: v.pipe(
              v.boolean(),
              v.description('Indicates whether or not VoIP was used for the Webinar.'),
            ),
            host: v.pipe(v.string(), v.description('User display name.')),
            id: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
              ),
            ),
            participants: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Webinar participant count.'),
            ),
            start_time: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Webinar start time.'),
            ),
            topic: v.pipe(v.string(), v.description('Webinar topic.')),
            user_type: v.pipe(v.string(), v.description('User type.')),
            uuid: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Webinar UUID.'),
            ),
          }),
        ),
        v.description('Webinar metric details.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsWebinarsWebinarIdParticipants: t.procedure
    .input(
      v.object({
        webinarId: v.string(),
        type: v.optional(v.picklist(['past', 'live']), 'live'),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
        next_page_token: v.optional(v.string()),
        include_fields: v.optional(v.literal('registrant_id')),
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
                  'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                ),
              ),
            ),
            page_count: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The number of pages returned for the request made.'),
              ),
            ),
            page_size: v.pipe(
              v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
              v.description('The number of records returned within a single API call.'),
            ),
            total_records: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The number of all records available across pages.'),
              ),
            ),
          }),
          v.description('Pagination object.'),
        ),
        v.partial(
          v.object({
            participants: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    audio_quality: v.pipe(
                      v.picklist([' ', 'good', 'fair', 'poor', 'bad']),
                      v.description('Audio quality of the participant.'),
                    ),
                    connection_type: v.pipe(
                      v.string(),
                      v.description('Participant connection type.'),
                    ),
                    customer_key: v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(15)),
                      v.description(
                        'Another identifier for the participant. Can be a number or characters, maximum length of 15 characters. ',
                      ),
                    ),
                    data_center: v.pipe(v.string(), v.description('Participant data center.')),
                    device: v.pipe(
                      v.string(),
                      v.description(
                        '\n\nThe type of device using which the participant joined the webinar. The possible values for this field are:\n* `Phone`: Participant joined via PSTN.\n* `H.323/SIP`: Participant joined via an H.323 or SIP device.\n* `Windows`: Participant joined via VoIP using a Windows device.\n* `Mac`: Participant joined via VoIP using a Mac device.\n* `iOS`: Participant joined via VoIP using an iOS device.\n* `Android`: Participant joined via VoIP using an Android device.',
                      ),
                    ),
                    domain: v.pipe(v.string(), v.description('Participant domain.')),
                    email: v.pipe(v.string(), v.description('Email address of the participant.')),
                    harddisk_id: v.pipe(v.string(), v.description('Participant hard disk ID.')),
                    id: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                        ),
                      ),
                      v.description(
                        'Universally unique identifier of the Participant. It is the same as the User ID of the participant if the participant joins the meeting by logging into Zoom. If the participant joins the meeting without logging in, the value of this field will be blank.',
                      ),
                    ),
                    ip_address: v.pipe(v.string(), v.description('Participant IP address.')),
                    join_time: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('Participant join time.'),
                    ),
                    leave_reason: v.pipe(
                      v.string(),
                      v.description('Possible reasons for why a participant left the Webinar.\n'),
                    ),
                    leave_time: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('Participant leave time.'),
                    ),
                    location: v.pipe(v.string(), v.description('Participant location.')),
                    mac_addr: v.pipe(v.string(), v.description('Participant MAC address.')),
                    microphone: v.pipe(v.string(), v.description('Participant microphone.')),
                    network_type: v.pipe(v.string(), v.description('Participant network type.')),
                    pc_name: v.pipe(v.string(), v.description('Participant PC name.')),
                    recording: v.pipe(v.boolean(), v.description('Participant record?')),
                    registrant_id: v.pipe(
                      v.string(),
                      v.description(
                        'Unique identifier of the registrant. This field is only returned if you entered "registrant_id" as the value of `include_fields` query parameter.',
                      ),
                    ),
                    screen_share_quality: v.pipe(
                      v.picklist([' ', 'good', 'fair', 'poor', 'bad']),
                      v.description('Screen share quality of the participant.'),
                    ),
                    share_application: v.pipe(
                      v.boolean(),
                      v.description('Did the participant share an application?'),
                    ),
                    share_desktop: v.pipe(
                      v.boolean(),
                      v.description('Did the participant share their desktop?'),
                    ),
                    share_whiteboard: v.pipe(
                      v.boolean(),
                      v.description('Did the participant share their whiteboard?'),
                    ),
                    speaker: v.pipe(v.string(), v.description('Participant speaker.')),
                    user_id: v.pipe(
                      v.string(),
                      v.description(
                        'Participant ID. This is a unique ID assigned to the participant joining a meeting and is valid for that meeting only.',
                      ),
                    ),
                    user_name: v.pipe(v.string(), v.description('Participant display name.')),
                    version: v.pipe(v.string(), v.description('Participant version.')),
                    video_quality: v.pipe(
                      v.picklist([' ', 'good', 'fair', 'poor', 'bad']),
                      v.description('Video quality of the participant.'),
                    ),
                  }),
                ),
              ),
              v.description('Array of user objects.'),
            ),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsWebinarsWebinarIdParticipantsQos: t.procedure
    .input(
      v.object({
        webinarId: v.string(),
        type: v.optional(v.picklist(['past', 'live']), 'live'),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(10)), 1),
        next_page_token: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.intersect([
          v.pipe(
            v.object({
              next_page_token: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceed the current page size. The expiration period for this token is 15 minutes.',
                  ),
                ),
              ),
              page_count: v.optional(
                v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description('The number of pages returned for the request made.'),
                ),
              ),
              page_size: v.pipe(
                v.optional(v.pipe(v.number(), v.integer(), v.maxValue(10)), 1),
                v.description('The number of items per page.'),
              ),
              total_records: v.optional(
                v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description('The number of all records available across pages.'),
                ),
              ),
            }),
            v.description('Pagination object.'),
          ),
          v.partial(
            v.object({
              participants: v.pipe(
                v.array(
                  v.pipe(
                    v.partial(
                      v.object({
                        device: v.pipe(
                          v.string(),
                          v.description(
                            'The type of device using which the participant joined the meeting.',
                          ),
                        ),
                        domain: v.pipe(v.string(), v.description("Participant's PC domain.")),
                        harddisk_id: v.pipe(
                          v.string(),
                          v.description("Participant's hard disk ID."),
                        ),
                        ip_address: v.pipe(v.string(), v.description("Participant's IP address.")),
                        join_time: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description('The time at which participant joined the meeting.'),
                        ),
                        leave_time: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description('The time at which participant left the meeting.'),
                        ),
                        location: v.pipe(v.string(), v.description("Participant's location.")),
                        mac_addr: v.pipe(v.string(), v.description("Participant's MAC address.")),
                        pc_name: v.pipe(v.string(), v.description("Participant's PC name.")),
                        user_id: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                            ),
                          ),
                          v.description('Participant ID.'),
                        ),
                        user_name: v.pipe(v.string(), v.description('Participant display name.')),
                        user_qos: v.pipe(
                          v.array(
                            v.partial(
                              v.object({
                                as_device_from_crc: v.pipe(
                                  v.partial(
                                    v.object({
                                      avg_loss: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                        ),
                                      ),
                                      bitrate: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                        ),
                                      ),
                                      jitter: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                        ),
                                      ),
                                      latency: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                        ),
                                      ),
                                      max_loss: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.description(
                                    'QoS metrics on screen shares by a participant who joined the meeting via a Cloud Room Connector.',
                                  ),
                                ),
                                as_device_to_crc: v.pipe(
                                  v.partial(
                                    v.object({
                                      avg_loss: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                        ),
                                      ),
                                      bitrate: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                        ),
                                      ),
                                      jitter: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                        ),
                                      ),
                                      latency: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                        ),
                                      ),
                                      max_loss: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.description(
                                    'QoS metrics on screen shares output being received by a participant who joined the meeting via a Cloud Room Connector.',
                                  ),
                                ),
                                as_input: v.pipe(
                                  v.intersect([
                                    v.pipe(
                                      v.partial(
                                        v.object({
                                          avg_loss: v.pipe(
                                            v.string(),
                                            v.description(
                                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                            ),
                                          ),
                                          bitrate: v.pipe(
                                            v.string(),
                                            v.description(
                                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                            ),
                                          ),
                                          jitter: v.pipe(
                                            v.string(),
                                            v.description(
                                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                            ),
                                          ),
                                          latency: v.pipe(
                                            v.string(),
                                            v.description(
                                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                            ),
                                          ),
                                          max_loss: v.pipe(
                                            v.string(),
                                            v.description(
                                              'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                            ),
                                          ),
                                        }),
                                      ),
                                      v.description('Quality of Service object.'),
                                    ),
                                    v.partial(
                                      v.object({
                                        frame_rate: v.pipe(
                                          v.string(),
                                          v.description(
                                            'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                          ),
                                        ),
                                        resolution: v.pipe(
                                          v.string(),
                                          v.description(
                                            'The number of pixels in each dimension that can be displayed by your video camera.',
                                          ),
                                        ),
                                      }),
                                    ),
                                  ]),
                                  v.description('Quality of service object.'),
                                ),
                                as_output: v.pipe(
                                  v.intersect([
                                    v.pipe(
                                      v.partial(
                                        v.object({
                                          avg_loss: v.pipe(
                                            v.string(),
                                            v.description(
                                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                            ),
                                          ),
                                          bitrate: v.pipe(
                                            v.string(),
                                            v.description(
                                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                            ),
                                          ),
                                          jitter: v.pipe(
                                            v.string(),
                                            v.description(
                                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                            ),
                                          ),
                                          latency: v.pipe(
                                            v.string(),
                                            v.description(
                                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                            ),
                                          ),
                                          max_loss: v.pipe(
                                            v.string(),
                                            v.description(
                                              'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                            ),
                                          ),
                                        }),
                                      ),
                                      v.description('Quality of Service object.'),
                                    ),
                                    v.partial(
                                      v.object({
                                        frame_rate: v.pipe(
                                          v.string(),
                                          v.description(
                                            'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                          ),
                                        ),
                                        resolution: v.pipe(
                                          v.string(),
                                          v.description(
                                            'The number of pixels in each dimension that can be displayed by your video camera.',
                                          ),
                                        ),
                                      }),
                                    ),
                                  ]),
                                  v.description('Quality of service object.'),
                                ),
                                audio_device_from_crc: v.pipe(
                                  v.partial(
                                    v.object({
                                      avg_loss: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                        ),
                                      ),
                                      bitrate: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                        ),
                                      ),
                                      jitter: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                        ),
                                      ),
                                      latency: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                        ),
                                      ),
                                      max_loss: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.description(
                                    'QoS metrics on audio being sent by a participant who joined the meeting via a Cloud Room Connector.',
                                  ),
                                ),
                                audio_device_to_crc: v.pipe(
                                  v.partial(
                                    v.object({
                                      avg_loss: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                        ),
                                      ),
                                      bitrate: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                        ),
                                      ),
                                      jitter: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                        ),
                                      ),
                                      latency: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                        ),
                                      ),
                                      max_loss: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.description(
                                    'QoS metrics on audio received by a participant who joined the meeting via a Cloud Room Connector.',
                                  ),
                                ),
                                audio_input: v.pipe(
                                  v.partial(
                                    v.object({
                                      avg_loss: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                        ),
                                      ),
                                      bitrate: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                        ),
                                      ),
                                      jitter: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                        ),
                                      ),
                                      latency: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                        ),
                                      ),
                                      max_loss: v.pipe(
                                        v.string(),
                                        v.description(
                                          'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.description('Quality of Service object.'),
                                ),
                                audio_output: v.pipe(
                                  v.partial(
                                    v.object({
                                      avg_loss: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                        ),
                                      ),
                                      bitrate: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                        ),
                                      ),
                                      jitter: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                        ),
                                      ),
                                      latency: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                        ),
                                      ),
                                      max_loss: v.pipe(
                                        v.string(),
                                        v.description(
                                          'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.description('Quality of Service object.'),
                                ),
                                cpu_usage: v.partial(
                                  v.object({
                                    system_max_cpu_usage: v.pipe(
                                      v.string(),
                                      v.description('System Maximum CPU Usage'),
                                    ),
                                    zoom_avg_cpu_usage: v.pipe(
                                      v.string(),
                                      v.description('Zoom Average CPU Usage'),
                                    ),
                                    zoom_max_cpu_usage: v.pipe(
                                      v.string(),
                                      v.description('Zoom Maximum CPU Usage'),
                                    ),
                                    zoom_min_cpu_usage: v.pipe(
                                      v.string(),
                                      v.description('Zoom Minimum CPU Usage'),
                                    ),
                                  }),
                                ),
                                date_time: v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                    ),
                                  ),
                                  v.description('Date-time of QOS'),
                                ),
                                video_device_from_crc: v.pipe(
                                  v.partial(
                                    v.object({
                                      avg_loss: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                        ),
                                      ),
                                      bitrate: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                        ),
                                      ),
                                      jitter: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                        ),
                                      ),
                                      latency: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                        ),
                                      ),
                                      max_loss: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.description(
                                    'QoS metrics on video input being sent from a Cloud Room Connector used by the participant to join the meeting.',
                                  ),
                                ),
                                video_device_to_crc: v.pipe(
                                  v.partial(
                                    v.object({
                                      avg_loss: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                        ),
                                      ),
                                      bitrate: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                        ),
                                      ),
                                      jitter: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                        ),
                                      ),
                                      latency: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                        ),
                                      ),
                                      max_loss: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.description(
                                    'QoS metrics on video output received by a participant who joined the meeting via a Cloud Room Connector.',
                                  ),
                                ),
                                video_input: v.pipe(
                                  v.intersect([
                                    v.pipe(
                                      v.partial(
                                        v.object({
                                          avg_loss: v.pipe(
                                            v.string(),
                                            v.description(
                                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                            ),
                                          ),
                                          bitrate: v.pipe(
                                            v.string(),
                                            v.description(
                                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                            ),
                                          ),
                                          jitter: v.pipe(
                                            v.string(),
                                            v.description(
                                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                            ),
                                          ),
                                          latency: v.pipe(
                                            v.string(),
                                            v.description(
                                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                            ),
                                          ),
                                          max_loss: v.pipe(
                                            v.string(),
                                            v.description(
                                              'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                            ),
                                          ),
                                        }),
                                      ),
                                      v.description('Quality of Service object.'),
                                    ),
                                    v.partial(
                                      v.object({
                                        frame_rate: v.pipe(
                                          v.string(),
                                          v.description(
                                            'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                          ),
                                        ),
                                        resolution: v.pipe(
                                          v.string(),
                                          v.description(
                                            'The number of pixels in each dimension that can be displayed by your video camera.',
                                          ),
                                        ),
                                      }),
                                    ),
                                  ]),
                                  v.description('Quality of service object.'),
                                ),
                                video_output: v.pipe(
                                  v.intersect([
                                    v.pipe(
                                      v.partial(
                                        v.object({
                                          avg_loss: v.pipe(
                                            v.string(),
                                            v.description(
                                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                            ),
                                          ),
                                          bitrate: v.pipe(
                                            v.string(),
                                            v.description(
                                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                            ),
                                          ),
                                          jitter: v.pipe(
                                            v.string(),
                                            v.description(
                                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                            ),
                                          ),
                                          latency: v.pipe(
                                            v.string(),
                                            v.description(
                                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                            ),
                                          ),
                                          max_loss: v.pipe(
                                            v.string(),
                                            v.description(
                                              'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                            ),
                                          ),
                                        }),
                                      ),
                                      v.description('Quality of Service object.'),
                                    ),
                                    v.partial(
                                      v.object({
                                        frame_rate: v.pipe(
                                          v.string(),
                                          v.description(
                                            'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                          ),
                                        ),
                                        resolution: v.pipe(
                                          v.string(),
                                          v.description(
                                            'The number of pixels in each dimension that can be displayed by your video camera.',
                                          ),
                                        ),
                                      }),
                                    ),
                                  ]),
                                  v.description('Quality of service object.'),
                                ),
                              }),
                            ),
                          ),
                          v.description('Quality of service provided to the user.'),
                        ),
                        version: v.pipe(
                          v.string(),
                          v.description("Participant's Zoom Client version."),
                        ),
                      }),
                    ),
                    v.description('Participant QOS.'),
                  ),
                ),
                v.description('Array of user objects.'),
              ),
            }),
          ),
        ]),
        v.description('Participant QOS list.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsWebinarsWebinarIdParticipantsSatisfaction: t.procedure
    .input(
      v.object({
        type: v.optional(v.picklist(['past', 'pastOne', 'live']), 'live'),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
        next_page_token: v.optional(v.string()),
        webinarId: v.string(),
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
            v.pipe(v.number(), v.integer()),
            v.description('The number of records returned within a single API call.'),
          ),
          participants: v.array(
            v.partial(
              v.object({
                date_time: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('Date and time at which the feedback was submitted.'),
                ),
                email: v.pipe(
                  v.pipe(v.string(), v.email()),
                  v.description('Email address of the participant.'),
                ),
                quality: v.pipe(
                  v.picklist(['GOOD', 'NOT GOOD']),
                  v.description(
                    'Feedback submitted by the participant. \n\n* `GOOD`: Thumbs up.\n* `NOT GOOD`: Thumbs down.',
                  ),
                ),
                user_id: v.pipe(v.string(), v.description('User ID of the participant.')),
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
      v.object({
        webinarId: v.string(),
        type: v.optional(v.picklist(['past', 'live']), 'live'),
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
                  'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                ),
              ),
            ),
            page_count: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The number of pages returned for the request made.'),
              ),
            ),
            page_size: v.pipe(
              v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
              v.description('The number of records returned within a single API call.'),
            ),
            total_records: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The number of all records available across pages.'),
              ),
            ),
          }),
          v.description('Pagination object.'),
        ),
        v.partial(
          v.object({
            participants: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    details: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            content: v.pipe(v.string(), v.description('Type of content shared.')),
                            end_time: v.pipe(v.string(), v.description('End time of sharing.')),
                            start_time: v.pipe(v.string(), v.description('Start time of sharing.')),
                          }),
                        ),
                      ),
                      v.description('Array of sharing and recording details.'),
                    ),
                    id: v.pipe(
                      v.string(),
                      v.description(
                        'Universally unique identifier of the Participant. It is the same as the User ID of the participant if the participant joins the meeting by logging into Zoom. If the participant joins the meeting without logging in, the value of this field will be blank.',
                      ),
                    ),
                    user_id: v.pipe(
                      v.string(),
                      v.description(
                        'Participant ID. This is a unique ID assigned to the participant joining a meeting and is valid for that meeting only.',
                      ),
                    ),
                    user_name: v.pipe(v.string(), v.description('Participant display name.')),
                  }),
                ),
              ),
              v.description('Array of participants.'),
            ),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsWebinarsWebinarIdParticipantsParticipantIdQos: t.procedure
    .input(
      v.object({
        webinarId: v.string(),
        participantId: v.string(),
        type: v.optional(v.picklist(['past', 'live']), 'live'),
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            device: v.pipe(
              v.string(),
              v.description('The type of device using which the participant joined the meeting.'),
            ),
            domain: v.pipe(v.string(), v.description("Participant's PC domain.")),
            harddisk_id: v.pipe(v.string(), v.description("Participant's hard disk ID.")),
            ip_address: v.pipe(v.string(), v.description("Participant's IP address.")),
            join_time: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('The time at which participant joined the meeting.'),
            ),
            leave_time: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('The time at which participant left the meeting.'),
            ),
            location: v.pipe(v.string(), v.description("Participant's location.")),
            mac_addr: v.pipe(v.string(), v.description("Participant's MAC address.")),
            pc_name: v.pipe(v.string(), v.description("Participant's PC name.")),
            user_id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Participant ID.'),
            ),
            user_name: v.pipe(v.string(), v.description('Participant display name.')),
            user_qos: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    as_device_from_crc: v.pipe(
                      v.partial(
                        v.object({
                          avg_loss: v.pipe(
                            v.string(),
                            v.description(
                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                            ),
                          ),
                          bitrate: v.pipe(
                            v.string(),
                            v.description(
                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                            ),
                          ),
                          jitter: v.pipe(
                            v.string(),
                            v.description(
                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                            ),
                          ),
                          latency: v.pipe(
                            v.string(),
                            v.description(
                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                            ),
                          ),
                          max_loss: v.pipe(
                            v.string(),
                            v.description(
                              'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'QoS metrics on screen shares by a participant who joined the meeting via a Cloud Room Connector.',
                      ),
                    ),
                    as_device_to_crc: v.pipe(
                      v.partial(
                        v.object({
                          avg_loss: v.pipe(
                            v.string(),
                            v.description(
                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                            ),
                          ),
                          bitrate: v.pipe(
                            v.string(),
                            v.description(
                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                            ),
                          ),
                          jitter: v.pipe(
                            v.string(),
                            v.description(
                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                            ),
                          ),
                          latency: v.pipe(
                            v.string(),
                            v.description(
                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                            ),
                          ),
                          max_loss: v.pipe(
                            v.string(),
                            v.description(
                              'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'QoS metrics on screen shares output being received by a participant who joined the meeting via a Cloud Room Connector.',
                      ),
                    ),
                    as_input: v.pipe(
                      v.intersect([
                        v.pipe(
                          v.partial(
                            v.object({
                              avg_loss: v.pipe(
                                v.string(),
                                v.description(
                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                ),
                              ),
                              bitrate: v.pipe(
                                v.string(),
                                v.description(
                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                ),
                              ),
                              jitter: v.pipe(
                                v.string(),
                                v.description(
                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                ),
                              ),
                              latency: v.pipe(
                                v.string(),
                                v.description(
                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                ),
                              ),
                              max_loss: v.pipe(
                                v.string(),
                                v.description(
                                  'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                ),
                              ),
                            }),
                          ),
                          v.description('Quality of Service object.'),
                        ),
                        v.partial(
                          v.object({
                            frame_rate: v.pipe(
                              v.string(),
                              v.description(
                                'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                              ),
                            ),
                            resolution: v.pipe(
                              v.string(),
                              v.description(
                                'The number of pixels in each dimension that can be displayed by your video camera.',
                              ),
                            ),
                          }),
                        ),
                      ]),
                      v.description('Quality of service object.'),
                    ),
                    as_output: v.pipe(
                      v.intersect([
                        v.pipe(
                          v.partial(
                            v.object({
                              avg_loss: v.pipe(
                                v.string(),
                                v.description(
                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                ),
                              ),
                              bitrate: v.pipe(
                                v.string(),
                                v.description(
                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                ),
                              ),
                              jitter: v.pipe(
                                v.string(),
                                v.description(
                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                ),
                              ),
                              latency: v.pipe(
                                v.string(),
                                v.description(
                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                ),
                              ),
                              max_loss: v.pipe(
                                v.string(),
                                v.description(
                                  'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                ),
                              ),
                            }),
                          ),
                          v.description('Quality of Service object.'),
                        ),
                        v.partial(
                          v.object({
                            frame_rate: v.pipe(
                              v.string(),
                              v.description(
                                'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                              ),
                            ),
                            resolution: v.pipe(
                              v.string(),
                              v.description(
                                'The number of pixels in each dimension that can be displayed by your video camera.',
                              ),
                            ),
                          }),
                        ),
                      ]),
                      v.description('Quality of service object.'),
                    ),
                    audio_device_from_crc: v.pipe(
                      v.partial(
                        v.object({
                          avg_loss: v.pipe(
                            v.string(),
                            v.description(
                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                            ),
                          ),
                          bitrate: v.pipe(
                            v.string(),
                            v.description(
                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                            ),
                          ),
                          jitter: v.pipe(
                            v.string(),
                            v.description(
                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                            ),
                          ),
                          latency: v.pipe(
                            v.string(),
                            v.description(
                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                            ),
                          ),
                          max_loss: v.pipe(
                            v.string(),
                            v.description(
                              'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'QoS metrics on audio being sent by a participant who joined the meeting via a Cloud Room Connector.',
                      ),
                    ),
                    audio_device_to_crc: v.pipe(
                      v.partial(
                        v.object({
                          avg_loss: v.pipe(
                            v.string(),
                            v.description(
                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                            ),
                          ),
                          bitrate: v.pipe(
                            v.string(),
                            v.description(
                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                            ),
                          ),
                          jitter: v.pipe(
                            v.string(),
                            v.description(
                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                            ),
                          ),
                          latency: v.pipe(
                            v.string(),
                            v.description(
                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                            ),
                          ),
                          max_loss: v.pipe(
                            v.string(),
                            v.description(
                              'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'QoS metrics on audio received by a participant who joined the meeting via a Cloud Room Connector.',
                      ),
                    ),
                    audio_input: v.pipe(
                      v.partial(
                        v.object({
                          avg_loss: v.pipe(
                            v.string(),
                            v.description(
                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                            ),
                          ),
                          bitrate: v.pipe(
                            v.string(),
                            v.description(
                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                            ),
                          ),
                          jitter: v.pipe(
                            v.string(),
                            v.description(
                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                            ),
                          ),
                          latency: v.pipe(
                            v.string(),
                            v.description(
                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                            ),
                          ),
                          max_loss: v.pipe(
                            v.string(),
                            v.description(
                              'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                            ),
                          ),
                        }),
                      ),
                      v.description('Quality of Service object.'),
                    ),
                    audio_output: v.pipe(
                      v.partial(
                        v.object({
                          avg_loss: v.pipe(
                            v.string(),
                            v.description(
                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                            ),
                          ),
                          bitrate: v.pipe(
                            v.string(),
                            v.description(
                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                            ),
                          ),
                          jitter: v.pipe(
                            v.string(),
                            v.description(
                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                            ),
                          ),
                          latency: v.pipe(
                            v.string(),
                            v.description(
                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                            ),
                          ),
                          max_loss: v.pipe(
                            v.string(),
                            v.description(
                              'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                            ),
                          ),
                        }),
                      ),
                      v.description('Quality of Service object.'),
                    ),
                    cpu_usage: v.partial(
                      v.object({
                        system_max_cpu_usage: v.pipe(
                          v.string(),
                          v.description('System Maximum CPU Usage'),
                        ),
                        zoom_avg_cpu_usage: v.pipe(
                          v.string(),
                          v.description('Zoom Average CPU Usage'),
                        ),
                        zoom_max_cpu_usage: v.pipe(
                          v.string(),
                          v.description('Zoom Maximum CPU Usage'),
                        ),
                        zoom_min_cpu_usage: v.pipe(
                          v.string(),
                          v.description('Zoom Minimum CPU Usage'),
                        ),
                      }),
                    ),
                    date_time: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('Date-time of QOS'),
                    ),
                    video_device_from_crc: v.pipe(
                      v.partial(
                        v.object({
                          avg_loss: v.pipe(
                            v.string(),
                            v.description(
                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                            ),
                          ),
                          bitrate: v.pipe(
                            v.string(),
                            v.description(
                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                            ),
                          ),
                          jitter: v.pipe(
                            v.string(),
                            v.description(
                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                            ),
                          ),
                          latency: v.pipe(
                            v.string(),
                            v.description(
                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                            ),
                          ),
                          max_loss: v.pipe(
                            v.string(),
                            v.description(
                              'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'QoS metrics on video input being sent from a Cloud Room Connector used by the participant to join the meeting.',
                      ),
                    ),
                    video_device_to_crc: v.pipe(
                      v.partial(
                        v.object({
                          avg_loss: v.pipe(
                            v.string(),
                            v.description(
                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                            ),
                          ),
                          bitrate: v.pipe(
                            v.string(),
                            v.description(
                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                            ),
                          ),
                          jitter: v.pipe(
                            v.string(),
                            v.description(
                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                            ),
                          ),
                          latency: v.pipe(
                            v.string(),
                            v.description(
                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                            ),
                          ),
                          max_loss: v.pipe(
                            v.string(),
                            v.description(
                              'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'QoS metrics on video output received by a participant who joined the meeting via a Cloud Room Connector.',
                      ),
                    ),
                    video_input: v.pipe(
                      v.intersect([
                        v.pipe(
                          v.partial(
                            v.object({
                              avg_loss: v.pipe(
                                v.string(),
                                v.description(
                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                ),
                              ),
                              bitrate: v.pipe(
                                v.string(),
                                v.description(
                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                ),
                              ),
                              jitter: v.pipe(
                                v.string(),
                                v.description(
                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                ),
                              ),
                              latency: v.pipe(
                                v.string(),
                                v.description(
                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                ),
                              ),
                              max_loss: v.pipe(
                                v.string(),
                                v.description(
                                  'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                ),
                              ),
                            }),
                          ),
                          v.description('Quality of Service object.'),
                        ),
                        v.partial(
                          v.object({
                            frame_rate: v.pipe(
                              v.string(),
                              v.description(
                                'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                              ),
                            ),
                            resolution: v.pipe(
                              v.string(),
                              v.description(
                                'The number of pixels in each dimension that can be displayed by your video camera.',
                              ),
                            ),
                          }),
                        ),
                      ]),
                      v.description('Quality of service object.'),
                    ),
                    video_output: v.pipe(
                      v.intersect([
                        v.pipe(
                          v.partial(
                            v.object({
                              avg_loss: v.pipe(
                                v.string(),
                                v.description(
                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                ),
                              ),
                              bitrate: v.pipe(
                                v.string(),
                                v.description(
                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                ),
                              ),
                              jitter: v.pipe(
                                v.string(),
                                v.description(
                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                ),
                              ),
                              latency: v.pipe(
                                v.string(),
                                v.description(
                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                ),
                              ),
                              max_loss: v.pipe(
                                v.string(),
                                v.description(
                                  'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                ),
                              ),
                            }),
                          ),
                          v.description('Quality of Service object.'),
                        ),
                        v.partial(
                          v.object({
                            frame_rate: v.pipe(
                              v.string(),
                              v.description(
                                'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                              ),
                            ),
                            resolution: v.pipe(
                              v.string(),
                              v.description(
                                'The number of pixels in each dimension that can be displayed by your video camera.',
                              ),
                            ),
                          }),
                        ),
                      ]),
                      v.description('Quality of service object.'),
                    ),
                  }),
                ),
              ),
              v.description('Quality of service provided to the user.'),
            ),
            version: v.pipe(v.string(), v.description("Participant's Zoom Client version.")),
          }),
        ),
        v.description('Participant QOS.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsZoomrooms: t.procedure
    .input(
      v.object({
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
        page_number: v.optional(v.pipe(v.number(), v.integer()), 1),
        next_page_token: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.intersect([
          v.pipe(
            v.object({
              next_page_token: v.optional(v.string()),
              page_count: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The number of pages returned for the request made.'),
                ),
              ),
              page_number: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 1),
                v.description('The page number of the current results.'),
              ),
              page_size: v.pipe(
                v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
                v.description('The number of records returned with a single API call.'),
              ),
              total_records: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The total number of all the records available across pages.'),
                ),
              ),
            }),
            v.description('Pagination Object.'),
          ),
          v.partial(
            v.object({
              zoom_rooms: v.pipe(
                v.array(
                  v.pipe(
                    v.partial(
                      v.object({
                        account_type: v.pipe(v.string(), v.description('Zoom room email type.')),
                        calender_name: v.pipe(v.string(), v.description('Zoom calendar name.')),
                        camera: v.pipe(v.string(), v.description('Zoom room camera.')),
                        device_ip: v.pipe(v.string(), v.description('Zoom room device IP.')),
                        email: v.pipe(v.string(), v.description('Zoom room email.')),
                        health: v.string(),
                        id: v.pipe(v.string(), v.description('Zoom room ID.')),
                        issues: v.pipe(v.array(v.string()), v.description('Zoom Room issues.')),
                        last_start_time: v.pipe(
                          v.string(),
                          v.description('Zoom room last start time.'),
                        ),
                        location: v.pipe(v.string(), v.description('Zoom room location.')),
                        microphone: v.pipe(v.string(), v.description('Zoom room microphone.')),
                        room_name: v.pipe(v.string(), v.description('Zoom room name.')),
                        speaker: v.pipe(v.string(), v.description('Zoom room speaker.')),
                        status: v.pipe(v.string(), v.description('Zoom room status.')),
                      }),
                    ),
                    v.description('Zoom room.'),
                  ),
                ),
                v.description('Array of Zoom Rooms'),
              ),
            }),
          ),
        ]),
        v.description('Zoom Room List'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsZoomroomsIssues: t.procedure
    .input(
      v.object({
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
      }),
    )
    .output(
      v.intersect([
        v.partial(
          v.object({
            from: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              v.description('Start date for this report'),
            ),
            to: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              v.description('End date for this report'),
            ),
            total_records: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The number of all records available across pages'),
            ),
          }),
        ),
        v.partial(
          v.object({
            issues: v.array(
              v.partial(
                v.object({
                  issue_name: v.pipe(
                    v.string(),
                    v.description(
                      'Issue Name.<br> The value of the this field could be one of the following:<br>\n* `Room Controller disconnected`<br>\n* `Room Controller connected`\n* `Selected camera has disconnected`\n* `Selected camera is reconnected`\n* `Selected microphone has disconnected`\n* `Selected microphone is reconnected`\n* `Selected speaker has disconnected`\n* `Selected speaker is reconnected`\n* `Zoom room is offline`\n* `Zoom room is online`\n* `High CPU usage is detected`\n* `Low bandwidth network is detected`\n* `{name} battery is low`\n* `{name} battery is normal`\n* `{name} disconnected`\n* `{name} connected`\n* `{name} is not charging`\n\nPossible values for {name}: <br>\n* Zoom Rooms Computer \n* Controller\n* Scheduling Display',
                    ),
                  ),
                  zoom_rooms_count: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Zoom Room Count of Issue'),
                  ),
                }),
              ),
            ),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsZoomroomsZoomroomId: t.procedure
    .input(
      v.object({
        zoomroomId: v.string(),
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
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
        next_page_token: v.optional(v.string()),
      }),
    )
    .output(
      v.intersect([
        v.pipe(
          v.partial(
            v.object({
              account_type: v.pipe(v.string(), v.description('Zoom room email type.')),
              calender_name: v.pipe(v.string(), v.description('Zoom calendar name.')),
              camera: v.pipe(v.string(), v.description('Zoom room camera.')),
              device_ip: v.pipe(v.string(), v.description('Zoom room device IP.')),
              email: v.pipe(v.string(), v.description('Zoom room email.')),
              health: v.pipe(v.string(), v.description('Health of the Zoom Room.')),
              id: v.pipe(v.string(), v.description('Zoom room ID.')),
              issues: v.pipe(
                v.array(v.string()),
                v.description('Issues encountered by the Zoom Room.'),
              ),
              last_start_time: v.pipe(v.string(), v.description('Zoom room last start time.')),
              location: v.pipe(v.string(), v.description('Zoom room location.')),
              microphone: v.pipe(v.string(), v.description('Zoom room microphone.')),
              room_name: v.pipe(v.string(), v.description('Zoom room name.')),
              speaker: v.pipe(v.string(), v.description('Zoom room speaker.')),
              status: v.pipe(v.string(), v.description('Zoom room status.')),
            }),
          ),
          v.description('Zoom room.'),
        ),
        v.partial(
          v.object({
            live_meeting: v.pipe(
              v.partial(
                v.object({
                  custom_keys: v.pipe(
                    v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            key: v.pipe(
                              v.pipe(v.string(), v.maxCodePoints(64)),
                              v.description('Custom key associated with the meetinh.'),
                            ),
                            value: v.pipe(
                              v.pipe(v.string(), v.maxCodePoints(256)),
                              v.description('Value of the custom key associated with the meeting.'),
                            ),
                          }),
                        ),
                      ),
                      v.maxLength(10),
                    ),
                    v.description('Custom keys and values assigned to the meeting.'),
                  ),
                  dept: v.pipe(v.string(), v.description('Department of the host.')),
                  duration: v.pipe(v.string(), v.description('Meeting duration.')),
                  email: v.pipe(v.string(), v.description('Email address of the host.')),
                  end_time: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('Meeting end time.'),
                  ),
                  has_3rd_party_audio: v.pipe(
                    v.boolean(),
                    v.description(
                      'Indicates whether or not [third party audio](https://support.zoom.us/hc/en-us/articles/202470795-3rd-Party-Audio-Conference) was used in the meeting.',
                    ),
                  ),
                  has_pstn: v.pipe(
                    v.boolean(),
                    v.description('Indicates whether or not the PSTN was used in the meeting.'),
                  ),
                  has_recording: v.pipe(
                    v.boolean(),
                    v.description(
                      'Indicates whether or not the recording feature was used in the meeting. ',
                    ),
                  ),
                  has_screen_share: v.pipe(
                    v.boolean(),
                    v.description(
                      'Indicates whether or not screenshare feature was used in the meeting.',
                    ),
                  ),
                  has_sip: v.pipe(
                    v.boolean(),
                    v.description('Indicates whether or not someone joined the meeting using SIP.'),
                  ),
                  has_video: v.pipe(
                    v.boolean(),
                    v.description('Indicates whether or not video was used in the meeting.'),
                  ),
                  has_voip: v.pipe(
                    v.boolean(),
                    v.description('Indicates whether or not VoIP was used in the meeting.'),
                  ),
                  host: v.pipe(v.string(), v.description('Host display name.')),
                  id: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description(
                      '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
                    ),
                  ),
                  in_room_participants: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The number of Zoom Room participants in the meeting.'),
                  ),
                  participants: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Meeting participant count.'),
                  ),
                  start_time: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('Meeting start time.'),
                  ),
                  topic: v.pipe(v.string(), v.description('Meeting topic.')),
                  user_type: v.pipe(v.string(), v.description('License type of the user.')),
                  uuid: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description(
                      "Meeting UUID. Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.",
                    ),
                  ),
                }),
              ),
              v.description('Meeting metric details.'),
            ),
            past_meetings: v.intersect([
              v.partial(
                v.object({
                  from: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                    ),
                    v.description("Start date for this report in 'yyyy-mm-dd' format."),
                  ),
                  to: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                    ),
                    v.description("End date for this report in 'yyyy-mm-dd' format."),
                  ),
                }),
              ),
              v.pipe(
                v.object({
                  next_page_token: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                      ),
                    ),
                  ),
                  page_count: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The number of pages returned for the request made.'),
                    ),
                  ),
                  page_size: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
                    v.description('The number of records returned within a single API call.'),
                  ),
                  total_records: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The number of all records available across pages.'),
                    ),
                  ),
                }),
                v.description('Pagination object.'),
              ),
              v.partial(
                v.object({
                  meetings: v.pipe(
                    v.array(
                      v.pipe(
                        v.partial(
                          v.object({
                            custom_keys: v.pipe(
                              v.pipe(
                                v.array(
                                  v.partial(
                                    v.object({
                                      key: v.pipe(
                                        v.pipe(v.string(), v.maxCodePoints(64)),
                                        v.description('Custom key associated with the meetinh.'),
                                      ),
                                      value: v.pipe(
                                        v.pipe(v.string(), v.maxCodePoints(256)),
                                        v.description(
                                          'Value of the custom key associated with the meeting.',
                                        ),
                                      ),
                                    }),
                                  ),
                                ),
                                v.maxLength(10),
                              ),
                              v.description('Custom keys and values assigned to the meeting.'),
                            ),
                            dept: v.pipe(v.string(), v.description('Department of the host.')),
                            duration: v.pipe(v.string(), v.description('Meeting duration.')),
                            email: v.pipe(v.string(), v.description('Email address of the host.')),
                            end_time: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                              v.description('Meeting end time.'),
                            ),
                            has_3rd_party_audio: v.pipe(
                              v.boolean(),
                              v.description(
                                'Indicates whether or not [third party audio](https://support.zoom.us/hc/en-us/articles/202470795-3rd-Party-Audio-Conference) was used in the meeting.',
                              ),
                            ),
                            has_pstn: v.pipe(
                              v.boolean(),
                              v.description(
                                'Indicates whether or not the PSTN was used in the meeting.',
                              ),
                            ),
                            has_recording: v.pipe(
                              v.boolean(),
                              v.description(
                                'Indicates whether or not the recording feature was used in the meeting. ',
                              ),
                            ),
                            has_screen_share: v.pipe(
                              v.boolean(),
                              v.description(
                                'Indicates whether or not screenshare feature was used in the meeting.',
                              ),
                            ),
                            has_sip: v.pipe(
                              v.boolean(),
                              v.description(
                                'Indicates whether or not someone joined the meeting using SIP.',
                              ),
                            ),
                            has_video: v.pipe(
                              v.boolean(),
                              v.description(
                                'Indicates whether or not video was used in the meeting.',
                              ),
                            ),
                            has_voip: v.pipe(
                              v.boolean(),
                              v.description(
                                'Indicates whether or not VoIP was used in the meeting.',
                              ),
                            ),
                            host: v.pipe(v.string(), v.description('Host display name.')),
                            id: v.pipe(
                              v.pipe(
                                v.union([
                                  v.bigint(),
                                  v.pipe(v.number(), v.integer()),
                                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                ]),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                              ),
                              v.description(
                                '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
                              ),
                            ),
                            in_room_participants: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('The number of Zoom Room participants in the meeting.'),
                            ),
                            participants: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Meeting participant count.'),
                            ),
                            start_time: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                              v.description('Meeting start time.'),
                            ),
                            topic: v.pipe(v.string(), v.description('Meeting topic.')),
                            user_type: v.pipe(
                              v.string(),
                              v.description('License type of the user.'),
                            ),
                            uuid: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                                ),
                              ),
                              v.description(
                                "Meeting UUID. Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.",
                              ),
                            ),
                          }),
                        ),
                        v.description('Meeting metric details.'),
                      ),
                    ),
                    v.description('Array of meeting objects.'),
                  ),
                }),
              ),
            ]),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
