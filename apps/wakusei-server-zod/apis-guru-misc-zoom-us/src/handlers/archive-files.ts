import { os } from '@orpc/server'
import * as z from 'zod'

export const getArchiveFiles = os
  .route({
    method: 'GET',
    path: '/archive_files',
    tags: ['Cloud Recording'],
    summary: 'List archived files',
    description:
      'Zoom’s [archiving solution](https://support.zoom.us/hc/en-us/articles/360050431572-Archiving-Meeting-and-Webinar-data) allows account administrators to set up an automated mechanism to record, collect and archive meeting data to a 3rd party platform of their choice and hence, satisfy FINRA and/ or other compliance requirements.<br><br>\nUse this API to retrieve archived meeting or webinar files of an account.\n\n**Scope:** `recording:read:admin`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br><br>\n**Prerequisites:** <br>\n* Enable cloud recording.\n* Follow the [enablement process](https://support.zoom.us/hc/en-us/articles/360050431572-Archiving-Meeting-and-Webinar-data#h_01ENPBD3WR68D7FAKTBY92SG45) to access the archiving feature.',
    successDescription: '**HTTP Status Code:** `200` **OK**\nArchived files returned.\n',
  })
  .input(
    z.object({
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(300),
        )
        .default(30)
        .exactOptional(),
      next_page_token: z.string().exactOptional(),
      from: z.string().exactOptional(),
      to: z.string().exactOptional(),
      query_data_type: z
        .enum(['meeting_start_time', 'archive_complete_time'])
        .default('meeting_start_time')
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      from: z
        .string()
        .meta({
          description:
            'Start date for the query in "yyyy-MM-dd\'T\'HH:mm:ss\'Z\'" format. The duration for the query defined using the "from" and "to" parameters should not exceed 7 days as this API only provides a week\'s data at once.',
        })
        .exactOptional(),
      meetings: z
        .array(
          z.object({
            archive_files: z
              .array(
                z.object({
                  download_url: z
                    .string()
                    .meta({
                      description:
                        'The URL using which the archived file can be downloaded. To download the archived file of a meeting or a webinar hosted in your account, create a [Zoom JWT App Type](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app). Use the generated JWT token as the value of the access_token query parameter and include this query parameter at the end of the URL as shown in the example.\n \nExample: `https://{{base-domain}}/rec/archive/download/xxx?access_token={{Your-JWT}}`\n\nIf a user has authorized and installed your OAuth app that supports archiving, use the user’s [OAuth access token](https://marketplace.zoom.us/docs/guides/auth/oauth) to download the file.\n\nExample: `https://{{base-domain}}/rec/archive/download/xxx?access_token={{ OAuth Access Token }}`',
                    })
                    .exactOptional(),
                  file_extension: z
                    .string()
                    .meta({ description: 'Extension of the recording file.\n' })
                    .exactOptional(),
                  file_size: z
                    .int()
                    .meta({ description: 'The recording file size.\n' })
                    .exactOptional(),
                  file_type: z
                    .string()
                    .meta({
                      description:
                        'Recorded file type. The value of this field could be one of the following:\n\n`MP4`: Video file of the recording.<br>\n`M4A`: Audio-only file of the recording.<br>\n`TRANSCRIPT`: Transcription file of the recording in VTT format.\nCHAT: A TXT file containing in-meeting chat messages that were sent during the meeting.<br>\n`CC`: File containing closed captions of the recording in VTT file format.<br>\n`CSV`: File containing polling data in csv format.',
                    })
                    .exactOptional(),
                  id: z
                    .string()
                    .meta({ description: 'Unique identifier of the archived file.\n' })
                    .exactOptional(),
                  recording_type: z
                    .string()
                    .meta({
                      description:
                        'The recording type. The value of this field can be one of the following:\n* `shared_screen_with_speaker_view(CC)`\n* `shared_screen_with_speaker_view`\n* `shared_screen_with_gallery_view`\n* `speaker_view`\n* `gallery_view`\n* `shared_screen`\n* `audio_only`\n* `audio_transcript`\n* `chat_file`,\n* `active_speaker`\n* `host_video`\n',
                    })
                    .exactOptional(),
                  status: z
                    .string()
                    .meta({ description: 'Status of the archived file.\n' })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            duration: z
              .int()
              .meta({ description: 'Scheduled duration of the meeting or the webinar.' })
              .exactOptional(),
            host_id: z
              .string()
              .meta({
                description:
                  'ID of the user set as the host of meeting or the webinar that was archived.\n',
              })
              .exactOptional(),
            id: z
              .int()
              .meta({
                description:
                  'Unique identifier of the meeting(meetingId) or the webinar(webinarId).\n',
              })
              .exactOptional(),
            recording_count: z
              .int()
              .meta({
                description:
                  'Number of recording files returned in the response of this API call.\n',
              })
              .exactOptional(),
            start_time: z
              .string()
              .meta({ description: 'The time at which the meeting or the webinar started.\n' })
              .exactOptional(),
            timezone: z.string().meta({ description: 'Timezone of the host.' }).exactOptional(),
            topic: z.string().meta({ description: 'Meeting or webinar topic.' }).exactOptional(),
            total_size: z
              .int()
              .meta({ description: 'Total size of the archive.\n' })
              .exactOptional(),
            type: z
              .int()
              .meta({
                description:
                  'Type of the meeting or the webinar that was archived.<br>\n<br>Meeting types:<br>\n`1` - Instant meeting<br>\n`2` - Scheduled meeting<br>\n`3` - Recurring meeting with no fixed time<br>\n8 - Recurring meeting with fixed time\n \nWebinar types:<br>\n`5` - Webinar<br>\n`6` - Recurring webinar with no fixed time<br>\n`9` - Recurring webinar with a fixed time\n',
              })
              .exactOptional(),
            uuid: z
              .string()
              .meta({
                description:
                  'Unique identifier of the meeting instance or the webinar instance during which the archiving took place. Each instance of the meeting will have its own UUID.\n',
              })
              .exactOptional(),
          }),
        )
        .exactOptional(),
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
      to: z
        .string()
        .meta({ description: "End date for the query in \"yyyy-MM-dd'T'HH:mm:ss'Z'\" format. " })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
