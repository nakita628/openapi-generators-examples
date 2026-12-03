import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const pastMeetingsRouter = t.router({
  getPastMeetingsMeetingIdFiles: t.procedure
    .input(
      v.object({
        meetingId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          in_meeting_files: v.array(
            v.partial(
              v.object({
                download_url: v.pipe(v.string(), v.description('URL to download the file.')),
                file_name: v.pipe(v.string(), v.description('Name of the file.')),
                file_size: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Size of the file in bytes.'),
                ),
              }),
            ),
          ),
          total_records: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The total number of files found.'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPastMeetingsMeetingIdInstances: t.procedure
    .input(
      v.object({
        meetingId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            meetings: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    start_time: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('Start time'),
                    ),
                    uuid: v.pipe(
                      v.string(),
                      v.description(
                        "Meeting UUID. Unique meeting ID. Each meeting instance will generate its own Meeting UUID (i.e., after a meeting ends, a new UUID will be generated for the next instance of the meeting). Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.\n\n",
                      ),
                    ),
                  }),
                ),
              ),
              v.description('List of ended meeting instances.'),
            ),
          }),
        ),
        v.description('List of Meetings'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPastMeetingsMeetingIdPolls: t.procedure
    .input(v.object({ meetingId: v.string() }))
    .output(
      v.partial(
        v.object({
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
          questions: v.array(
            v.partial(
              v.object({
                email: v.pipe(
                  v.string(),
                  v.description('Email address of the user who submitted answers to the poll.'),
                ),
                name: v.pipe(
                  v.string(),
                  v.description(
                    'Name of the user who submitted answers to the poll. If "anonymous" option is enabled for a poll, the participant\'s polling information will be kept anonymous and the value of `name` field will be "Anonymous Attendee".',
                  ),
                ),
                question_details: v.array(
                  v.partial(
                    v.object({
                      answer: v.pipe(v.string(), v.description('Answer submitted by the user.')),
                      date_time: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description(
                          'Date and time at which the answer to the poll was submitted.',
                        ),
                      ),
                      polling_id: v.pipe(
                        v.string(),
                        v.description('Unique identifier of the poll.'),
                      ),
                      question: v.pipe(
                        v.string(),
                        v.description('Question asked during the poll.'),
                      ),
                    }),
                  ),
                ),
              }),
            ),
          ),
          start_time: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The start time of the meeting.'),
          ),
          uuid: v.pipe(v.string(), v.description('Meeting UUID.')),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPastMeetingsMeetingUUID: t.procedure
    .input(v.object({ meetingUUID: v.string() }))
    .output(
      v.partial(
        v.object({
          duration: v.pipe(v.pipe(v.number(), v.integer()), v.description('Meeting duration.')),
          end_time: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Meeting end time (GMT).'),
          ),
          host_id: v.pipe(v.string(), v.description('Host ID.')),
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
          participants_count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of meeting participants.'),
          ),
          start_time: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Meeting start time (GMT).'),
          ),
          topic: v.pipe(v.string(), v.description('Meeting topic.')),
          total_minutes: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Sum of meeting minutes from all participants in the meeting.'),
          ),
          type: v.pipe(v.pipe(v.number(), v.integer()), v.description('Meeting type.')),
          user_email: v.pipe(v.string(), v.description('User email.')),
          user_name: v.pipe(v.string(), v.description('User display name.')),
          uuid: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Meeting UUID.'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPastMeetingsMeetingUUIDParticipants: t.procedure
    .input(
      v.object({
        meetingUUID: v.string(),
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
                    name: v.pipe(v.string(), v.description('Participant display name.')),
                    user_email: v.pipe(
                      v.string(),
                      v.description(
                        'Email address of the user. This field will be returned if the user logged into Zoom to join the meeting.',
                      ),
                    ),
                  }),
                ),
              ),
              v.description('Array of meeting participant objects.'),
            ),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
