import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 300'),
      'next_page_token?': type('string'),
      'from?': type('string'),
      'to?': type('string'),
      'query_data_type?': type("'meeting_start_time' | 'archive_complete_time'"),
    }),
  )
  .output(
    type({
      'from?': type('string').describe(
        'Start date for the query in "yyyy-MM-dd\'T\'HH:mm:ss\'Z\'" format. The duration for the query defined using the "from" and "to" parameters should not exceed 7 days as this API only provides a week\'s data at once.',
      ),
      'meetings?': type(
        type({
          'archive_files?': type(
            type({
              'download_url?': type('string').describe(
                'The URL using which the archived file can be downloaded. To download the archived file of a meeting or a webinar hosted in your account, create a [Zoom JWT App Type](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app). Use the generated JWT token as the value of the access_token query parameter and include this query parameter at the end of the URL as shown in the example.\n \nExample: `https://{{base-domain}}/rec/archive/download/xxx?access_token={{Your-JWT}}`\n\nIf a user has authorized and installed your OAuth app that supports archiving, use the user’s [OAuth access token](https://marketplace.zoom.us/docs/guides/auth/oauth) to download the file.\n\nExample: `https://{{base-domain}}/rec/archive/download/xxx?access_token={{ OAuth Access Token }}`',
              ),
              'file_extension?': type('string').describe('Extension of the recording file.\n'),
              'file_size?': type('number.integer').describe('The recording file size.\n'),
              'file_type?': type('string').describe(
                'Recorded file type. The value of this field could be one of the following:\n\n`MP4`: Video file of the recording.<br>\n`M4A`: Audio-only file of the recording.<br>\n`TRANSCRIPT`: Transcription file of the recording in VTT format.\nCHAT: A TXT file containing in-meeting chat messages that were sent during the meeting.<br>\n`CC`: File containing closed captions of the recording in VTT file format.<br>\n`CSV`: File containing polling data in csv format.',
              ),
              'id?': type('string').describe('Unique identifier of the archived file.\n'),
              'recording_type?': type('string').describe(
                'The recording type. The value of this field can be one of the following:\n* `shared_screen_with_speaker_view(CC)`\n* `shared_screen_with_speaker_view`\n* `shared_screen_with_gallery_view`\n* `speaker_view`\n* `gallery_view`\n* `shared_screen`\n* `audio_only`\n* `audio_transcript`\n* `chat_file`,\n* `active_speaker`\n* `host_video`\n',
              ),
              'status?': type('string').describe('Status of the archived file.\n'),
            }),
          ).array(),
          'duration?': type('number.integer').describe(
            'Scheduled duration of the meeting or the webinar.',
          ),
          'host_id?': type('string').describe(
            'ID of the user set as the host of meeting or the webinar that was archived.\n',
          ),
          'id?': type('number.integer').describe(
            'Unique identifier of the meeting(meetingId) or the webinar(webinarId).\n',
          ),
          'recording_count?': type('number.integer').describe(
            'Number of recording files returned in the response of this API call.\n',
          ),
          'start_time?': type('string').describe(
            'The time at which the meeting or the webinar started.\n',
          ),
          'timezone?': type('string').describe('Timezone of the host.'),
          'topic?': type('string').describe('Meeting or webinar topic.'),
          'total_size?': type('number.integer').describe('Total size of the archive.\n'),
          'type?': type('number.integer').describe(
            'Type of the meeting or the webinar that was archived.<br>\n<br>Meeting types:<br>\n`1` - Instant meeting<br>\n`2` - Scheduled meeting<br>\n`3` - Recurring meeting with no fixed time<br>\n8 - Recurring meeting with fixed time\n \nWebinar types:<br>\n`5` - Webinar<br>\n`6` - Recurring webinar with no fixed time<br>\n`9` - Recurring webinar with a fixed time\n',
          ),
          'uuid?': type('string').describe(
            'Unique identifier of the meeting instance or the webinar instance during which the archiving took place. Each instance of the meeting will have its own UUID.\n',
          ),
        }),
      ).array(),
      'next_page_token?': type('string').describe(
        'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
      ),
      'page_size?': type('number.integer').describe(
        'The number of records returned within a single API call.',
      ),
      'to?': type('string').describe(
        "End date for the query in \"yyyy-MM-dd'T'HH:mm:ss'Z'\" format. ",
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
