import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const metricsRouter = t.router({
  getMetricsClientFeedback: t.procedure
    .input(z.object({ from: z.iso.date(), to: z.iso.date() }))
    .output(
      z.object({
        client_feedbacks: z
          .array(
            z.object({
              feedback_id: z.string().meta({ description: 'Feedback Id' }).exactOptional(),
              feedback_name: z.string().meta({ description: 'Feedback Name' }).exactOptional(),
              participants_count: z
                .int()
                .meta({ description: 'The number of participants that upvoted the feedback.' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        from: z.iso.date().meta({ description: 'Start date for this report' }).exactOptional(),
        to: z.iso.date().meta({ description: 'End date for this report' }).exactOptional(),
        total_records: z
          .int()
          .meta({ description: 'The number of all records available across pages' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsClientFeedbackFeedbackId: t.procedure
    .input(
      z.object({
        feedbackId: z.string(),
        from: z.iso.date().exactOptional(),
        to: z.iso.date().exactOptional(),
        page_size: z.int().default(30).exactOptional(),
        next_page_token: z.string().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z.intersection(
          z.object({
            from: z.iso.date().meta({ description: 'Start date for this report' }).exactOptional(),
            to: z.iso.date().meta({ description: 'End date for this report' }).exactOptional(),
          }),
          z
            .object({
              next_page_token: z
                .string()
                .meta({
                  description:
                    'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of the available result list exceeds the page size. The expiration period is 15 minutes.',
                })
                .exactOptional(),
              page_size: z
                .int()
                .max(300)
                .default(30)
                .meta({ description: 'The amount of records returns within a single API call. ' })
                .exactOptional(),
            })
            .meta({ description: 'Pagination object.' }),
        ),
        z.object({
          client_feedback_details: z
            .array(
              z.object({
                email: z
                  .string()
                  .meta({ description: 'Email address of the participant.' })
                  .exactOptional(),
                meeting_id: z.string().meta({ description: 'Meeting ID' }).exactOptional(),
                participant_name: z
                  .string()
                  .meta({ description: 'Participant Name' })
                  .exactOptional(),
                time: z.iso
                  .datetime({ offset: true })
                  .meta({
                    description: 'Time at which the feedback was submitted by the participant.',
                  })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsClientSatisfaction: t.procedure
    .input(z.object({ from: z.iso.date().exactOptional(), to: z.iso.date().exactOptional() }))
    .output(
      z.object({
        client_satisfaction: z
          .array(
            z.object({
              date: z.iso.date().meta({ description: 'Date of the report.' }).exactOptional(),
              good_count: z
                .int()
                .meta({ description: 'The total number of "thumbs up" received for this meeting.' })
                .exactOptional(),
              none_count: z
                .int()
                .meta({
                  description:
                    "The total number of attendees who didn't submit any response (neither thumbs up nor thumbs down).",
                })
                .exactOptional(),
              not_good_count: z
                .int()
                .meta({
                  description: 'The total number of "thumbs down" received for this meeting.',
                })
                .exactOptional(),
              satisfaction_percent: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description:
                    'Satisfaction Percentage.\nThe satisfaction percentage is calculated as `(good_count + none_count)` / `total_count`.',
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        from: z.iso
          .date()
          .meta({ description: "Start date for this report in 'yyyy-mm-dd' format." })
          .exactOptional(),
        to: z.iso
          .date()
          .meta({ description: "End date for this report in 'yyyy-mm-dd' format." })
          .exactOptional(),
        total_records: z
          .int()
          .meta({ description: 'The total number of records available across all pages.' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsCrc: t.procedure
    .input(z.object({ from: z.iso.date(), to: z.iso.date() }))
    .output(
      z.intersection(
        z.object({
          from: z.iso.date().meta({ description: 'Start date for this report.' }).exactOptional(),
          to: z.iso.date().meta({ description: 'End date for this report.' }).exactOptional(),
        }),
        z.object({
          crc_ports_usage: z
            .array(
              z.object({
                crc_ports_hour_usage: z
                  .array(
                    z.object({
                      hour: z
                        .string()
                        .meta({
                          description:
                            'Hour in the day, during which the CRC was used. For example if the CRC was used at 11 pm, the value of this field will be 23.',
                        })
                        .exactOptional(),
                      max_usage: z
                        .int()
                        .meta({
                          description:
                            'The maximum number of concurrent ports that are being used in that hour.',
                        })
                        .exactOptional(),
                      total_usage: z
                        .int()
                        .meta({
                          description: 'The total number of H.323/SIP connections in that hour.',
                        })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                date_time: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'The date and time of the port usage.' })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsIm: t.procedure
    .input(
      z.object({
        from: z.iso.date(),
        to: z.iso.date(),
        page_size: z.int().max(300).default(30).exactOptional(),
        next_page_token: z.string().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z.intersection(
          z.object({
            from: z.iso.date().meta({ description: 'Start date for this report.' }).exactOptional(),
            to: z.iso.date().meta({ description: 'End date for this report.' }).exactOptional(),
          }),
          z
            .object({
              next_page_token: z
                .string()
                .meta({
                  description:
                    'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                })
                .exactOptional(),
              page_count: z
                .int()
                .meta({ description: 'The number of pages returned for the request made.' })
                .exactOptional(),
              page_size: z
                .int()
                .max(300)
                .default(30)
                .meta({ description: 'The number of records returned within a single API call.' })
                .exactOptional(),
              total_records: z
                .int()
                .meta({ description: 'The number of all records available across pages.' })
                .exactOptional(),
            })
            .meta({ description: 'Pagination object.' }),
        ),
        z.object({
          users: z
            .array(
              z.object({
                calls_receive: z
                  .int()
                  .meta({
                    description: 'Total number of instant meeting calls received by the user.',
                  })
                  .exactOptional(),
                calls_send: z
                  .int()
                  .meta({ description: 'Total number of instant meeting calls made by the user.' })
                  .exactOptional(),
                email: z.email().meta({ description: 'User email.' }).exactOptional(),
                emoji_receive: z
                  .int()
                  .meta({ description: 'Total number of emojis received by the user.' })
                  .exactOptional(),
                emoji_send: z
                  .int()
                  .meta({ description: 'Total number of emojis sent by the user.' })
                  .exactOptional(),
                files_receive: z
                  .int()
                  .meta({ description: 'Total number of files received by the user.' })
                  .exactOptional(),
                files_send: z
                  .int()
                  .meta({ description: 'Total number of files sent by the user.' })
                  .exactOptional(),
                group_receive: z
                  .int()
                  .meta({
                    description: 'Total number of messages received by the user in channels.',
                  })
                  .exactOptional(),
                group_send: z
                  .int()
                  .meta({ description: 'Total number of messages sent by the user in channels.' })
                  .exactOptional(),
                images_receive: z
                  .int()
                  .meta({ description: 'Total number of images received by the user.' })
                  .exactOptional(),
                images_send: z
                  .int()
                  .meta({ description: 'Total number of images sent by the user.' })
                  .exactOptional(),
                total_receive: z
                  .int()
                  .meta({ description: 'Total number of messages received by the user.' })
                  .exactOptional(),
                total_send: z
                  .int()
                  .meta({ description: 'Total number of messages sent by the user.' })
                  .exactOptional(),
                user_id: z.string().meta({ description: 'User ID.' }).exactOptional(),
                user_name: z.string().meta({ description: 'User display name.' }).exactOptional(),
                videos_receive: z
                  .int()
                  .meta({ description: 'Total number of video files received by the user. ' })
                  .exactOptional(),
                videos_send: z
                  .int()
                  .meta({ description: 'Total number of video files sent by the user.' })
                  .exactOptional(),
                voice_receive: z
                  .int()
                  .meta({ description: 'Total number of voice files received by the user.' })
                  .exactOptional(),
                voice_send: z
                  .int()
                  .meta({ description: 'Total number of voice files sent by the user.' })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsIssuesZoomrooms: t.procedure
    .input(z.object({ from: z.iso.date(), to: z.iso.date() }))
    .output(
      z.intersection(
        z.object({
          from: z.iso.date().meta({ description: 'Start date for this report' }).exactOptional(),
          to: z.iso.date().meta({ description: 'End date for this report' }).exactOptional(),
          total_records: z
            .int()
            .meta({ description: 'The number of all records available across pages' })
            .exactOptional(),
        }),
        z.object({
          zoom_rooms: z
            .array(
              z.object({
                id: z.string().meta({ description: 'Zoom Room ID' }).exactOptional(),
                issues_count: z
                  .int()
                  .meta({ description: 'Issue Count of Zoom Room' })
                  .exactOptional(),
                room_name: z.string().meta({ description: 'Zoom Room Name' }).exactOptional(),
              }),
            )
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsIssuesZoomroomsZoomroomId: t.procedure
    .input(
      z.object({
        zoomroomId: z.string(),
        from: z.iso.date(),
        to: z.iso.date(),
        page_size: z.int().max(300).default(30).exactOptional(),
        next_page_token: z.string().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z.intersection(
          z.object({
            from: z.iso.date().meta({ description: 'Start date for this report' }).exactOptional(),
            to: z.iso.date().meta({ description: 'End date for this report' }).exactOptional(),
          }),
          z
            .object({
              next_page_token: z
                .string()
                .meta({
                  description:
                    'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                })
                .exactOptional(),
              page_count: z
                .int()
                .meta({ description: 'The number of pages returned for the request made.' })
                .exactOptional(),
              page_size: z
                .int()
                .max(300)
                .default(30)
                .meta({ description: 'The number of records returned within a single API call.' })
                .exactOptional(),
              total_records: z
                .int()
                .meta({ description: 'The number of all records available across pages.' })
                .exactOptional(),
            })
            .meta({ description: 'Pagination object.' }),
        ),
        z.object({
          issue_details: z
            .array(
              z.object({
                issue: z
                  .string()
                  .meta({
                    description:
                      'Zoom Room Issue Detail.<br> The value of the this field could be one of the following:<br>\n* `Room Controller disconnected`<br>\n* `Room Controller connected`\n* `Selected camera has disconnected`\n* `Selected camera is reconnected`\n* `Selected microphone has disconnected`\n* `Selected microphone is reconnected`\n* `Selected speaker has disconnected`\n* `Selected speaker is reconnected`\n* `Zoom room is offline`\n* `Zoom room is online`\n* `High CPU usage is detected`\n* `Low bandwidth network is detected`\n* `{name} battery is low`\n* `{name} battery is normal`\n* `{name} disconnected`\n* `{name} connected`\n* `{name} is not charging`\n\nPossible values for {name}: <br>\n* Zoom Rooms Computer \n* Controller\n* Scheduling Display',
                  })
                  .exactOptional(),
                time: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Time at which the issue was encountered.' })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsMeetings: t.procedure
    .input(
      z.object({
        type: z.enum(['past', 'pastOne', 'live']).default('live').exactOptional(),
        from: z.iso.date(),
        to: z.iso.date(),
        page_size: z.int().max(300).default(30).exactOptional(),
        next_page_token: z.string().exactOptional(),
        include_fields: z.literal('tracking_fields').exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z.intersection(
          z.object({
            from: z.iso
              .date()
              .meta({ description: "Start date for this report in 'yyyy-mm-dd' format." })
              .exactOptional(),
            to: z.iso
              .date()
              .meta({ description: "End date for this report in 'yyyy-mm-dd' format." })
              .exactOptional(),
          }),
          z
            .object({
              next_page_token: z
                .string()
                .meta({
                  description:
                    'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                })
                .exactOptional(),
              page_count: z
                .int()
                .meta({ description: 'The number of pages returned for the request made.' })
                .exactOptional(),
              page_size: z
                .int()
                .max(300)
                .default(30)
                .meta({ description: 'The number of records returned within a single API call.' })
                .exactOptional(),
              total_records: z
                .int()
                .meta({ description: 'The number of all records available across pages.' })
                .exactOptional(),
            })
            .meta({ description: 'Pagination object.' }),
        ),
        z.object({
          meetings: z
            .array(
              z
                .object({
                  custom_keys: z
                    .array(
                      z.object({
                        key: z
                          .string()
                          .max(64)
                          .meta({ description: 'Custom key associated with the meeting.' })
                          .exactOptional(),
                        value: z
                          .string()
                          .max(256)
                          .meta({
                            description: 'Value of the custom key associated with the meeting.',
                          })
                          .exactOptional(),
                      }),
                    )
                    .max(10)
                    .meta({ description: 'Custom keys and values assigned to the meeting.' })
                    .exactOptional(),
                  dept: z.string().meta({ description: 'Department of the host.' }).exactOptional(),
                  duration: z
                    .string()
                    .meta({
                      description:
                        'Meeting duration. Formatted as hh:mm:ss, for example: `16:08` for 16 minutes and 8 seconds.',
                    })
                    .exactOptional(),
                  email: z
                    .string()
                    .meta({ description: 'Email address of the host.' })
                    .exactOptional(),
                  end_time: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'Meeting end time.' })
                    .exactOptional(),
                  has_3rd_party_audio: z
                    .boolean()
                    .meta({
                      description:
                        'Indicates whether or not [third party audio](https://support.zoom.us/hc/en-us/articles/202470795-3rd-Party-Audio-Conference) was used in the meeting.',
                    })
                    .exactOptional(),
                  has_pstn: z
                    .boolean()
                    .meta({
                      description: 'Indicates whether or not the PSTN was used in the meeting.',
                    })
                    .exactOptional(),
                  has_recording: z
                    .boolean()
                    .meta({
                      description:
                        'Indicates whether or not the recording feature was used in the meeting. ',
                    })
                    .exactOptional(),
                  has_screen_share: z
                    .boolean()
                    .meta({
                      description:
                        'Indicates whether or not screenshare feature was used in the meeting.',
                    })
                    .exactOptional(),
                  has_sip: z
                    .boolean()
                    .meta({
                      description: 'Indicates whether or not someone joined the meeting using SIP.',
                    })
                    .exactOptional(),
                  has_video: z
                    .boolean()
                    .meta({
                      description: 'Indicates whether or not video was used in the meeting.',
                    })
                    .exactOptional(),
                  has_voip: z
                    .boolean()
                    .meta({ description: 'Indicates whether or not VoIP was used in the meeting.' })
                    .exactOptional(),
                  host: z.string().meta({ description: 'Host display name.' }).exactOptional(),
                  id: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description:
                        '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
                    })
                    .exactOptional(),
                  in_room_participants: z
                    .int()
                    .meta({ description: 'The number of Zoom Room participants in the meeting.' })
                    .exactOptional(),
                  participants: z
                    .int()
                    .meta({ description: 'Meeting participant count.' })
                    .exactOptional(),
                  start_time: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'Meeting start time.' })
                    .exactOptional(),
                  topic: z.string().meta({ description: 'Meeting topic.' }).exactOptional(),
                  tracking_fields: z
                    .array(
                      z.object({
                        field: z
                          .string()
                          .max(64)
                          .meta({ description: 'Label of the tracking field.' })
                          .exactOptional(),
                        value: z
                          .string()
                          .max(256)
                          .meta({ description: 'Value of the tracking field.' })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'Tracking fields and values assigned to the meeting.' })
                    .exactOptional(),
                  user_type: z
                    .string()
                    .meta({ description: 'License type of the user.' })
                    .exactOptional(),
                  uuid: z
                    .uuid()
                    .meta({
                      description:
                        "Meeting UUID. Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.",
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Meeting metric details.' }),
            )
            .meta({ description: 'Array of meeting objects.' })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsMeetingsMeetingId: t.procedure
    .input(
      z.object({
        meetingId: z.string(),
        type: z.enum(['past', 'pastOne', 'live']).default('live').exactOptional(),
      }),
    )
    .output(
      z
        .object({
          custom_keys: z
            .array(
              z.object({
                key: z
                  .string()
                  .max(64)
                  .meta({ description: 'Custom key associated with the meetinh.' })
                  .exactOptional(),
                value: z
                  .string()
                  .max(256)
                  .meta({ description: 'Value of the custom key associated with the meeting.' })
                  .exactOptional(),
              }),
            )
            .max(10)
            .meta({ description: 'Custom keys and values assigned to the meeting.' })
            .exactOptional(),
          dept: z.string().meta({ description: 'Department of the host.' }).exactOptional(),
          duration: z.string().meta({ description: 'Meeting duration.' }).exactOptional(),
          email: z.string().meta({ description: 'Email address of the host.' }).exactOptional(),
          end_time: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Meeting end time.' })
            .exactOptional(),
          has_3rd_party_audio: z
            .boolean()
            .meta({
              description:
                'Indicates whether or not [third party audio](https://support.zoom.us/hc/en-us/articles/202470795-3rd-Party-Audio-Conference) was used in the meeting.',
            })
            .exactOptional(),
          has_pstn: z
            .boolean()
            .meta({ description: 'Indicates whether or not the PSTN was used in the meeting.' })
            .exactOptional(),
          has_recording: z
            .boolean()
            .meta({
              description:
                'Indicates whether or not the recording feature was used in the meeting. ',
            })
            .exactOptional(),
          has_screen_share: z
            .boolean()
            .meta({
              description: 'Indicates whether or not screenshare feature was used in the meeting.',
            })
            .exactOptional(),
          has_sip: z
            .boolean()
            .meta({ description: 'Indicates whether or not someone joined the meeting using SIP.' })
            .exactOptional(),
          has_video: z
            .boolean()
            .meta({ description: 'Indicates whether or not video was used in the meeting.' })
            .exactOptional(),
          has_voip: z
            .boolean()
            .meta({ description: 'Indicates whether or not VoIP was used in the meeting.' })
            .exactOptional(),
          host: z.string().meta({ description: 'Host display name.' }).exactOptional(),
          id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
            })
            .exactOptional(),
          in_room_participants: z
            .int()
            .meta({ description: 'The number of Zoom Room participants in the meeting.' })
            .exactOptional(),
          participants: z.int().meta({ description: 'Meeting participant count.' }).exactOptional(),
          start_time: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Meeting start time.' })
            .exactOptional(),
          topic: z.string().meta({ description: 'Meeting topic.' }).exactOptional(),
          user_type: z.string().meta({ description: 'License type of the user.' }).exactOptional(),
          uuid: z
            .uuid()
            .meta({
              description:
                "Meeting UUID. Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.",
            })
            .exactOptional(),
        })
        .meta({ description: 'Meeting metric details.' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsMeetingsMeetingIdParticipants: t.procedure
    .input(
      z.object({
        meetingId: z.string(),
        type: z.enum(['past', 'pastOne', 'live']).default('live').exactOptional(),
        page_size: z.int().max(300).default(30).exactOptional(),
        next_page_token: z.string().exactOptional(),
        include_fields: z.literal('registrant_id').exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z
          .object({
            next_page_token: z
              .string()
              .meta({
                description:
                  'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
              })
              .exactOptional(),
            page_count: z
              .int()
              .meta({ description: 'The number of pages returned for the request made.' })
              .exactOptional(),
            page_size: z
              .int()
              .max(300)
              .default(30)
              .meta({ description: 'The number of records returned within a single API call.' })
              .exactOptional(),
            total_records: z
              .int()
              .meta({ description: 'The number of all records available across pages.' })
              .exactOptional(),
          })
          .meta({ description: 'Pagination object.' }),
        z.object({
          participants: z
            .array(
              z.object({
                audio_quality: z
                  .enum([' ', 'good', 'fair', 'poor', 'bad'])
                  .meta({ description: 'Audio quality of the participant.' })
                  .exactOptional(),
                camera: z
                  .string()
                  .meta({
                    description: 'The type of camera used by participant during the meeting.',
                  })
                  .exactOptional(),
                connection_type: z
                  .string()
                  .meta({ description: 'Participant connection type.' })
                  .exactOptional(),
                customer_key: z
                  .string()
                  .max(15)
                  .meta({
                    description:
                      'Another identifier for the participant. Can be a number or characters, maximum length of 15 characters. ',
                  })
                  .exactOptional(),
                data_center: z
                  .string()
                  .meta({ description: "Data Center where participant's meeting data is stored." })
                  .exactOptional(),
                device: z
                  .string()
                  .meta({
                    description:
                      'The type of device using which the participant joined the meeting. The possible values for this field are:\n* `Phone`: Participant joined via PSTN.\n* `H.323/SIP`: Participant joined via an H.323 or SIP device.\n* `Windows`: Participant joined via VoIP using a Windows device.\n* `Mac`: Participant joined via VoIP using a Mac device.\n* `iOS`: Participant joined via VoIP using an iOS device.\n* `Android`: Participant joined via VoIP using an Android device.',
                  })
                  .exactOptional(),
                domain: z
                  .string()
                  .meta({ description: "Participant's PC domain." })
                  .exactOptional(),
                email: z
                  .email()
                  .meta({ description: 'Email address of the participant.' })
                  .exactOptional(),
                harddisk_id: z
                  .string()
                  .meta({ description: "Participant's hard disk ID." })
                  .exactOptional(),
                id: z
                  .uuid()
                  .meta({
                    description:
                      'Universally unique identifier of the Participant. It is the same as the User ID of the participant if the participant joins the meeting by logging into Zoom. If the participant joins the meeting without logging in, the value of this field will be blank.',
                  })
                  .exactOptional(),
                in_room_participants: z
                  .int()
                  .meta({ description: 'The number of participants who joined via Zoom Room.' })
                  .exactOptional(),
                ip_address: z
                  .string()
                  .meta({ description: "Participant's IP address." })
                  .exactOptional(),
                join_time: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'The time at which participant joined the meeting.' })
                  .exactOptional(),
                leave_reason: z
                  .string()
                  .meta({ description: 'Possible reasons for why participant left the meeting.' })
                  .exactOptional(),
                leave_time: z.iso
                  .datetime({ offset: true })
                  .meta({
                    description:
                      'The time at which a participant left the meeting. For live meetings, this field will only be returned if a participant has left the ongoing meeting.',
                  })
                  .exactOptional(),
                location: z
                  .string()
                  .meta({ description: "Participant's location." })
                  .exactOptional(),
                mac_addr: z
                  .string()
                  .meta({ description: "Participant's MAC address." })
                  .exactOptional(),
                microphone: z
                  .string()
                  .meta({
                    description: 'The type of Microphone that participant used during the meeting.',
                  })
                  .exactOptional(),
                network_type: z
                  .enum(['Wired', 'Wifi', 'PPP', 'Cellular (3G and 4G)', 'Others'])
                  .meta({ description: "Participant's network type." })
                  .exactOptional(),
                pc_name: z
                  .string()
                  .meta({ description: "Name of Participant's PC." })
                  .exactOptional(),
                recording: z
                  .boolean()
                  .meta({
                    description: 'Indicates whether or not recording was used during the meeting.',
                  })
                  .exactOptional(),
                registrant_id: z
                  .string()
                  .meta({
                    description:
                      'Unique identifier of the registrant. This field is only returned if you entered "registrant_id" as the value of `include_fields` query parameter. This is not supported for `live` meeting types.',
                  })
                  .exactOptional(),
                screen_share_quality: z
                  .enum([' ', 'good', 'fair', 'poor', 'bad'])
                  .meta({ description: 'Screen share quality of the participant.' })
                  .exactOptional(),
                share_application: z
                  .boolean()
                  .meta({
                    description:
                      'Indicates whether or not a user selected to share an iPhone/iPad app during the screenshare. ',
                  })
                  .exactOptional(),
                share_desktop: z
                  .boolean()
                  .meta({
                    description:
                      'Indicates whether or not a user selected to share their desktop during the screenshare. ',
                  })
                  .exactOptional(),
                share_whiteboard: z
                  .boolean()
                  .meta({
                    description:
                      'Indicates whether or not a user selected to share their whiteboard during the screenshare. ',
                  })
                  .exactOptional(),
                speaker: z
                  .string()
                  .meta({ description: 'The type of speaker participant used during the meeting.' })
                  .exactOptional(),
                status: z
                  .enum(['in_meeting', 'in_waiting_room'])
                  .meta({
                    description:
                      'Indicates whether the participant is in the waiting room or in the meeting. \n\nThe value of this field can be `in_meeting` or `in_waiting_room`.',
                  })
                  .exactOptional(),
                user_id: z
                  .string()
                  .meta({
                    description:
                      'Participant ID. This is a unique ID assigned to the participant joining a meeting and is valid for that meeting only.',
                  })
                  .exactOptional(),
                user_name: z
                  .string()
                  .meta({ description: 'Participant display name.' })
                  .exactOptional(),
                version: z
                  .string()
                  .meta({ description: "Participant's Zoom Client version." })
                  .exactOptional(),
                video_quality: z
                  .enum([' ', 'good', 'fair', 'poor', 'bad'])
                  .meta({ description: 'Video quality of the participant.' })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                'Array of participant session objects. If a participant left a meeting and rejoined the same meeting, their information will appear multiple times (as many times as they joined the meeting).',
            })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsMeetingsMeetingIdParticipantsQos: t.procedure
    .input(
      z.object({
        meetingId: z.string(),
        type: z.enum(['past', 'pastOne', 'live']).default('live').exactOptional(),
        page_size: z.int().max(10).default(1).exactOptional(),
        next_page_token: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .intersection(
          z
            .object({
              next_page_token: z
                .string()
                .meta({
                  description:
                    'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceed the current page size. The expiration period for this token is 15 minutes.',
                })
                .exactOptional(),
              page_count: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'The number of pages returned for the request made.' })
                .exactOptional(),
              page_size: z
                .int()
                .max(10)
                .default(1)
                .meta({ description: 'The number of items per page.' })
                .exactOptional(),
              total_records: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'The number of all records available across pages.' })
                .exactOptional(),
            })
            .meta({ description: 'Pagination object.' }),
          z.object({
            participants: z
              .array(
                z
                  .object({
                    device: z
                      .string()
                      .meta({
                        description:
                          'The type of device using which the participant joined the meeting.',
                      })
                      .exactOptional(),
                    domain: z
                      .string()
                      .meta({ description: "Participant's PC domain." })
                      .exactOptional(),
                    harddisk_id: z
                      .string()
                      .meta({ description: "Participant's hard disk ID." })
                      .exactOptional(),
                    ip_address: z
                      .string()
                      .meta({ description: "Participant's IP address." })
                      .exactOptional(),
                    join_time: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'The time at which participant joined the meeting.' })
                      .exactOptional(),
                    leave_time: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'The time at which participant left the meeting.' })
                      .exactOptional(),
                    location: z
                      .string()
                      .meta({ description: "Participant's location." })
                      .exactOptional(),
                    mac_addr: z
                      .string()
                      .meta({ description: "Participant's MAC address." })
                      .exactOptional(),
                    pc_name: z
                      .string()
                      .meta({ description: "Participant's PC name." })
                      .exactOptional(),
                    user_id: z.uuid().meta({ description: 'Participant ID.' }).exactOptional(),
                    user_name: z
                      .string()
                      .meta({ description: 'Participant display name.' })
                      .exactOptional(),
                    user_qos: z
                      .array(
                        z.object({
                          as_device_from_crc: z
                            .object({
                              avg_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                })
                                .exactOptional(),
                              bitrate: z
                                .string()
                                .meta({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                })
                                .exactOptional(),
                              jitter: z
                                .string()
                                .meta({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              latency: z
                                .string()
                                .meta({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              max_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'QoS metrics on screen shares by a participant who joined the meeting via a Cloud Room Connector.',
                            })
                            .exactOptional(),
                          as_device_to_crc: z
                            .object({
                              avg_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                })
                                .exactOptional(),
                              bitrate: z
                                .string()
                                .meta({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                })
                                .exactOptional(),
                              jitter: z
                                .string()
                                .meta({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              latency: z
                                .string()
                                .meta({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              max_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'QoS metrics on screen shares output being received by a participant who joined the meeting via a Cloud Room Connector.',
                            })
                            .exactOptional(),
                          as_input: z
                            .intersection(
                              z
                                .object({
                                  avg_loss: z
                                    .string()
                                    .meta({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    })
                                    .exactOptional(),
                                  bitrate: z
                                    .string()
                                    .meta({
                                      description:
                                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    })
                                    .exactOptional(),
                                  jitter: z
                                    .string()
                                    .meta({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    })
                                    .exactOptional(),
                                  latency: z
                                    .string()
                                    .meta({
                                      description:
                                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    })
                                    .exactOptional(),
                                  max_loss: z
                                    .string()
                                    .meta({
                                      description:
                                        'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Quality of Service object.' }),
                              z.object({
                                frame_rate: z
                                  .string()
                                  .meta({
                                    description:
                                      'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                  })
                                  .exactOptional(),
                                resolution: z
                                  .string()
                                  .meta({
                                    description:
                                      'The number of pixels in each dimension that can be displayed by your video camera.',
                                  })
                                  .exactOptional(),
                              }),
                            )
                            .meta({ description: 'Quality of service object.' })
                            .exactOptional(),
                          as_output: z
                            .intersection(
                              z
                                .object({
                                  avg_loss: z
                                    .string()
                                    .meta({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    })
                                    .exactOptional(),
                                  bitrate: z
                                    .string()
                                    .meta({
                                      description:
                                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    })
                                    .exactOptional(),
                                  jitter: z
                                    .string()
                                    .meta({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    })
                                    .exactOptional(),
                                  latency: z
                                    .string()
                                    .meta({
                                      description:
                                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    })
                                    .exactOptional(),
                                  max_loss: z
                                    .string()
                                    .meta({
                                      description:
                                        'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Quality of Service object.' }),
                              z.object({
                                frame_rate: z
                                  .string()
                                  .meta({
                                    description:
                                      'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                  })
                                  .exactOptional(),
                                resolution: z
                                  .string()
                                  .meta({
                                    description:
                                      'The number of pixels in each dimension that can be displayed by your video camera.',
                                  })
                                  .exactOptional(),
                              }),
                            )
                            .meta({ description: 'Quality of service object.' })
                            .exactOptional(),
                          audio_device_from_crc: z
                            .object({
                              avg_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                })
                                .exactOptional(),
                              bitrate: z
                                .string()
                                .meta({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                })
                                .exactOptional(),
                              jitter: z
                                .string()
                                .meta({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              latency: z
                                .string()
                                .meta({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              max_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'QoS metrics on audio being sent by a participant who joined the meeting via a Cloud Room Connector.',
                            })
                            .exactOptional(),
                          audio_device_to_crc: z
                            .object({
                              avg_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                })
                                .exactOptional(),
                              bitrate: z
                                .string()
                                .meta({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                })
                                .exactOptional(),
                              jitter: z
                                .string()
                                .meta({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              latency: z
                                .string()
                                .meta({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              max_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'QoS metrics on audio received by a participant who joined the meeting via a Cloud Room Connector.',
                            })
                            .exactOptional(),
                          audio_input: z
                            .object({
                              avg_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                })
                                .exactOptional(),
                              bitrate: z
                                .string()
                                .meta({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                })
                                .exactOptional(),
                              jitter: z
                                .string()
                                .meta({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              latency: z
                                .string()
                                .meta({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              max_loss: z
                                .string()
                                .meta({
                                  description:
                                    'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'Quality of Service object.' })
                            .exactOptional(),
                          audio_output: z
                            .object({
                              avg_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                })
                                .exactOptional(),
                              bitrate: z
                                .string()
                                .meta({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                })
                                .exactOptional(),
                              jitter: z
                                .string()
                                .meta({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              latency: z
                                .string()
                                .meta({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              max_loss: z
                                .string()
                                .meta({
                                  description:
                                    'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'Quality of Service object.' })
                            .exactOptional(),
                          cpu_usage: z
                            .object({
                              system_max_cpu_usage: z
                                .string()
                                .meta({ description: 'System Maximum CPU Usage' })
                                .exactOptional(),
                              zoom_avg_cpu_usage: z
                                .string()
                                .meta({ description: 'Zoom Average CPU Usage' })
                                .exactOptional(),
                              zoom_max_cpu_usage: z
                                .string()
                                .meta({ description: 'Zoom Maximum CPU Usage' })
                                .exactOptional(),
                              zoom_min_cpu_usage: z
                                .string()
                                .meta({ description: 'Zoom Minimum CPU Usage' })
                                .exactOptional(),
                            })
                            .exactOptional(),
                          date_time: z.iso
                            .datetime({ offset: true })
                            .meta({ description: 'Date-time of QOS' })
                            .exactOptional(),
                          video_device_from_crc: z
                            .object({
                              avg_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                })
                                .exactOptional(),
                              bitrate: z
                                .string()
                                .meta({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                })
                                .exactOptional(),
                              jitter: z
                                .string()
                                .meta({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              latency: z
                                .string()
                                .meta({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              max_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'QoS metrics on video input being sent from a Cloud Room Connector used by the participant to join the meeting.',
                            })
                            .exactOptional(),
                          video_device_to_crc: z
                            .object({
                              avg_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                })
                                .exactOptional(),
                              bitrate: z
                                .string()
                                .meta({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                })
                                .exactOptional(),
                              jitter: z
                                .string()
                                .meta({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              latency: z
                                .string()
                                .meta({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              max_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'QoS metrics on video output received by a participant who joined the meeting via a Cloud Room Connector.',
                            })
                            .exactOptional(),
                          video_input: z
                            .intersection(
                              z
                                .object({
                                  avg_loss: z
                                    .string()
                                    .meta({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    })
                                    .exactOptional(),
                                  bitrate: z
                                    .string()
                                    .meta({
                                      description:
                                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    })
                                    .exactOptional(),
                                  jitter: z
                                    .string()
                                    .meta({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    })
                                    .exactOptional(),
                                  latency: z
                                    .string()
                                    .meta({
                                      description:
                                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    })
                                    .exactOptional(),
                                  max_loss: z
                                    .string()
                                    .meta({
                                      description:
                                        'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Quality of Service object.' }),
                              z.object({
                                frame_rate: z
                                  .string()
                                  .meta({
                                    description:
                                      'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                  })
                                  .exactOptional(),
                                resolution: z
                                  .string()
                                  .meta({
                                    description:
                                      'The number of pixels in each dimension that can be displayed by your video camera.',
                                  })
                                  .exactOptional(),
                              }),
                            )
                            .meta({ description: 'Quality of service object.' })
                            .exactOptional(),
                          video_output: z
                            .intersection(
                              z
                                .object({
                                  avg_loss: z
                                    .string()
                                    .meta({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    })
                                    .exactOptional(),
                                  bitrate: z
                                    .string()
                                    .meta({
                                      description:
                                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    })
                                    .exactOptional(),
                                  jitter: z
                                    .string()
                                    .meta({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    })
                                    .exactOptional(),
                                  latency: z
                                    .string()
                                    .meta({
                                      description:
                                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    })
                                    .exactOptional(),
                                  max_loss: z
                                    .string()
                                    .meta({
                                      description:
                                        'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Quality of Service object.' }),
                              z.object({
                                frame_rate: z
                                  .string()
                                  .meta({
                                    description:
                                      'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                  })
                                  .exactOptional(),
                                resolution: z
                                  .string()
                                  .meta({
                                    description:
                                      'The number of pixels in each dimension that can be displayed by your video camera.',
                                  })
                                  .exactOptional(),
                              }),
                            )
                            .meta({ description: 'Quality of service object.' })
                            .exactOptional(),
                        }),
                      )
                      .meta({ description: 'Quality of service provided to the user.' })
                      .exactOptional(),
                    version: z
                      .string()
                      .meta({ description: "Participant's Zoom Client version." })
                      .exactOptional(),
                  })
                  .meta({ description: 'Participant QOS.' }),
              )
              .meta({ description: 'Array of user objects.' })
              .exactOptional(),
          }),
        )
        .meta({ description: 'Participant QOS list.' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsMeetingsMeetingIdParticipantsSatisfaction: t.procedure
    .input(
      z.object({
        meetingId: z.string(),
        type: z.enum(['past', 'pastOne', 'live']).default('live').exactOptional(),
        next_page_token: z.string().exactOptional(),
        page_size: z.int().max(300).default(30).exactOptional(),
      }),
    )
    .output(
      z.object({
        next_page_token: z
          .string()
          .meta({
            description:
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          })
          .exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'The number of records returned within a single API call.' })
          .exactOptional(),
        participants: z
          .array(
            z.object({
              date_time: z.iso
                .datetime({ offset: true })
                .meta({ description: 'Date and time at which the feedback was submitted.' })
                .exactOptional(),
              email: z
                .email()
                .meta({ description: 'Email address of the participant.' })
                .exactOptional(),
              quality: z
                .enum(['GOOD', 'NOT GOOD'])
                .meta({
                  description:
                    'Feedback submitted by the participant. \n\n* `GOOD`: Thumbs up.\n* `NOT GOOD`: Thumbs down.',
                })
                .exactOptional(),
              user_id: z
                .string()
                .meta({ description: 'User ID of the participant.' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsMeetingsMeetingIdParticipantsSharing: t.procedure
    .input(
      z.object({
        meetingId: z.string(),
        type: z.enum(['past', 'pastOne', 'live']).default('live').exactOptional(),
        page_size: z.int().max(300).default(30).exactOptional(),
        next_page_token: z.string().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z
          .object({
            next_page_token: z
              .string()
              .meta({
                description:
                  'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
              })
              .exactOptional(),
            page_count: z
              .int()
              .meta({ description: 'The number of pages returned for the request made.' })
              .exactOptional(),
            page_size: z
              .int()
              .max(300)
              .default(30)
              .meta({ description: 'The number of records returned within a single API call.' })
              .exactOptional(),
            total_records: z
              .int()
              .meta({ description: 'The number of all records available across pages.' })
              .exactOptional(),
          })
          .meta({ description: 'Pagination object.' }),
        z.object({
          participants: z
            .array(
              z.object({
                details: z
                  .array(
                    z.object({
                      content: z
                        .string()
                        .meta({ description: 'Type of content shared.' })
                        .exactOptional(),
                      end_time: z
                        .string()
                        .meta({ description: 'End time of sharing.' })
                        .exactOptional(),
                      start_time: z
                        .string()
                        .meta({ description: 'Start time of sharing.' })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'Array of sharing and recording details.' })
                  .exactOptional(),
                id: z
                  .string()
                  .meta({
                    description:
                      'Universally unique identifier of the Participant. It is the same as the User ID of the participant if the participant joins the meeting by logging into Zoom. If the participant joins the meeting without logging in, the value of this field will be blank.',
                  })
                  .exactOptional(),
                user_id: z
                  .string()
                  .meta({
                    description:
                      'Participant ID. This is a unique ID assigned to the participant joining a meeting and is valid for that meeting only.',
                  })
                  .exactOptional(),
                user_name: z
                  .string()
                  .meta({ description: 'Participant display name.' })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Array of participants.' })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsMeetingsMeetingIdParticipantsParticipantIdQos: t.procedure
    .input(
      z.object({
        meetingId: z.string(),
        participantId: z.string(),
        type: z.enum(['past', 'pastOne', 'live']).default('live').exactOptional(),
      }),
    )
    .output(
      z
        .object({
          device: z
            .string()
            .meta({
              description: 'The type of device using which the participant joined the meeting.',
            })
            .exactOptional(),
          domain: z.string().meta({ description: "Participant's PC domain." }).exactOptional(),
          harddisk_id: z
            .string()
            .meta({ description: "Participant's hard disk ID." })
            .exactOptional(),
          ip_address: z.string().meta({ description: "Participant's IP address." }).exactOptional(),
          join_time: z.iso
            .datetime({ offset: true })
            .meta({ description: 'The time at which participant joined the meeting.' })
            .exactOptional(),
          leave_time: z.iso
            .datetime({ offset: true })
            .meta({ description: 'The time at which participant left the meeting.' })
            .exactOptional(),
          location: z.string().meta({ description: "Participant's location." }).exactOptional(),
          mac_addr: z.string().meta({ description: "Participant's MAC address." }).exactOptional(),
          pc_name: z.string().meta({ description: "Participant's PC name." }).exactOptional(),
          user_id: z.uuid().meta({ description: 'Participant ID.' }).exactOptional(),
          user_name: z.string().meta({ description: 'Participant display name.' }).exactOptional(),
          user_qos: z
            .array(
              z.object({
                as_device_from_crc: z
                  .object({
                    avg_loss: z
                      .string()
                      .meta({
                        description:
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                      })
                      .exactOptional(),
                    bitrate: z
                      .string()
                      .meta({
                        description:
                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                      })
                      .exactOptional(),
                    jitter: z
                      .string()
                      .meta({
                        description:
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                      })
                      .exactOptional(),
                    latency: z
                      .string()
                      .meta({
                        description:
                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                      })
                      .exactOptional(),
                    max_loss: z
                      .string()
                      .meta({
                        description:
                          'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'QoS metrics on screen shares by a participant who joined the meeting via a Cloud Room Connector.',
                  })
                  .exactOptional(),
                as_device_to_crc: z
                  .object({
                    avg_loss: z
                      .string()
                      .meta({
                        description:
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                      })
                      .exactOptional(),
                    bitrate: z
                      .string()
                      .meta({
                        description:
                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                      })
                      .exactOptional(),
                    jitter: z
                      .string()
                      .meta({
                        description:
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                      })
                      .exactOptional(),
                    latency: z
                      .string()
                      .meta({
                        description:
                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                      })
                      .exactOptional(),
                    max_loss: z
                      .string()
                      .meta({
                        description:
                          'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'QoS metrics on screen shares output being received by a participant who joined the meeting via a Cloud Room Connector.',
                  })
                  .exactOptional(),
                as_input: z
                  .intersection(
                    z
                      .object({
                        avg_loss: z
                          .string()
                          .meta({
                            description:
                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                          })
                          .exactOptional(),
                        bitrate: z
                          .string()
                          .meta({
                            description:
                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                          })
                          .exactOptional(),
                        jitter: z
                          .string()
                          .meta({
                            description:
                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                          })
                          .exactOptional(),
                        latency: z
                          .string()
                          .meta({
                            description:
                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                          })
                          .exactOptional(),
                        max_loss: z
                          .string()
                          .meta({
                            description:
                              'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Quality of Service object.' }),
                    z.object({
                      frame_rate: z
                        .string()
                        .meta({
                          description:
                            'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                        })
                        .exactOptional(),
                      resolution: z
                        .string()
                        .meta({
                          description:
                            'The number of pixels in each dimension that can be displayed by your video camera.',
                        })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'Quality of service object.' })
                  .exactOptional(),
                as_output: z
                  .intersection(
                    z
                      .object({
                        avg_loss: z
                          .string()
                          .meta({
                            description:
                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                          })
                          .exactOptional(),
                        bitrate: z
                          .string()
                          .meta({
                            description:
                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                          })
                          .exactOptional(),
                        jitter: z
                          .string()
                          .meta({
                            description:
                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                          })
                          .exactOptional(),
                        latency: z
                          .string()
                          .meta({
                            description:
                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                          })
                          .exactOptional(),
                        max_loss: z
                          .string()
                          .meta({
                            description:
                              'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Quality of Service object.' }),
                    z.object({
                      frame_rate: z
                        .string()
                        .meta({
                          description:
                            'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                        })
                        .exactOptional(),
                      resolution: z
                        .string()
                        .meta({
                          description:
                            'The number of pixels in each dimension that can be displayed by your video camera.',
                        })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'Quality of service object.' })
                  .exactOptional(),
                audio_device_from_crc: z
                  .object({
                    avg_loss: z
                      .string()
                      .meta({
                        description:
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                      })
                      .exactOptional(),
                    bitrate: z
                      .string()
                      .meta({
                        description:
                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                      })
                      .exactOptional(),
                    jitter: z
                      .string()
                      .meta({
                        description:
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                      })
                      .exactOptional(),
                    latency: z
                      .string()
                      .meta({
                        description:
                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                      })
                      .exactOptional(),
                    max_loss: z
                      .string()
                      .meta({
                        description:
                          'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'QoS metrics on audio being sent by a participant who joined the meeting via a Cloud Room Connector.',
                  })
                  .exactOptional(),
                audio_device_to_crc: z
                  .object({
                    avg_loss: z
                      .string()
                      .meta({
                        description:
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                      })
                      .exactOptional(),
                    bitrate: z
                      .string()
                      .meta({
                        description:
                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                      })
                      .exactOptional(),
                    jitter: z
                      .string()
                      .meta({
                        description:
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                      })
                      .exactOptional(),
                    latency: z
                      .string()
                      .meta({
                        description:
                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                      })
                      .exactOptional(),
                    max_loss: z
                      .string()
                      .meta({
                        description:
                          'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'QoS metrics on audio received by a participant who joined the meeting via a Cloud Room Connector.',
                  })
                  .exactOptional(),
                audio_input: z
                  .object({
                    avg_loss: z
                      .string()
                      .meta({
                        description:
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                      })
                      .exactOptional(),
                    bitrate: z
                      .string()
                      .meta({
                        description:
                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                      })
                      .exactOptional(),
                    jitter: z
                      .string()
                      .meta({
                        description:
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                      })
                      .exactOptional(),
                    latency: z
                      .string()
                      .meta({
                        description:
                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                      })
                      .exactOptional(),
                    max_loss: z
                      .string()
                      .meta({
                        description:
                          'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'Quality of Service object.' })
                  .exactOptional(),
                audio_output: z
                  .object({
                    avg_loss: z
                      .string()
                      .meta({
                        description:
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                      })
                      .exactOptional(),
                    bitrate: z
                      .string()
                      .meta({
                        description:
                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                      })
                      .exactOptional(),
                    jitter: z
                      .string()
                      .meta({
                        description:
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                      })
                      .exactOptional(),
                    latency: z
                      .string()
                      .meta({
                        description:
                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                      })
                      .exactOptional(),
                    max_loss: z
                      .string()
                      .meta({
                        description:
                          'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'Quality of Service object.' })
                  .exactOptional(),
                cpu_usage: z
                  .object({
                    system_max_cpu_usage: z
                      .string()
                      .meta({ description: 'System Maximum CPU Usage' })
                      .exactOptional(),
                    zoom_avg_cpu_usage: z
                      .string()
                      .meta({ description: 'Zoom Average CPU Usage' })
                      .exactOptional(),
                    zoom_max_cpu_usage: z
                      .string()
                      .meta({ description: 'Zoom Maximum CPU Usage' })
                      .exactOptional(),
                    zoom_min_cpu_usage: z
                      .string()
                      .meta({ description: 'Zoom Minimum CPU Usage' })
                      .exactOptional(),
                  })
                  .exactOptional(),
                date_time: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Date-time of QOS' })
                  .exactOptional(),
                video_device_from_crc: z
                  .object({
                    avg_loss: z
                      .string()
                      .meta({
                        description:
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                      })
                      .exactOptional(),
                    bitrate: z
                      .string()
                      .meta({
                        description:
                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                      })
                      .exactOptional(),
                    jitter: z
                      .string()
                      .meta({
                        description:
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                      })
                      .exactOptional(),
                    latency: z
                      .string()
                      .meta({
                        description:
                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                      })
                      .exactOptional(),
                    max_loss: z
                      .string()
                      .meta({
                        description:
                          'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'QoS metrics on video input being sent from a Cloud Room Connector used by the participant to join the meeting.',
                  })
                  .exactOptional(),
                video_device_to_crc: z
                  .object({
                    avg_loss: z
                      .string()
                      .meta({
                        description:
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                      })
                      .exactOptional(),
                    bitrate: z
                      .string()
                      .meta({
                        description:
                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                      })
                      .exactOptional(),
                    jitter: z
                      .string()
                      .meta({
                        description:
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                      })
                      .exactOptional(),
                    latency: z
                      .string()
                      .meta({
                        description:
                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                      })
                      .exactOptional(),
                    max_loss: z
                      .string()
                      .meta({
                        description:
                          'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'QoS metrics on video output received by a participant who joined the meeting via a Cloud Room Connector.',
                  })
                  .exactOptional(),
                video_input: z
                  .intersection(
                    z
                      .object({
                        avg_loss: z
                          .string()
                          .meta({
                            description:
                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                          })
                          .exactOptional(),
                        bitrate: z
                          .string()
                          .meta({
                            description:
                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                          })
                          .exactOptional(),
                        jitter: z
                          .string()
                          .meta({
                            description:
                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                          })
                          .exactOptional(),
                        latency: z
                          .string()
                          .meta({
                            description:
                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                          })
                          .exactOptional(),
                        max_loss: z
                          .string()
                          .meta({
                            description:
                              'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Quality of Service object.' }),
                    z.object({
                      frame_rate: z
                        .string()
                        .meta({
                          description:
                            'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                        })
                        .exactOptional(),
                      resolution: z
                        .string()
                        .meta({
                          description:
                            'The number of pixels in each dimension that can be displayed by your video camera.',
                        })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'Quality of service object.' })
                  .exactOptional(),
                video_output: z
                  .intersection(
                    z
                      .object({
                        avg_loss: z
                          .string()
                          .meta({
                            description:
                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                          })
                          .exactOptional(),
                        bitrate: z
                          .string()
                          .meta({
                            description:
                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                          })
                          .exactOptional(),
                        jitter: z
                          .string()
                          .meta({
                            description:
                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                          })
                          .exactOptional(),
                        latency: z
                          .string()
                          .meta({
                            description:
                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                          })
                          .exactOptional(),
                        max_loss: z
                          .string()
                          .meta({
                            description:
                              'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Quality of Service object.' }),
                    z.object({
                      frame_rate: z
                        .string()
                        .meta({
                          description:
                            'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                        })
                        .exactOptional(),
                      resolution: z
                        .string()
                        .meta({
                          description:
                            'The number of pixels in each dimension that can be displayed by your video camera.',
                        })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'Quality of service object.' })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Quality of service provided to the user.' })
            .exactOptional(),
          version: z
            .string()
            .meta({ description: "Participant's Zoom Client version." })
            .exactOptional(),
        })
        .meta({ description: 'Participant QOS.' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsWebinars: t.procedure
    .input(
      z.object({
        type: z.enum(['past', 'live']).default('live').exactOptional(),
        from: z.iso.date(),
        to: z.iso.date(),
        page_size: z.int().max(300).default(30).exactOptional(),
        next_page_token: z.string().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z.intersection(
          z.object({
            from: z.iso
              .date()
              .meta({ description: "Start date for this report in 'yyyy-mm-dd' format." })
              .exactOptional(),
            to: z.iso
              .date()
              .meta({ description: "End date for this report in 'yyyy-mm-dd' format." })
              .exactOptional(),
          }),
          z
            .object({
              next_page_token: z
                .string()
                .meta({
                  description:
                    'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                })
                .exactOptional(),
              page_count: z
                .int()
                .meta({ description: 'The number of pages returned for the request made.' })
                .exactOptional(),
              page_size: z
                .int()
                .max(300)
                .default(30)
                .meta({ description: 'The number of records returned within a single API call.' })
                .exactOptional(),
              total_records: z
                .int()
                .meta({ description: 'The number of all records available across pages.' })
                .exactOptional(),
            })
            .meta({ description: 'Pagination object.' }),
        ),
        z.object({
          webinars: z
            .array(
              z
                .object({
                  custom_keys: z
                    .array(
                      z.object({
                        key: z
                          .string()
                          .max(64)
                          .meta({ description: 'Custom key associated with the Webinar.' })
                          .exactOptional(),
                        value: z
                          .string()
                          .max(256)
                          .meta({
                            description: 'Value of the custom key associated with the Webinar.',
                          })
                          .exactOptional(),
                      }),
                    )
                    .max(10)
                    .meta({ description: 'Custom keys and values assigned to the Webinar.' })
                    .exactOptional(),
                  dept: z.string().meta({ description: 'Department of the host.' }).exactOptional(),
                  duration: z
                    .string()
                    .meta({
                      description:
                        'Webinar duration, formatted as hh:mm:ss, for example: `10:00` for ten minutes.',
                    })
                    .exactOptional(),
                  email: z.string().meta({ description: 'User email.' }).exactOptional(),
                  end_time: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'Webinar end time.' })
                    .exactOptional(),
                  has_3rd_party_audio: z
                    .boolean()
                    .meta({ description: 'Indicates whether or not TSP was used for the Webinar.' })
                    .exactOptional(),
                  has_pstn: z
                    .boolean()
                    .meta({
                      description: 'Indicates whether or not PSTN was used for the Webinar.',
                    })
                    .exactOptional(),
                  has_recording: z
                    .boolean()
                    .meta({
                      description: 'Indicates whether or not recording was used for the Webinar.',
                    })
                    .exactOptional(),
                  has_screen_share: z
                    .boolean()
                    .meta({
                      description:
                        'Indicates whether or not screen sharing was used for the Webinar.',
                    })
                    .exactOptional(),
                  has_sip: z
                    .boolean()
                    .meta({ description: 'Indicates whether or not SIP was used for the Webinar.' })
                    .exactOptional(),
                  has_video: z
                    .boolean()
                    .meta({
                      description: 'Indicates whether or not video was used for the Webinar.',
                    })
                    .exactOptional(),
                  has_voip: z
                    .boolean()
                    .meta({
                      description: 'Indicates whether or not VoIP was used for the Webinar.',
                    })
                    .exactOptional(),
                  host: z.string().meta({ description: 'User display name.' }).exactOptional(),
                  id: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description:
                        'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
                    })
                    .exactOptional(),
                  participants: z
                    .int()
                    .meta({ description: 'Webinar participant count.' })
                    .exactOptional(),
                  start_time: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'Webinar start time.' })
                    .exactOptional(),
                  topic: z.string().meta({ description: 'Webinar topic.' }).exactOptional(),
                  user_type: z.string().meta({ description: 'User type.' }).exactOptional(),
                  uuid: z.uuid().meta({ description: 'Webinar UUID.' }).exactOptional(),
                })
                .meta({ description: 'Webinar metric details.' }),
            )
            .meta({ description: 'Array of webinar objects.' })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsWebinarsWebinarId: t.procedure
    .input(
      z.object({
        webinarId: z.string(),
        type: z.enum(['past', 'live']).default('live').exactOptional(),
      }),
    )
    .output(
      z
        .object({
          custom_keys: z
            .array(
              z.object({
                key: z
                  .string()
                  .max(64)
                  .meta({ description: 'Custom key associated with the Webinar.' })
                  .exactOptional(),
                value: z
                  .string()
                  .max(256)
                  .meta({ description: 'Value of the custom key associated with the Webinar.' })
                  .exactOptional(),
              }),
            )
            .max(10)
            .meta({ description: 'Custom keys and values assigned to the Webinar.' })
            .exactOptional(),
          dept: z.string().meta({ description: 'Department of the host.' }).exactOptional(),
          duration: z
            .string()
            .meta({
              description:
                'Webinar duration, formatted as hh:mm:ss, for example: `10:00` for ten minutes.',
            })
            .exactOptional(),
          email: z.string().meta({ description: 'User email.' }).exactOptional(),
          end_time: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Webinar end time.' })
            .exactOptional(),
          has_3rd_party_audio: z
            .boolean()
            .meta({ description: 'Indicates whether or not TSP was used for the Webinar.' })
            .exactOptional(),
          has_pstn: z
            .boolean()
            .meta({ description: 'Indicates whether or not PSTN was used for the Webinar.' })
            .exactOptional(),
          has_recording: z
            .boolean()
            .meta({ description: 'Indicates whether or not recording was used for the Webinar.' })
            .exactOptional(),
          has_screen_share: z
            .boolean()
            .meta({
              description: 'Indicates whether or not screen sharing was used for the Webinar.',
            })
            .exactOptional(),
          has_sip: z
            .boolean()
            .meta({ description: 'Indicates whether or not SIP was used for the Webinar.' })
            .exactOptional(),
          has_video: z
            .boolean()
            .meta({ description: 'Indicates whether or not video was used for the Webinar.' })
            .exactOptional(),
          has_voip: z
            .boolean()
            .meta({ description: 'Indicates whether or not VoIP was used for the Webinar.' })
            .exactOptional(),
          host: z.string().meta({ description: 'User display name.' }).exactOptional(),
          id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
            })
            .exactOptional(),
          participants: z.int().meta({ description: 'Webinar participant count.' }).exactOptional(),
          start_time: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Webinar start time.' })
            .exactOptional(),
          topic: z.string().meta({ description: 'Webinar topic.' }).exactOptional(),
          user_type: z.string().meta({ description: 'User type.' }).exactOptional(),
          uuid: z.uuid().meta({ description: 'Webinar UUID.' }).exactOptional(),
        })
        .meta({ description: 'Webinar metric details.' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsWebinarsWebinarIdParticipants: t.procedure
    .input(
      z.object({
        webinarId: z.string(),
        type: z.enum(['past', 'live']).default('live').exactOptional(),
        page_size: z.int().max(300).default(30).exactOptional(),
        next_page_token: z.string().exactOptional(),
        include_fields: z.literal('registrant_id').exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z
          .object({
            next_page_token: z
              .string()
              .meta({
                description:
                  'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
              })
              .exactOptional(),
            page_count: z
              .int()
              .meta({ description: 'The number of pages returned for the request made.' })
              .exactOptional(),
            page_size: z
              .int()
              .max(300)
              .default(30)
              .meta({ description: 'The number of records returned within a single API call.' })
              .exactOptional(),
            total_records: z
              .int()
              .meta({ description: 'The number of all records available across pages.' })
              .exactOptional(),
          })
          .meta({ description: 'Pagination object.' }),
        z.object({
          participants: z
            .array(
              z.object({
                audio_quality: z
                  .enum([' ', 'good', 'fair', 'poor', 'bad'])
                  .meta({ description: 'Audio quality of the participant.' })
                  .exactOptional(),
                connection_type: z
                  .string()
                  .meta({ description: 'Participant connection type.' })
                  .exactOptional(),
                customer_key: z
                  .string()
                  .max(15)
                  .meta({
                    description:
                      'Another identifier for the participant. Can be a number or characters, maximum length of 15 characters. ',
                  })
                  .exactOptional(),
                data_center: z
                  .string()
                  .meta({ description: 'Participant data center.' })
                  .exactOptional(),
                device: z
                  .string()
                  .meta({
                    description:
                      '\n\nThe type of device using which the participant joined the webinar. The possible values for this field are:\n* `Phone`: Participant joined via PSTN.\n* `H.323/SIP`: Participant joined via an H.323 or SIP device.\n* `Windows`: Participant joined via VoIP using a Windows device.\n* `Mac`: Participant joined via VoIP using a Mac device.\n* `iOS`: Participant joined via VoIP using an iOS device.\n* `Android`: Participant joined via VoIP using an Android device.',
                  })
                  .exactOptional(),
                domain: z.string().meta({ description: 'Participant domain.' }).exactOptional(),
                email: z
                  .string()
                  .meta({ description: 'Email address of the participant.' })
                  .exactOptional(),
                harddisk_id: z
                  .string()
                  .meta({ description: 'Participant hard disk ID.' })
                  .exactOptional(),
                id: z
                  .uuid()
                  .meta({
                    description:
                      'Universally unique identifier of the Participant. It is the same as the User ID of the participant if the participant joins the meeting by logging into Zoom. If the participant joins the meeting without logging in, the value of this field will be blank.',
                  })
                  .exactOptional(),
                ip_address: z
                  .string()
                  .meta({ description: 'Participant IP address.' })
                  .exactOptional(),
                join_time: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Participant join time.' })
                  .exactOptional(),
                leave_reason: z
                  .string()
                  .meta({
                    description: 'Possible reasons for why a participant left the Webinar.\n',
                  })
                  .exactOptional(),
                leave_time: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Participant leave time.' })
                  .exactOptional(),
                location: z.string().meta({ description: 'Participant location.' }).exactOptional(),
                mac_addr: z
                  .string()
                  .meta({ description: 'Participant MAC address.' })
                  .exactOptional(),
                microphone: z
                  .string()
                  .meta({ description: 'Participant microphone.' })
                  .exactOptional(),
                network_type: z
                  .string()
                  .meta({ description: 'Participant network type.' })
                  .exactOptional(),
                pc_name: z.string().meta({ description: 'Participant PC name.' }).exactOptional(),
                recording: z.boolean().meta({ description: 'Participant record?' }).exactOptional(),
                registrant_id: z
                  .string()
                  .meta({
                    description:
                      'Unique identifier of the registrant. This field is only returned if you entered "registrant_id" as the value of `include_fields` query parameter.',
                  })
                  .exactOptional(),
                screen_share_quality: z
                  .enum([' ', 'good', 'fair', 'poor', 'bad'])
                  .meta({ description: 'Screen share quality of the participant.' })
                  .exactOptional(),
                share_application: z
                  .boolean()
                  .meta({ description: 'Did the participant share an application?' })
                  .exactOptional(),
                share_desktop: z
                  .boolean()
                  .meta({ description: 'Did the participant share their desktop?' })
                  .exactOptional(),
                share_whiteboard: z
                  .boolean()
                  .meta({ description: 'Did the participant share their whiteboard?' })
                  .exactOptional(),
                speaker: z.string().meta({ description: 'Participant speaker.' }).exactOptional(),
                user_id: z
                  .string()
                  .meta({
                    description:
                      'Participant ID. This is a unique ID assigned to the participant joining a meeting and is valid for that meeting only.',
                  })
                  .exactOptional(),
                user_name: z
                  .string()
                  .meta({ description: 'Participant display name.' })
                  .exactOptional(),
                version: z.string().meta({ description: 'Participant version.' }).exactOptional(),
                video_quality: z
                  .enum([' ', 'good', 'fair', 'poor', 'bad'])
                  .meta({ description: 'Video quality of the participant.' })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Array of user objects.' })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsWebinarsWebinarIdParticipantsQos: t.procedure
    .input(
      z.object({
        webinarId: z.string(),
        type: z.enum(['past', 'live']).default('live').exactOptional(),
        page_size: z.int().max(10).default(1).exactOptional(),
        next_page_token: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .intersection(
          z
            .object({
              next_page_token: z
                .string()
                .meta({
                  description:
                    'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceed the current page size. The expiration period for this token is 15 minutes.',
                })
                .exactOptional(),
              page_count: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'The number of pages returned for the request made.' })
                .exactOptional(),
              page_size: z
                .int()
                .max(10)
                .default(1)
                .meta({ description: 'The number of items per page.' })
                .exactOptional(),
              total_records: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'The number of all records available across pages.' })
                .exactOptional(),
            })
            .meta({ description: 'Pagination object.' }),
          z.object({
            participants: z
              .array(
                z
                  .object({
                    device: z
                      .string()
                      .meta({
                        description:
                          'The type of device using which the participant joined the meeting.',
                      })
                      .exactOptional(),
                    domain: z
                      .string()
                      .meta({ description: "Participant's PC domain." })
                      .exactOptional(),
                    harddisk_id: z
                      .string()
                      .meta({ description: "Participant's hard disk ID." })
                      .exactOptional(),
                    ip_address: z
                      .string()
                      .meta({ description: "Participant's IP address." })
                      .exactOptional(),
                    join_time: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'The time at which participant joined the meeting.' })
                      .exactOptional(),
                    leave_time: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'The time at which participant left the meeting.' })
                      .exactOptional(),
                    location: z
                      .string()
                      .meta({ description: "Participant's location." })
                      .exactOptional(),
                    mac_addr: z
                      .string()
                      .meta({ description: "Participant's MAC address." })
                      .exactOptional(),
                    pc_name: z
                      .string()
                      .meta({ description: "Participant's PC name." })
                      .exactOptional(),
                    user_id: z.uuid().meta({ description: 'Participant ID.' }).exactOptional(),
                    user_name: z
                      .string()
                      .meta({ description: 'Participant display name.' })
                      .exactOptional(),
                    user_qos: z
                      .array(
                        z.object({
                          as_device_from_crc: z
                            .object({
                              avg_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                })
                                .exactOptional(),
                              bitrate: z
                                .string()
                                .meta({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                })
                                .exactOptional(),
                              jitter: z
                                .string()
                                .meta({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              latency: z
                                .string()
                                .meta({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              max_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'QoS metrics on screen shares by a participant who joined the meeting via a Cloud Room Connector.',
                            })
                            .exactOptional(),
                          as_device_to_crc: z
                            .object({
                              avg_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                })
                                .exactOptional(),
                              bitrate: z
                                .string()
                                .meta({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                })
                                .exactOptional(),
                              jitter: z
                                .string()
                                .meta({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              latency: z
                                .string()
                                .meta({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              max_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'QoS metrics on screen shares output being received by a participant who joined the meeting via a Cloud Room Connector.',
                            })
                            .exactOptional(),
                          as_input: z
                            .intersection(
                              z
                                .object({
                                  avg_loss: z
                                    .string()
                                    .meta({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    })
                                    .exactOptional(),
                                  bitrate: z
                                    .string()
                                    .meta({
                                      description:
                                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    })
                                    .exactOptional(),
                                  jitter: z
                                    .string()
                                    .meta({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    })
                                    .exactOptional(),
                                  latency: z
                                    .string()
                                    .meta({
                                      description:
                                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    })
                                    .exactOptional(),
                                  max_loss: z
                                    .string()
                                    .meta({
                                      description:
                                        'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Quality of Service object.' }),
                              z.object({
                                frame_rate: z
                                  .string()
                                  .meta({
                                    description:
                                      'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                  })
                                  .exactOptional(),
                                resolution: z
                                  .string()
                                  .meta({
                                    description:
                                      'The number of pixels in each dimension that can be displayed by your video camera.',
                                  })
                                  .exactOptional(),
                              }),
                            )
                            .meta({ description: 'Quality of service object.' })
                            .exactOptional(),
                          as_output: z
                            .intersection(
                              z
                                .object({
                                  avg_loss: z
                                    .string()
                                    .meta({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    })
                                    .exactOptional(),
                                  bitrate: z
                                    .string()
                                    .meta({
                                      description:
                                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    })
                                    .exactOptional(),
                                  jitter: z
                                    .string()
                                    .meta({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    })
                                    .exactOptional(),
                                  latency: z
                                    .string()
                                    .meta({
                                      description:
                                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    })
                                    .exactOptional(),
                                  max_loss: z
                                    .string()
                                    .meta({
                                      description:
                                        'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Quality of Service object.' }),
                              z.object({
                                frame_rate: z
                                  .string()
                                  .meta({
                                    description:
                                      'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                  })
                                  .exactOptional(),
                                resolution: z
                                  .string()
                                  .meta({
                                    description:
                                      'The number of pixels in each dimension that can be displayed by your video camera.',
                                  })
                                  .exactOptional(),
                              }),
                            )
                            .meta({ description: 'Quality of service object.' })
                            .exactOptional(),
                          audio_device_from_crc: z
                            .object({
                              avg_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                })
                                .exactOptional(),
                              bitrate: z
                                .string()
                                .meta({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                })
                                .exactOptional(),
                              jitter: z
                                .string()
                                .meta({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              latency: z
                                .string()
                                .meta({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              max_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'QoS metrics on audio being sent by a participant who joined the meeting via a Cloud Room Connector.',
                            })
                            .exactOptional(),
                          audio_device_to_crc: z
                            .object({
                              avg_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                })
                                .exactOptional(),
                              bitrate: z
                                .string()
                                .meta({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                })
                                .exactOptional(),
                              jitter: z
                                .string()
                                .meta({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              latency: z
                                .string()
                                .meta({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              max_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'QoS metrics on audio received by a participant who joined the meeting via a Cloud Room Connector.',
                            })
                            .exactOptional(),
                          audio_input: z
                            .object({
                              avg_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                })
                                .exactOptional(),
                              bitrate: z
                                .string()
                                .meta({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                })
                                .exactOptional(),
                              jitter: z
                                .string()
                                .meta({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              latency: z
                                .string()
                                .meta({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              max_loss: z
                                .string()
                                .meta({
                                  description:
                                    'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'Quality of Service object.' })
                            .exactOptional(),
                          audio_output: z
                            .object({
                              avg_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                })
                                .exactOptional(),
                              bitrate: z
                                .string()
                                .meta({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                })
                                .exactOptional(),
                              jitter: z
                                .string()
                                .meta({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              latency: z
                                .string()
                                .meta({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              max_loss: z
                                .string()
                                .meta({
                                  description:
                                    'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'Quality of Service object.' })
                            .exactOptional(),
                          cpu_usage: z
                            .object({
                              system_max_cpu_usage: z
                                .string()
                                .meta({ description: 'System Maximum CPU Usage' })
                                .exactOptional(),
                              zoom_avg_cpu_usage: z
                                .string()
                                .meta({ description: 'Zoom Average CPU Usage' })
                                .exactOptional(),
                              zoom_max_cpu_usage: z
                                .string()
                                .meta({ description: 'Zoom Maximum CPU Usage' })
                                .exactOptional(),
                              zoom_min_cpu_usage: z
                                .string()
                                .meta({ description: 'Zoom Minimum CPU Usage' })
                                .exactOptional(),
                            })
                            .exactOptional(),
                          date_time: z.iso
                            .datetime({ offset: true })
                            .meta({ description: 'Date-time of QOS' })
                            .exactOptional(),
                          video_device_from_crc: z
                            .object({
                              avg_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                })
                                .exactOptional(),
                              bitrate: z
                                .string()
                                .meta({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                })
                                .exactOptional(),
                              jitter: z
                                .string()
                                .meta({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              latency: z
                                .string()
                                .meta({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              max_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'QoS metrics on video input being sent from a Cloud Room Connector used by the participant to join the meeting.',
                            })
                            .exactOptional(),
                          video_device_to_crc: z
                            .object({
                              avg_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                })
                                .exactOptional(),
                              bitrate: z
                                .string()
                                .meta({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                })
                                .exactOptional(),
                              jitter: z
                                .string()
                                .meta({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              latency: z
                                .string()
                                .meta({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              max_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'QoS metrics on video output received by a participant who joined the meeting via a Cloud Room Connector.',
                            })
                            .exactOptional(),
                          video_input: z
                            .intersection(
                              z
                                .object({
                                  avg_loss: z
                                    .string()
                                    .meta({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    })
                                    .exactOptional(),
                                  bitrate: z
                                    .string()
                                    .meta({
                                      description:
                                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    })
                                    .exactOptional(),
                                  jitter: z
                                    .string()
                                    .meta({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    })
                                    .exactOptional(),
                                  latency: z
                                    .string()
                                    .meta({
                                      description:
                                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    })
                                    .exactOptional(),
                                  max_loss: z
                                    .string()
                                    .meta({
                                      description:
                                        'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Quality of Service object.' }),
                              z.object({
                                frame_rate: z
                                  .string()
                                  .meta({
                                    description:
                                      'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                  })
                                  .exactOptional(),
                                resolution: z
                                  .string()
                                  .meta({
                                    description:
                                      'The number of pixels in each dimension that can be displayed by your video camera.',
                                  })
                                  .exactOptional(),
                              }),
                            )
                            .meta({ description: 'Quality of service object.' })
                            .exactOptional(),
                          video_output: z
                            .intersection(
                              z
                                .object({
                                  avg_loss: z
                                    .string()
                                    .meta({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    })
                                    .exactOptional(),
                                  bitrate: z
                                    .string()
                                    .meta({
                                      description:
                                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    })
                                    .exactOptional(),
                                  jitter: z
                                    .string()
                                    .meta({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    })
                                    .exactOptional(),
                                  latency: z
                                    .string()
                                    .meta({
                                      description:
                                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    })
                                    .exactOptional(),
                                  max_loss: z
                                    .string()
                                    .meta({
                                      description:
                                        'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Quality of Service object.' }),
                              z.object({
                                frame_rate: z
                                  .string()
                                  .meta({
                                    description:
                                      'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                  })
                                  .exactOptional(),
                                resolution: z
                                  .string()
                                  .meta({
                                    description:
                                      'The number of pixels in each dimension that can be displayed by your video camera.',
                                  })
                                  .exactOptional(),
                              }),
                            )
                            .meta({ description: 'Quality of service object.' })
                            .exactOptional(),
                        }),
                      )
                      .meta({ description: 'Quality of service provided to the user.' })
                      .exactOptional(),
                    version: z
                      .string()
                      .meta({ description: "Participant's Zoom Client version." })
                      .exactOptional(),
                  })
                  .meta({ description: 'Participant QOS.' }),
              )
              .meta({ description: 'Array of user objects.' })
              .exactOptional(),
          }),
        )
        .meta({ description: 'Participant QOS list.' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsWebinarsWebinarIdParticipantsSatisfaction: t.procedure
    .input(
      z.object({
        type: z.enum(['past', 'pastOne', 'live']).default('live').exactOptional(),
        page_size: z.int().max(300).default(30).exactOptional(),
        next_page_token: z.string().exactOptional(),
        webinarId: z.string(),
      }),
    )
    .output(
      z.object({
        next_page_token: z
          .string()
          .meta({
            description:
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          })
          .exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'The number of records returned within a single API call.' })
          .exactOptional(),
        participants: z
          .array(
            z.object({
              date_time: z.iso
                .datetime({ offset: true })
                .meta({ description: 'Date and time at which the feedback was submitted.' })
                .exactOptional(),
              email: z
                .email()
                .meta({ description: 'Email address of the participant.' })
                .exactOptional(),
              quality: z
                .enum(['GOOD', 'NOT GOOD'])
                .meta({
                  description:
                    'Feedback submitted by the participant. \n\n* `GOOD`: Thumbs up.\n* `NOT GOOD`: Thumbs down.',
                })
                .exactOptional(),
              user_id: z
                .string()
                .meta({ description: 'User ID of the participant.' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsWebinarsWebinarIdParticipantsSharing: t.procedure
    .input(
      z.object({
        webinarId: z.string(),
        type: z.enum(['past', 'live']).default('live').exactOptional(),
        page_size: z.int().max(300).default(30).exactOptional(),
        next_page_token: z.string().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z
          .object({
            next_page_token: z
              .string()
              .meta({
                description:
                  'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
              })
              .exactOptional(),
            page_count: z
              .int()
              .meta({ description: 'The number of pages returned for the request made.' })
              .exactOptional(),
            page_size: z
              .int()
              .max(300)
              .default(30)
              .meta({ description: 'The number of records returned within a single API call.' })
              .exactOptional(),
            total_records: z
              .int()
              .meta({ description: 'The number of all records available across pages.' })
              .exactOptional(),
          })
          .meta({ description: 'Pagination object.' }),
        z.object({
          participants: z
            .array(
              z.object({
                details: z
                  .array(
                    z.object({
                      content: z
                        .string()
                        .meta({ description: 'Type of content shared.' })
                        .exactOptional(),
                      end_time: z
                        .string()
                        .meta({ description: 'End time of sharing.' })
                        .exactOptional(),
                      start_time: z
                        .string()
                        .meta({ description: 'Start time of sharing.' })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'Array of sharing and recording details.' })
                  .exactOptional(),
                id: z
                  .string()
                  .meta({
                    description:
                      'Universally unique identifier of the Participant. It is the same as the User ID of the participant if the participant joins the meeting by logging into Zoom. If the participant joins the meeting without logging in, the value of this field will be blank.',
                  })
                  .exactOptional(),
                user_id: z
                  .string()
                  .meta({
                    description:
                      'Participant ID. This is a unique ID assigned to the participant joining a meeting and is valid for that meeting only.',
                  })
                  .exactOptional(),
                user_name: z
                  .string()
                  .meta({ description: 'Participant display name.' })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Array of participants.' })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsWebinarsWebinarIdParticipantsParticipantIdQos: t.procedure
    .input(
      z.object({
        webinarId: z.string(),
        participantId: z.string(),
        type: z.enum(['past', 'live']).default('live').exactOptional(),
      }),
    )
    .output(
      z
        .object({
          device: z
            .string()
            .meta({
              description: 'The type of device using which the participant joined the meeting.',
            })
            .exactOptional(),
          domain: z.string().meta({ description: "Participant's PC domain." }).exactOptional(),
          harddisk_id: z
            .string()
            .meta({ description: "Participant's hard disk ID." })
            .exactOptional(),
          ip_address: z.string().meta({ description: "Participant's IP address." }).exactOptional(),
          join_time: z.iso
            .datetime({ offset: true })
            .meta({ description: 'The time at which participant joined the meeting.' })
            .exactOptional(),
          leave_time: z.iso
            .datetime({ offset: true })
            .meta({ description: 'The time at which participant left the meeting.' })
            .exactOptional(),
          location: z.string().meta({ description: "Participant's location." }).exactOptional(),
          mac_addr: z.string().meta({ description: "Participant's MAC address." }).exactOptional(),
          pc_name: z.string().meta({ description: "Participant's PC name." }).exactOptional(),
          user_id: z.uuid().meta({ description: 'Participant ID.' }).exactOptional(),
          user_name: z.string().meta({ description: 'Participant display name.' }).exactOptional(),
          user_qos: z
            .array(
              z.object({
                as_device_from_crc: z
                  .object({
                    avg_loss: z
                      .string()
                      .meta({
                        description:
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                      })
                      .exactOptional(),
                    bitrate: z
                      .string()
                      .meta({
                        description:
                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                      })
                      .exactOptional(),
                    jitter: z
                      .string()
                      .meta({
                        description:
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                      })
                      .exactOptional(),
                    latency: z
                      .string()
                      .meta({
                        description:
                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                      })
                      .exactOptional(),
                    max_loss: z
                      .string()
                      .meta({
                        description:
                          'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'QoS metrics on screen shares by a participant who joined the meeting via a Cloud Room Connector.',
                  })
                  .exactOptional(),
                as_device_to_crc: z
                  .object({
                    avg_loss: z
                      .string()
                      .meta({
                        description:
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                      })
                      .exactOptional(),
                    bitrate: z
                      .string()
                      .meta({
                        description:
                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                      })
                      .exactOptional(),
                    jitter: z
                      .string()
                      .meta({
                        description:
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                      })
                      .exactOptional(),
                    latency: z
                      .string()
                      .meta({
                        description:
                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                      })
                      .exactOptional(),
                    max_loss: z
                      .string()
                      .meta({
                        description:
                          'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'QoS metrics on screen shares output being received by a participant who joined the meeting via a Cloud Room Connector.',
                  })
                  .exactOptional(),
                as_input: z
                  .intersection(
                    z
                      .object({
                        avg_loss: z
                          .string()
                          .meta({
                            description:
                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                          })
                          .exactOptional(),
                        bitrate: z
                          .string()
                          .meta({
                            description:
                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                          })
                          .exactOptional(),
                        jitter: z
                          .string()
                          .meta({
                            description:
                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                          })
                          .exactOptional(),
                        latency: z
                          .string()
                          .meta({
                            description:
                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                          })
                          .exactOptional(),
                        max_loss: z
                          .string()
                          .meta({
                            description:
                              'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Quality of Service object.' }),
                    z.object({
                      frame_rate: z
                        .string()
                        .meta({
                          description:
                            'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                        })
                        .exactOptional(),
                      resolution: z
                        .string()
                        .meta({
                          description:
                            'The number of pixels in each dimension that can be displayed by your video camera.',
                        })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'Quality of service object.' })
                  .exactOptional(),
                as_output: z
                  .intersection(
                    z
                      .object({
                        avg_loss: z
                          .string()
                          .meta({
                            description:
                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                          })
                          .exactOptional(),
                        bitrate: z
                          .string()
                          .meta({
                            description:
                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                          })
                          .exactOptional(),
                        jitter: z
                          .string()
                          .meta({
                            description:
                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                          })
                          .exactOptional(),
                        latency: z
                          .string()
                          .meta({
                            description:
                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                          })
                          .exactOptional(),
                        max_loss: z
                          .string()
                          .meta({
                            description:
                              'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Quality of Service object.' }),
                    z.object({
                      frame_rate: z
                        .string()
                        .meta({
                          description:
                            'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                        })
                        .exactOptional(),
                      resolution: z
                        .string()
                        .meta({
                          description:
                            'The number of pixels in each dimension that can be displayed by your video camera.',
                        })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'Quality of service object.' })
                  .exactOptional(),
                audio_device_from_crc: z
                  .object({
                    avg_loss: z
                      .string()
                      .meta({
                        description:
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                      })
                      .exactOptional(),
                    bitrate: z
                      .string()
                      .meta({
                        description:
                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                      })
                      .exactOptional(),
                    jitter: z
                      .string()
                      .meta({
                        description:
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                      })
                      .exactOptional(),
                    latency: z
                      .string()
                      .meta({
                        description:
                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                      })
                      .exactOptional(),
                    max_loss: z
                      .string()
                      .meta({
                        description:
                          'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'QoS metrics on audio being sent by a participant who joined the meeting via a Cloud Room Connector.',
                  })
                  .exactOptional(),
                audio_device_to_crc: z
                  .object({
                    avg_loss: z
                      .string()
                      .meta({
                        description:
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                      })
                      .exactOptional(),
                    bitrate: z
                      .string()
                      .meta({
                        description:
                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                      })
                      .exactOptional(),
                    jitter: z
                      .string()
                      .meta({
                        description:
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                      })
                      .exactOptional(),
                    latency: z
                      .string()
                      .meta({
                        description:
                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                      })
                      .exactOptional(),
                    max_loss: z
                      .string()
                      .meta({
                        description:
                          'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'QoS metrics on audio received by a participant who joined the meeting via a Cloud Room Connector.',
                  })
                  .exactOptional(),
                audio_input: z
                  .object({
                    avg_loss: z
                      .string()
                      .meta({
                        description:
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                      })
                      .exactOptional(),
                    bitrate: z
                      .string()
                      .meta({
                        description:
                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                      })
                      .exactOptional(),
                    jitter: z
                      .string()
                      .meta({
                        description:
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                      })
                      .exactOptional(),
                    latency: z
                      .string()
                      .meta({
                        description:
                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                      })
                      .exactOptional(),
                    max_loss: z
                      .string()
                      .meta({
                        description:
                          'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'Quality of Service object.' })
                  .exactOptional(),
                audio_output: z
                  .object({
                    avg_loss: z
                      .string()
                      .meta({
                        description:
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                      })
                      .exactOptional(),
                    bitrate: z
                      .string()
                      .meta({
                        description:
                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                      })
                      .exactOptional(),
                    jitter: z
                      .string()
                      .meta({
                        description:
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                      })
                      .exactOptional(),
                    latency: z
                      .string()
                      .meta({
                        description:
                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                      })
                      .exactOptional(),
                    max_loss: z
                      .string()
                      .meta({
                        description:
                          'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'Quality of Service object.' })
                  .exactOptional(),
                cpu_usage: z
                  .object({
                    system_max_cpu_usage: z
                      .string()
                      .meta({ description: 'System Maximum CPU Usage' })
                      .exactOptional(),
                    zoom_avg_cpu_usage: z
                      .string()
                      .meta({ description: 'Zoom Average CPU Usage' })
                      .exactOptional(),
                    zoom_max_cpu_usage: z
                      .string()
                      .meta({ description: 'Zoom Maximum CPU Usage' })
                      .exactOptional(),
                    zoom_min_cpu_usage: z
                      .string()
                      .meta({ description: 'Zoom Minimum CPU Usage' })
                      .exactOptional(),
                  })
                  .exactOptional(),
                date_time: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Date-time of QOS' })
                  .exactOptional(),
                video_device_from_crc: z
                  .object({
                    avg_loss: z
                      .string()
                      .meta({
                        description:
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                      })
                      .exactOptional(),
                    bitrate: z
                      .string()
                      .meta({
                        description:
                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                      })
                      .exactOptional(),
                    jitter: z
                      .string()
                      .meta({
                        description:
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                      })
                      .exactOptional(),
                    latency: z
                      .string()
                      .meta({
                        description:
                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                      })
                      .exactOptional(),
                    max_loss: z
                      .string()
                      .meta({
                        description:
                          'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'QoS metrics on video input being sent from a Cloud Room Connector used by the participant to join the meeting.',
                  })
                  .exactOptional(),
                video_device_to_crc: z
                  .object({
                    avg_loss: z
                      .string()
                      .meta({
                        description:
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                      })
                      .exactOptional(),
                    bitrate: z
                      .string()
                      .meta({
                        description:
                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                      })
                      .exactOptional(),
                    jitter: z
                      .string()
                      .meta({
                        description:
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                      })
                      .exactOptional(),
                    latency: z
                      .string()
                      .meta({
                        description:
                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                      })
                      .exactOptional(),
                    max_loss: z
                      .string()
                      .meta({
                        description:
                          'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'QoS metrics on video output received by a participant who joined the meeting via a Cloud Room Connector.',
                  })
                  .exactOptional(),
                video_input: z
                  .intersection(
                    z
                      .object({
                        avg_loss: z
                          .string()
                          .meta({
                            description:
                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                          })
                          .exactOptional(),
                        bitrate: z
                          .string()
                          .meta({
                            description:
                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                          })
                          .exactOptional(),
                        jitter: z
                          .string()
                          .meta({
                            description:
                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                          })
                          .exactOptional(),
                        latency: z
                          .string()
                          .meta({
                            description:
                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                          })
                          .exactOptional(),
                        max_loss: z
                          .string()
                          .meta({
                            description:
                              'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Quality of Service object.' }),
                    z.object({
                      frame_rate: z
                        .string()
                        .meta({
                          description:
                            'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                        })
                        .exactOptional(),
                      resolution: z
                        .string()
                        .meta({
                          description:
                            'The number of pixels in each dimension that can be displayed by your video camera.',
                        })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'Quality of service object.' })
                  .exactOptional(),
                video_output: z
                  .intersection(
                    z
                      .object({
                        avg_loss: z
                          .string()
                          .meta({
                            description:
                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                          })
                          .exactOptional(),
                        bitrate: z
                          .string()
                          .meta({
                            description:
                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                          })
                          .exactOptional(),
                        jitter: z
                          .string()
                          .meta({
                            description:
                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                          })
                          .exactOptional(),
                        latency: z
                          .string()
                          .meta({
                            description:
                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                          })
                          .exactOptional(),
                        max_loss: z
                          .string()
                          .meta({
                            description:
                              'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Quality of Service object.' }),
                    z.object({
                      frame_rate: z
                        .string()
                        .meta({
                          description:
                            'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                        })
                        .exactOptional(),
                      resolution: z
                        .string()
                        .meta({
                          description:
                            'The number of pixels in each dimension that can be displayed by your video camera.',
                        })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'Quality of service object.' })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Quality of service provided to the user.' })
            .exactOptional(),
          version: z
            .string()
            .meta({ description: "Participant's Zoom Client version." })
            .exactOptional(),
        })
        .meta({ description: 'Participant QOS.' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsZoomrooms: t.procedure
    .input(
      z.object({
        page_size: z.int().max(300).default(30).exactOptional(),
        page_number: z.int().default(1).exactOptional(),
        next_page_token: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .intersection(
          z
            .object({
              next_page_token: z.string().exactOptional(),
              page_count: z
                .int()
                .meta({ description: 'The number of pages returned for the request made.' })
                .exactOptional(),
              page_number: z
                .int()
                .default(1)
                .meta({ description: 'The page number of the current results.' })
                .exactOptional(),
              page_size: z
                .int()
                .max(300)
                .default(30)
                .meta({ description: 'The number of records returned with a single API call.' })
                .exactOptional(),
              total_records: z
                .int()
                .meta({
                  description: 'The total number of all the records available across pages.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Pagination Object.' }),
          z.object({
            zoom_rooms: z
              .array(
                z
                  .object({
                    account_type: z
                      .string()
                      .meta({ description: 'Zoom room email type.' })
                      .exactOptional(),
                    calender_name: z
                      .string()
                      .meta({ description: 'Zoom calendar name.' })
                      .exactOptional(),
                    camera: z.string().meta({ description: 'Zoom room camera.' }).exactOptional(),
                    device_ip: z
                      .string()
                      .meta({ description: 'Zoom room device IP.' })
                      .exactOptional(),
                    email: z.string().meta({ description: 'Zoom room email.' }).exactOptional(),
                    health: z.string().exactOptional(),
                    id: z.string().meta({ description: 'Zoom room ID.' }).exactOptional(),
                    issues: z
                      .array(z.string())
                      .meta({ description: 'Zoom Room issues.' })
                      .exactOptional(),
                    last_start_time: z
                      .string()
                      .meta({ description: 'Zoom room last start time.' })
                      .exactOptional(),
                    location: z
                      .string()
                      .meta({ description: 'Zoom room location.' })
                      .exactOptional(),
                    microphone: z
                      .string()
                      .meta({ description: 'Zoom room microphone.' })
                      .exactOptional(),
                    room_name: z.string().meta({ description: 'Zoom room name.' }).exactOptional(),
                    speaker: z.string().meta({ description: 'Zoom room speaker.' }).exactOptional(),
                    status: z.string().meta({ description: 'Zoom room status.' }).exactOptional(),
                  })
                  .meta({ description: 'Zoom room.' }),
              )
              .meta({ description: 'Array of Zoom Rooms' })
              .exactOptional(),
          }),
        )
        .meta({ description: 'Zoom Room List' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsZoomroomsIssues: t.procedure
    .input(z.object({ from: z.iso.date(), to: z.iso.date() }))
    .output(
      z.intersection(
        z.object({
          from: z.iso.date().meta({ description: 'Start date for this report' }).exactOptional(),
          to: z.iso.date().meta({ description: 'End date for this report' }).exactOptional(),
          total_records: z
            .int()
            .meta({ description: 'The number of all records available across pages' })
            .exactOptional(),
        }),
        z.object({
          issues: z
            .array(
              z.object({
                issue_name: z
                  .string()
                  .meta({
                    description:
                      'Issue Name.<br> The value of the this field could be one of the following:<br>\n* `Room Controller disconnected`<br>\n* `Room Controller connected`\n* `Selected camera has disconnected`\n* `Selected camera is reconnected`\n* `Selected microphone has disconnected`\n* `Selected microphone is reconnected`\n* `Selected speaker has disconnected`\n* `Selected speaker is reconnected`\n* `Zoom room is offline`\n* `Zoom room is online`\n* `High CPU usage is detected`\n* `Low bandwidth network is detected`\n* `{name} battery is low`\n* `{name} battery is normal`\n* `{name} disconnected`\n* `{name} connected`\n* `{name} is not charging`\n\nPossible values for {name}: <br>\n* Zoom Rooms Computer \n* Controller\n* Scheduling Display',
                  })
                  .exactOptional(),
                zoom_rooms_count: z
                  .int()
                  .meta({ description: 'Zoom Room Count of Issue' })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsZoomroomsZoomroomId: t.procedure
    .input(
      z.object({
        zoomroomId: z.string(),
        from: z.iso.date(),
        to: z.iso.date(),
        page_size: z.int().max(300).default(30).exactOptional(),
        next_page_token: z.string().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z
          .object({
            account_type: z.string().meta({ description: 'Zoom room email type.' }).exactOptional(),
            calender_name: z.string().meta({ description: 'Zoom calendar name.' }).exactOptional(),
            camera: z.string().meta({ description: 'Zoom room camera.' }).exactOptional(),
            device_ip: z.string().meta({ description: 'Zoom room device IP.' }).exactOptional(),
            email: z.string().meta({ description: 'Zoom room email.' }).exactOptional(),
            health: z.string().meta({ description: 'Health of the Zoom Room.' }).exactOptional(),
            id: z.string().meta({ description: 'Zoom room ID.' }).exactOptional(),
            issues: z
              .array(z.string())
              .meta({ description: 'Issues encountered by the Zoom Room.' })
              .exactOptional(),
            last_start_time: z
              .string()
              .meta({ description: 'Zoom room last start time.' })
              .exactOptional(),
            location: z.string().meta({ description: 'Zoom room location.' }).exactOptional(),
            microphone: z.string().meta({ description: 'Zoom room microphone.' }).exactOptional(),
            room_name: z.string().meta({ description: 'Zoom room name.' }).exactOptional(),
            speaker: z.string().meta({ description: 'Zoom room speaker.' }).exactOptional(),
            status: z.string().meta({ description: 'Zoom room status.' }).exactOptional(),
          })
          .meta({ description: 'Zoom room.' }),
        z.object({
          live_meeting: z
            .object({
              custom_keys: z
                .array(
                  z.object({
                    key: z
                      .string()
                      .max(64)
                      .meta({ description: 'Custom key associated with the meetinh.' })
                      .exactOptional(),
                    value: z
                      .string()
                      .max(256)
                      .meta({ description: 'Value of the custom key associated with the meeting.' })
                      .exactOptional(),
                  }),
                )
                .max(10)
                .meta({ description: 'Custom keys and values assigned to the meeting.' })
                .exactOptional(),
              dept: z.string().meta({ description: 'Department of the host.' }).exactOptional(),
              duration: z.string().meta({ description: 'Meeting duration.' }).exactOptional(),
              email: z.string().meta({ description: 'Email address of the host.' }).exactOptional(),
              end_time: z.iso
                .datetime({ offset: true })
                .meta({ description: 'Meeting end time.' })
                .exactOptional(),
              has_3rd_party_audio: z
                .boolean()
                .meta({
                  description:
                    'Indicates whether or not [third party audio](https://support.zoom.us/hc/en-us/articles/202470795-3rd-Party-Audio-Conference) was used in the meeting.',
                })
                .exactOptional(),
              has_pstn: z
                .boolean()
                .meta({ description: 'Indicates whether or not the PSTN was used in the meeting.' })
                .exactOptional(),
              has_recording: z
                .boolean()
                .meta({
                  description:
                    'Indicates whether or not the recording feature was used in the meeting. ',
                })
                .exactOptional(),
              has_screen_share: z
                .boolean()
                .meta({
                  description:
                    'Indicates whether or not screenshare feature was used in the meeting.',
                })
                .exactOptional(),
              has_sip: z
                .boolean()
                .meta({
                  description: 'Indicates whether or not someone joined the meeting using SIP.',
                })
                .exactOptional(),
              has_video: z
                .boolean()
                .meta({ description: 'Indicates whether or not video was used in the meeting.' })
                .exactOptional(),
              has_voip: z
                .boolean()
                .meta({ description: 'Indicates whether or not VoIP was used in the meeting.' })
                .exactOptional(),
              host: z.string().meta({ description: 'Host display name.' }).exactOptional(),
              id: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description:
                    '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
                })
                .exactOptional(),
              in_room_participants: z
                .int()
                .meta({ description: 'The number of Zoom Room participants in the meeting.' })
                .exactOptional(),
              participants: z
                .int()
                .meta({ description: 'Meeting participant count.' })
                .exactOptional(),
              start_time: z.iso
                .datetime({ offset: true })
                .meta({ description: 'Meeting start time.' })
                .exactOptional(),
              topic: z.string().meta({ description: 'Meeting topic.' }).exactOptional(),
              user_type: z
                .string()
                .meta({ description: 'License type of the user.' })
                .exactOptional(),
              uuid: z
                .uuid()
                .meta({
                  description:
                    "Meeting UUID. Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.",
                })
                .exactOptional(),
            })
            .meta({ description: 'Meeting metric details.' })
            .exactOptional(),
          past_meetings: z
            .intersection(
              z.intersection(
                z.object({
                  from: z.iso
                    .date()
                    .meta({ description: "Start date for this report in 'yyyy-mm-dd' format." })
                    .exactOptional(),
                  to: z.iso
                    .date()
                    .meta({ description: "End date for this report in 'yyyy-mm-dd' format." })
                    .exactOptional(),
                }),
                z
                  .object({
                    next_page_token: z
                      .string()
                      .meta({
                        description:
                          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                      })
                      .exactOptional(),
                    page_count: z
                      .int()
                      .meta({ description: 'The number of pages returned for the request made.' })
                      .exactOptional(),
                    page_size: z
                      .int()
                      .max(300)
                      .default(30)
                      .meta({
                        description: 'The number of records returned within a single API call.',
                      })
                      .exactOptional(),
                    total_records: z
                      .int()
                      .meta({ description: 'The number of all records available across pages.' })
                      .exactOptional(),
                  })
                  .meta({ description: 'Pagination object.' }),
              ),
              z.object({
                meetings: z
                  .array(
                    z
                      .object({
                        custom_keys: z
                          .array(
                            z.object({
                              key: z
                                .string()
                                .max(64)
                                .meta({ description: 'Custom key associated with the meetinh.' })
                                .exactOptional(),
                              value: z
                                .string()
                                .max(256)
                                .meta({
                                  description:
                                    'Value of the custom key associated with the meeting.',
                                })
                                .exactOptional(),
                            }),
                          )
                          .max(10)
                          .meta({ description: 'Custom keys and values assigned to the meeting.' })
                          .exactOptional(),
                        dept: z
                          .string()
                          .meta({ description: 'Department of the host.' })
                          .exactOptional(),
                        duration: z
                          .string()
                          .meta({ description: 'Meeting duration.' })
                          .exactOptional(),
                        email: z
                          .string()
                          .meta({ description: 'Email address of the host.' })
                          .exactOptional(),
                        end_time: z.iso
                          .datetime({ offset: true })
                          .meta({ description: 'Meeting end time.' })
                          .exactOptional(),
                        has_3rd_party_audio: z
                          .boolean()
                          .meta({
                            description:
                              'Indicates whether or not [third party audio](https://support.zoom.us/hc/en-us/articles/202470795-3rd-Party-Audio-Conference) was used in the meeting.',
                          })
                          .exactOptional(),
                        has_pstn: z
                          .boolean()
                          .meta({
                            description:
                              'Indicates whether or not the PSTN was used in the meeting.',
                          })
                          .exactOptional(),
                        has_recording: z
                          .boolean()
                          .meta({
                            description:
                              'Indicates whether or not the recording feature was used in the meeting. ',
                          })
                          .exactOptional(),
                        has_screen_share: z
                          .boolean()
                          .meta({
                            description:
                              'Indicates whether or not screenshare feature was used in the meeting.',
                          })
                          .exactOptional(),
                        has_sip: z
                          .boolean()
                          .meta({
                            description:
                              'Indicates whether or not someone joined the meeting using SIP.',
                          })
                          .exactOptional(),
                        has_video: z
                          .boolean()
                          .meta({
                            description: 'Indicates whether or not video was used in the meeting.',
                          })
                          .exactOptional(),
                        has_voip: z
                          .boolean()
                          .meta({
                            description: 'Indicates whether or not VoIP was used in the meeting.',
                          })
                          .exactOptional(),
                        host: z
                          .string()
                          .meta({ description: 'Host display name.' })
                          .exactOptional(),
                        id: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description:
                              '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
                          })
                          .exactOptional(),
                        in_room_participants: z
                          .int()
                          .meta({
                            description: 'The number of Zoom Room participants in the meeting.',
                          })
                          .exactOptional(),
                        participants: z
                          .int()
                          .meta({ description: 'Meeting participant count.' })
                          .exactOptional(),
                        start_time: z.iso
                          .datetime({ offset: true })
                          .meta({ description: 'Meeting start time.' })
                          .exactOptional(),
                        topic: z.string().meta({ description: 'Meeting topic.' }).exactOptional(),
                        user_type: z
                          .string()
                          .meta({ description: 'License type of the user.' })
                          .exactOptional(),
                        uuid: z
                          .uuid()
                          .meta({
                            description:
                              "Meeting UUID. Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.",
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Meeting metric details.' }),
                  )
                  .meta({ description: 'Array of meeting objects.' })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
