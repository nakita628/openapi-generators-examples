import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const reportRouter = t.router({
  getReportActivities: t.procedure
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
          page_size: v.pipe(v.number(), v.integer()),
          next_page_token: v.string(),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            activity_logs: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    client_type: v.pipe(
                      v.string(),
                      v.description(
                        'The client interface type using which the activity was performed.',
                      ),
                    ),
                    email: v.pipe(
                      v.string(),
                      v.description('Email address of the user used for the activity. '),
                    ),
                    ip_address: v.pipe(
                      v.string(),
                      v.description("The IP address of the user's device."),
                    ),
                    time: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('Time during which the activity occurred. '),
                    ),
                    type: v.pipe(
                      v.string(),
                      v.description(
                        'The type of activity: <br>`Sign in`: Sign in activity by user.<br>`Sign out`: Sign out activity by user.',
                      ),
                    ),
                    version: v.pipe(v.string(), v.description('Zoom client version of the user.')),
                  }),
                ),
              ),
              v.description('Array of activity logs.'),
            ),
            from: v.pipe(
              v.string(),
              v.description(
                'Start date from which you want the activity logs report to be generated.',
              ),
            ),
            next_page_token: v.pipe(
              v.string(),
              v.description('Next page token is used to paginate through large result sets.'),
            ),
            page_size: v.pipe(
              v.string(),
              v.description('The number of records returned within a single API call.'),
            ),
            to: v.pipe(
              v.string(),
              v.description(
                'End date until which you want the activity logs report to be generated',
              ),
            ),
          }),
        ),
        v.description('Report object'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportCloudRecording: t.procedure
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
          }),
        ),
        v.partial(
          v.object({
            cloud_recording_storage: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    date: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('Date of the usage'),
                    ),
                    free_usage: v.pipe(v.string(), v.description('Free storage')),
                    plan_usage: v.pipe(v.string(), v.description('Paid storage')),
                    usage: v.pipe(v.string(), v.description('Storage used on the date')),
                  }),
                ),
              ),
              v.description('Array of cloud usage objects'),
            ),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportDaily: t.procedure
    .input(
      v.partial(
        v.object({ year: v.pipe(v.number(), v.integer()), month: v.pipe(v.number(), v.integer()) }),
      ),
    )
    .output(
      v.partial(
        v.object({
          dates: v.pipe(
            v.array(
              v.partial(
                v.object({
                  date: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                    ),
                    v.description('Date for this object.'),
                  ),
                  meeting_minutes: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of meeting minutes on this date.'),
                  ),
                  meetings: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of meetings on this date.'),
                  ),
                  new_users: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of new users on this date.'),
                  ),
                  participants: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of participants on this date.'),
                  ),
                }),
              ),
            ),
            v.description('Array of date objects.'),
          ),
          month: v.pipe(v.pipe(v.number(), v.integer()), v.description('Month for this report.')),
          year: v.pipe(v.pipe(v.number(), v.integer()), v.description('Year for this report.')),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportMeetingsMeetingId: t.procedure
    .input(v.object({ meetingId: v.string() }))
    .output(
      v.partial(
        v.object({
          custom_keys: v.pipe(
            v.pipe(
              v.array(
                v.partial(
                  v.object({
                    key: v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(64)),
                      v.description('Custom key associated with the user.'),
                    ),
                    value: v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(256)),
                      v.description('Value of the custom key associated with the user.'),
                    ),
                  }),
                ),
              ),
              v.maxLength(10),
            ),
            v.description('Custom keys and values assigned to the meeting.'),
          ),
          dept: v.pipe(v.string(), v.description('Department of the host.')),
          duration: v.pipe(v.pipe(v.number(), v.integer()), v.description('Meeting duration.')),
          end_time: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Meeting end time.'),
          ),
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
            v.description('Meeting start time.'),
          ),
          topic: v.pipe(v.string(), v.description('Meeting topic.')),
          total_minutes: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Number of meeting minutes. This represents the total amount of meeting minutes attended by each participant including the host, for meetings hosted by the user. For instance if there were one host(named A) and one participant(named B) in a meeting, the value of total_minutes would be calculated as below:\n\n**total_minutes** = Total Meeting Attendance Minutes of A + Total Meeting Attendance Minutes of B',
            ),
          ),
          tracking_fields: v.pipe(
            v.array(
              v.partial(
                v.object({
                  field: v.pipe(v.string(), v.description('Tracking fields type.')),
                  value: v.pipe(v.string(), v.description('Tracking fields value.')),
                }),
              ),
            ),
            v.description('Tracking fields.'),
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
            v.description(
              "Meeting UUID. Each meeting instance will generate its own UUID(i.e., after a meeting ends, a new UUID will be generated for the next instance of the meeting). Please double encode your UUID when using it for API calls if the UUID begins with a '/' or contains '//' in it.",
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportMeetingsMeetingIdParticipants: t.procedure
    .input(
      v.object({
        meetingId: v.string(),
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
                    customer_key: v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(15)),
                      v.description(
                        'Another identifier for the participant. Can be a number or characters, maximum length of 15 characters. ',
                      ),
                    ),
                    duration: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Participant duration.'),
                    ),
                    failover: v.pipe(
                      v.boolean(),
                      v.description('Indicates if failover happened during the meeting.'),
                    ),
                    id: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                        ),
                      ),
                      v.description(
                        'Universally unique identifier of the Participant. It is the same as the User ID of the participant if the participant joins the meeting by logging into Zoom. If the participant joins the meeting without logging in, the value of this field will be blank..',
                      ),
                    ),
                    join_time: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('Participant join time.'),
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
                    name: v.pipe(v.string(), v.description('Participant display name.')),
                    registrant_id: v.pipe(
                      v.string(),
                      v.description(
                        'Unique identifier of the registrant. This field is only returned if you entered "registrant_id" as the value of `include_fields` query parameter.',
                      ),
                    ),
                    user_email: v.pipe(v.string(), v.description('Participant email.')),
                    user_id: v.pipe(
                      v.string(),
                      v.description(
                        'Participant ID. This is a unique ID assigned to the participant joining a meeting and is valid for that meeting only.',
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
  getReportMeetingsMeetingIdPolls: t.procedure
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
          questions: v.pipe(
            v.array(
              v.partial(
                v.object({
                  email: v.pipe(v.string(), v.description('Participant email.')),
                  name: v.pipe(
                    v.string(),
                    v.description(
                      'Participant display name.<br> If "anonymous" option is enabled for a [poll](https://support.zoom.us/hc/en-us/articles/213756303-Polling-for-Meet), the participant\'s polling information will be kept anonymous and the value of `name` field will be "Anonymous Attendee".',
                    ),
                  ),
                  question_details: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          answer: v.pipe(v.string(), v.description('Given answer.')),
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
                          question: v.pipe(v.string(), v.description('Asked question.')),
                        }),
                      ),
                    ),
                    v.description('Array of questions from user.'),
                  ),
                }),
              ),
            ),
            v.description('Array of meeting question objects.'),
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
          uuid: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              "Meeting UUID. Each meeting instance will generate its own UUID(i.e., after a meeting ends, a new UUID will be generated for the next instance of the meeting). Please double encode your UUID when using it for API calls if the UUID begins with a '/' or contains '//' in it.",
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportOperationlogs: t.procedure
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
        category_type: v.optional(
          v.picklist([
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
                    action: v.pipe(v.string(), v.description('Action')),
                    category_type: v.pipe(v.string(), v.description('Category type')),
                    operation_detail: v.pipe(v.string(), v.description('Operation detail')),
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
  getReportTelephone: t.procedure
    .input(
      v.object({
        type: v.optional(v.union([v.literal(1), v.literal(3)])),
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
        page_number: v.optional(v.pipe(v.number(), v.integer()), 1),
        next_page_token: v.optional(v.string()),
      }),
    )
    .output(
      v.intersect([
        v.object({
          from: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              v.description('Start date for this report.'),
            ),
          ),
          next_page_token: v.pipe(
            v.optional(v.pipe(v.number(), v.integer()), 1),
            v.description('The page number of the current results.'),
          ),
          page_count: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The number of pages returned for the request made.'),
            ),
          ),
          page_size: v.pipe(
            v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
            v.description('The number of records returned with a single API call.'),
          ),
          to: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              v.description('End date for this report.'),
            ),
          ),
          total_records: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The total number of all the records available across pages.'),
            ),
          ),
        }),
        v.partial(
          v.object({
            telephony_usage: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    call_in_number: v.pipe(v.string(), v.description("Caller's call-in number.")),
                    country_name: v.pipe(v.string(), v.description('Country name.')),
                    dept: v.pipe(v.string(), v.description('User department.')),
                    duration: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Call leg duration'),
                    ),
                    end_time: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('Call leg end time'),
                    ),
                    host_email: v.pipe(v.string(), v.description('User email.')),
                    host_id: v.pipe(v.string(), v.description('The user ID of the meeting host.')),
                    host_name: v.pipe(v.string(), v.description('User display name.')),
                    meeting_id: v.pipe(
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
                    meeting_type: v.pipe(v.string(), v.description('Meeting type.')),
                    phone_number: v.pipe(v.string(), v.description('Toll-free telephone number. ')),
                    rate: v.pipe(v.number(), v.description('Calling rate for the telephone call.')),
                    signaled_number: v.pipe(
                      v.string(),
                      v.description('The number that is signaled to Zoom. '),
                    ),
                    start_time: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('Call leg start time'),
                    ),
                    total: v.pipe(
                      v.number(),
                      v.description(
                        'Total cost (USD) for Call Out. Calculated as plan rate by duration.',
                      ),
                    ),
                    type: v.pipe(
                      v.picklist([
                        'toll-free',
                        'call-out',
                        'call-in',
                        'US toll-number',
                        'global toll-number',
                        'premium',
                        'premium call-in',
                      ]),
                      v.description('Call type.'),
                    ),
                    uuid: v.pipe(v.string(), v.description('Meeting UUID.')),
                  }),
                ),
              ),
              v.description('Array of telephony objects.'),
            ),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportUsers: t.procedure
    .input(
      v.object({
        type: v.optional(v.picklist(['active', 'inactive'])),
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
        page_number: v.optional(v.pipe(v.number(), v.integer()), 1),
        next_page_token: v.optional(v.string()),
      }),
    )
    .output(
      v.intersect([
        v.object({
          from: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              v.description('Start date for this report.'),
            ),
          ),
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
          to: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              v.description('End date for this report.'),
            ),
          ),
          total_records: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The total number of all the records available across pages.'),
            ),
          ),
        }),
        v.partial(
          v.object({
            total_meeting_minutes: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of meeting minutes for this range.'),
            ),
            total_meetings: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of meetings for this range.'),
            ),
            total_participants: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of participants for this range.'),
            ),
            users: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    custom_attributes: v.pipe(
                      v.partial(
                        v.object({
                          key: v.pipe(
                            v.string(),
                            v.description('Identifier for the custom attribute.'),
                          ),
                          name: v.pipe(v.string(), v.description('Name of the custom attribute.')),
                          value: v.pipe(
                            v.string(),
                            v.description('Value of the custom attribute.'),
                          ),
                        }),
                      ),
                      v.description('Custom attribute(s) that have been assigned to the user.'),
                    ),
                    dept: v.pipe(v.string(), v.description('User department.')),
                    email: v.pipe(v.string(), v.description('User email.')),
                    id: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                        ),
                      ),
                      v.description('User ID.'),
                    ),
                    meeting_minutes: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Number of meeting minutes for user.'),
                    ),
                    meetings: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Number of meetings for user.'),
                    ),
                    participants: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Number of participants in meetings for user.'),
                    ),
                    type: v.pipe(v.pipe(v.number(), v.integer()), v.description('User type.')),
                    user_name: v.pipe(v.string(), v.description('User display name.')),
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
  getReportUsersUserIdMeetings: t.procedure
    .input(
      v.object({
        userId: v.string(),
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
        type: v.optional(v.picklist(['past', 'pastOne']), 'past'),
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
            page_number: v.pipe(
              v.optional(v.pipe(v.number(), v.integer()), 1),
              v.description(
                '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
              ),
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
            from: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              v.description('Start date for this report.'),
            ),
            meetings: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    custom_keys: v.pipe(
                      v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              key: v.pipe(
                                v.pipe(v.string(), v.maxCodePoints(64)),
                                v.description('Custom key associated with the user.'),
                              ),
                              value: v.pipe(
                                v.pipe(v.string(), v.maxCodePoints(256)),
                                v.description('Value of the custom key associated with the user.'),
                              ),
                            }),
                          ),
                        ),
                        v.maxLength(10),
                      ),
                      v.description('Custom keys and values assigned to the meeting.'),
                    ),
                    duration: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Meeting duration.'),
                    ),
                    end_time: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('Meeting end time.'),
                    ),
                    id: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-):            Unique identifier of the meeting in "**long**" format(represented as int64\ndata type in JSON), also known as the meeting number.\n',
                      ),
                    ),
                    participants_count: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Number of meeting participants.'),
                    ),
                    source: v.pipe(
                      v.string(),
                      v.description(
                        'Indicates whether the meeting was created directly through Zoom or through an API request.',
                      ),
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
                    total_minutes: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Sum of meeting minutes from all participants in the meeting.'),
                    ),
                    type: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        '\nMeeting Type:<br> `1` - Instant Meeting<br> `2` - Scheduled Meeting<br> `3` - Recurring Meeting with no fixed time.<br>\n`4` - This value is returned if the meeting was started using a Personal Meeting ID. <br>\n`8` - Recurring Meeting with a fixed time. ',
                      ),
                    ),
                    user_email: v.pipe(v.string(), v.description('User email.')),
                    user_name: v.pipe(v.string(), v.description('User display name.')),
                    uuid: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                        ),
                      ),
                      v.description(
                        "Meeting UUID. Each meeting instance will generate its own UUID(i.e., after a meeting ends, a new UUID will be generated for the next instance of the meeting). Please double encode your UUID when using it for API calls if the UUID begins with a '/' or contains '//' in it.",
                      ),
                    ),
                  }),
                ),
              ),
              v.description('Array of meeting objects.'),
            ),
            next_page_token: v.pipe(
              v.string(),
              v.description(
                'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
              ),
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
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportWebinarsWebinarId: t.procedure
    .input(v.object({ webinarId: v.string() }))
    .output(
      v.partial(
        v.object({
          custom_keys: v.pipe(
            v.pipe(
              v.array(
                v.partial(
                  v.object({
                    key: v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(64)),
                      v.description('Custom key associated with the user.'),
                    ),
                    value: v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(256)),
                      v.description('Value of the custom key associated with the user.'),
                    ),
                  }),
                ),
              ),
              v.maxLength(10),
            ),
            v.description('Custom keys and values assigned to the meeting.'),
          ),
          dept: v.pipe(v.string(), v.description('Department of the host.')),
          duration: v.pipe(v.pipe(v.number(), v.integer()), v.description('Meeting duration.')),
          end_time: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Meeting end time.'),
          ),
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
            v.description('Meeting start time.'),
          ),
          topic: v.pipe(v.string(), v.description('Meeting topic.')),
          total_minutes: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Number of Webinar minutes. This represents the total amount of Webinar minutes attended by each participant including the host, for a Webinar hosted by the user. For instance if there were one host(named A) and one participant(named B) in a Webinar, the value of total_minutes would be calculated as below:\n\n**total_minutes** = Total Webinar Attendance Minutes of A + Total Webinar Attendance Minutes of B',
            ),
          ),
          tracking_fields: v.pipe(
            v.array(
              v.partial(
                v.object({
                  field: v.pipe(v.string(), v.description('Tracking fields type.')),
                  value: v.pipe(v.string(), v.description('Tracking fields value.')),
                }),
              ),
            ),
            v.description('Tracking fields.'),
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
            v.description(
              "Webinar UUID. Each webinar instance will generate its own UUID(i.e., after a meeting ends, a new UUID will be generated when the next instance of the webinar starts). Double encode the UUID when using it for API calls if the UUID begins with a '/' or contains '//' in it.",
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportWebinarsWebinarIdParticipants: t.procedure
    .input(
      v.object({
        webinarId: v.string(),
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
                    customer_key: v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(15)),
                      v.description(
                        'Another identifier for the participant. Can be a number or characters, maximum length of 15 characters. ',
                      ),
                    ),
                    duration: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Participant duration.'),
                    ),
                    failover: v.pipe(
                      v.boolean(),
                      v.description('Indicates if failover happened during the webinar.'),
                    ),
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
                    join_time: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('Participant join time.'),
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
                    name: v.pipe(v.string(), v.description('Participant display name.')),
                    user_email: v.pipe(v.string(), v.description('Participant email.')),
                    user_id: v.pipe(
                      v.string(),
                      v.description(
                        'Participant ID. This is a unique ID assigned to the participant joining the webinar and is valid for that webinar only.',
                      ),
                    ),
                  }),
                ),
              ),
              v.description('Array of webinar participant objects.'),
            ),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportWebinarsWebinarIdPolls: t.procedure
    .input(v.object({ webinarId: v.string() }))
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
              'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
            ),
          ),
          questions: v.pipe(
            v.array(
              v.partial(
                v.object({
                  email: v.pipe(v.string(), v.description('Participant email.')),
                  name: v.pipe(
                    v.string(),
                    v.description(
                      'Participant display name.<br><br> If the poll was created as an anonymous poll, participant\'s information will remain anonymous and the value of the `name` field will be "Anonymous Attendee".',
                    ),
                  ),
                  question_details: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          answer: v.pipe(v.string(), v.description('Given answer.')),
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
                          question: v.pipe(v.string(), v.description('Asked question.')),
                        }),
                      ),
                    ),
                    v.description('Array of questions from user.'),
                  ),
                }),
              ),
            ),
            v.description('Array of webinar question objects.'),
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
          uuid: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              "Webinar UUID. Each webinar instance will generate its own UUID(i.e., after a Webinar ends, a new UUID will be generated for the next instance of the Webinar). Please double encode your UUID when using it for API calls if the UUID begins with a '/' or contains '//' in it.",
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportWebinarsWebinarIdQa: t.procedure
    .input(v.object({ webinarId: v.string() }))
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
              'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
            ),
          ),
          questions: v.pipe(
            v.array(
              v.partial(
                v.object({
                  email: v.pipe(v.string(), v.description('Participant email.')),
                  name: v.pipe(
                    v.string(),
                    v.description(
                      'Participant display name.<br> \n\nIf anonymous [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Getting-Started-with-Question-Answer) option is enabled and if a participant submits the Q&A without providing their name, the value of the `name` field will be "Anonymous Attendee".',
                    ),
                  ),
                  question_details: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          answer: v.pipe(v.string(), v.description('Given answer.')),
                          question: v.pipe(v.string(), v.description('Asked question.')),
                        }),
                      ),
                    ),
                    v.description('Array of questions from user.'),
                  ),
                }),
              ),
            ),
            v.description('Array of webinar question objects.'),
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
          uuid: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              "Webinar UUID. Each Webinar instance will generate its own UUID(i.e., after a Webinar ends, a new UUID will be generated for the next instance of the Webinar). Please double encode your UUID when using it for API calls if the UUID begins with a '/' or contains '//' in it.",
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
