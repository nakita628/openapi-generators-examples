import { os } from '@orpc/server'
import * as z from 'zod'

export const getPastMeetingsMeetingIdFiles = os
  .route({
    method: 'GET',
    path: '/past_meetings/{meetingId}/files',
    tags: ['Deprecated API Endpoints'],
    summary: "List past meeting's files",
    description:
      '**Note: This API has been deprecated and is no longer supported due to GCM encryption updates for security purposes.** To learn about saving the in-meeting chat files via Zoom Client, refer to the [Saving in-meeting chat](https://support.zoom.us/hc/en-us/articles/115004792763-Saving-in-meeting-chat) guide.\n\nList files sent via in-meeting chat during a meeting. The in-meeting files are deleted after 24 hours of the meeting completion time. \n<br><br>\n**Scope:** `meeting:read`, `meeting:read:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium` ',
    successDescription: '**HTTP Status Code:** `200` **OK**<br>\nFiles retrieved successfully.',
  })
  .input(z.object({ meetingId: z.coerce.bigint().pipe(z.int64()) }))
  .output(
    z.object({
      in_meeting_files: z
        .array(
          z.object({
            download_url: z
              .string()
              .meta({ description: 'URL to download the file.' })
              .exactOptional(),
            file_name: z.string().meta({ description: 'Name of the file.' }).exactOptional(),
            file_size: z.int().meta({ description: 'Size of the file in bytes.' }).exactOptional(),
          }),
        )
        .exactOptional(),
      total_records: z
        .int()
        .meta({ description: 'The total number of files found.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPastMeetingsMeetingIdInstances = os
  .route({
    method: 'GET',
    path: '/past_meetings/{meetingId}/instances',
    tags: ['Meetings'],
    summary: 'List ended meeting instances',
    description:
      'Get a list of ended meeting instances<br><br>\n**Scopes:** `meeting:read:admin` `meeting:read`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium` ',
    successDescription:
      '**HTTP Status Code:** `200`<br>\nList of ended meeting instances returned.',
  })
  .input(z.object({ meetingId: z.coerce.bigint().pipe(z.int64()) }))
  .output(
    z
      .object({
        meetings: z
          .array(
            z.object({
              start_time: z.iso
                .datetime({ offset: true })
                .meta({ description: 'Start time' })
                .exactOptional(),
              uuid: z
                .string()
                .meta({
                  description:
                    "Meeting UUID. Unique meeting ID. Each meeting instance will generate its own Meeting UUID (i.e., after a meeting ends, a new UUID will be generated for the next instance of the meeting). Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.\n\n",
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'List of ended meeting instances.' })
          .exactOptional(),
      })
      .meta({ description: 'List of Meetings' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPastMeetingsMeetingIdPolls = os
  .route({
    method: 'GET',
    path: '/past_meetings/{meetingId}/polls',
    tags: ['Meetings'],
    summary: "List past meeting's poll results",
    description:
      '[Polls](https://support.zoom.us/hc/en-us/articles/213756303-Polling-for-Meetings) allow the meeting host to survey attendees. Use this API to list poll results of a meeting.<br><br>\n\n**Scopes**: `meeting:read:admin`, `meeting:read`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium` <br>\n**Prerequisites**:<br>\n* Host user type must be **Pro**.\n* Meeting must be a scheduled meeting. Instant meetings do not have polling features enabled.',
    successDescription: '**HTTP Status Code:** `200` **OK**<br>\nPolls returned successfully.',
  })
  .input(z.object({ meetingId: z.string() }))
  .output(
    z.object({
      id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
        })
        .exactOptional(),
      questions: z
        .array(
          z.object({
            email: z
              .string()
              .meta({ description: 'Email address of the user who submitted answers to the poll.' })
              .exactOptional(),
            name: z
              .string()
              .meta({
                description:
                  'Name of the user who submitted answers to the poll. If "anonymous" option is enabled for a poll, the participant\'s polling information will be kept anonymous and the value of `name` field will be "Anonymous Attendee".',
              })
              .exactOptional(),
            question_details: z
              .array(
                z.object({
                  answer: z
                    .string()
                    .meta({ description: 'Answer submitted by the user.' })
                    .exactOptional(),
                  date_time: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description: 'Date and time at which the answer to the poll was submitted.',
                    })
                    .exactOptional(),
                  polling_id: z
                    .string()
                    .meta({ description: 'Unique identifier of the poll.' })
                    .exactOptional(),
                  question: z
                    .string()
                    .meta({ description: 'Question asked during the poll.' })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          }),
        )
        .exactOptional(),
      start_time: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The start time of the meeting.' })
        .exactOptional(),
      uuid: z.string().meta({ description: 'Meeting UUID.' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPastMeetingsMeetingUUID = os
  .route({
    method: 'GET',
    path: '/past_meetings/{meetingUUID}',
    tags: ['Meetings'],
    summary: 'Get past meeting details',
    description:
      "Get details on a past meeting. <br><br>\n**Scopes:** `meeting:read:admin` `meeting:read`\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n> **Note**: Please double encode your UUID when using this API if the UUID begins with a '/'or contains '//' in it.",
    successDescription: '**HTTP Status Code:** `200`<br>\nMeeting details returned.',
  })
  .input(z.object({ meetingUUID: z.string() }))
  .output(
    z.object({
      duration: z.int().meta({ description: 'Meeting duration.' }).exactOptional(),
      end_time: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Meeting end time (GMT).' })
        .exactOptional(),
      host_id: z.string().meta({ description: 'Host ID.' }).exactOptional(),
      id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
        })
        .exactOptional(),
      participants_count: z
        .int()
        .meta({ description: 'Number of meeting participants.' })
        .exactOptional(),
      start_time: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Meeting start time (GMT).' })
        .exactOptional(),
      topic: z.string().meta({ description: 'Meeting topic.' }).exactOptional(),
      total_minutes: z
        .int()
        .meta({ description: 'Sum of meeting minutes from all participants in the meeting.' })
        .exactOptional(),
      type: z.int().meta({ description: 'Meeting type.' }).exactOptional(),
      user_email: z.string().meta({ description: 'User email.' }).exactOptional(),
      user_name: z.string().meta({ description: 'User display name.' }).exactOptional(),
      uuid: z.uuid().meta({ description: 'Meeting UUID.' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPastMeetingsMeetingUUIDParticipants = os
  .route({
    method: 'GET',
    path: '/past_meetings/{meetingUUID}/participants',
    tags: ['Meetings'],
    summary: 'Get past meeting participants',
    description:
      "Retrieve information on participants from a past meeting. <br><br>\n**Scopes:** `meeting:read:admin` `meeting:read`\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n**Prerequisites:**<br>\n* Paid account on a Pro or higher plan.\n\n<br> <br>  **Note**: Please double encode your UUID when using this API if the UUID begins with a '/'or contains '//' in it.\n",
    successDescription: "**HTTP Status Code:** `200`<br>\nMeeting participants' report returned.",
  })
  .input(
    z.object({
      meetingUUID: z.string(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(300),
        )
        .default(30)
        .exactOptional(),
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
              id: z
                .uuid()
                .meta({
                  description:
                    'Universally unique identifier of the Participant. It is the same as the User ID of the participant if the participant joins the meeting by logging into Zoom. If the participant joins the meeting without logging in, the value of this field will be blank.',
                })
                .exactOptional(),
              name: z.string().meta({ description: 'Participant display name.' }).exactOptional(),
              user_email: z
                .string()
                .meta({
                  description:
                    'Email address of the user. This field will be returned if the user logged into Zoom to join the meeting.',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Array of meeting participant objects.' })
          .exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
