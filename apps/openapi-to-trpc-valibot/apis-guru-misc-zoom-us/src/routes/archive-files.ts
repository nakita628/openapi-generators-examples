import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const archiveFilesRouter = t.router({
  getArchiveFiles: t.procedure
    .input(
      v.object({
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
        next_page_token: v.optional(v.string()),
        from: v.optional(v.string()),
        to: v.optional(v.string()),
        query_data_type: v.optional(
          v.picklist(['meeting_start_time', 'archive_complete_time']),
          'meeting_start_time',
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          from: v.pipe(
            v.string(),
            v.description(
              'Start date for the query in "yyyy-MM-dd\'T\'HH:mm:ss\'Z\'" format. The duration for the query defined using the "from" and "to" parameters should not exceed 7 days as this API only provides a week\'s data at once.',
            ),
          ),
          meetings: v.array(
            v.partial(
              v.object({
                archive_files: v.array(
                  v.partial(
                    v.object({
                      download_url: v.pipe(
                        v.string(),
                        v.description(
                          'The URL using which the archived file can be downloaded. To download the archived file of a meeting or a webinar hosted in your account, create a [Zoom JWT App Type](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app). Use the generated JWT token as the value of the access_token query parameter and include this query parameter at the end of the URL as shown in the example.\n \nExample: `https://{{base-domain}}/rec/archive/download/xxx?access_token={{Your-JWT}}`\n\nIf a user has authorized and installed your OAuth app that supports archiving, use the user’s [OAuth access token](https://marketplace.zoom.us/docs/guides/auth/oauth) to download the file.\n\nExample: `https://{{base-domain}}/rec/archive/download/xxx?access_token={{ OAuth Access Token }}`',
                        ),
                      ),
                      file_extension: v.pipe(
                        v.string(),
                        v.description('Extension of the recording file.\n'),
                      ),
                      file_size: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('The recording file size.\n'),
                      ),
                      file_type: v.pipe(
                        v.string(),
                        v.description(
                          'Recorded file type. The value of this field could be one of the following:\n\n`MP4`: Video file of the recording.<br>\n`M4A`: Audio-only file of the recording.<br>\n`TRANSCRIPT`: Transcription file of the recording in VTT format.\nCHAT: A TXT file containing in-meeting chat messages that were sent during the meeting.<br>\n`CC`: File containing closed captions of the recording in VTT file format.<br>\n`CSV`: File containing polling data in csv format.',
                        ),
                      ),
                      id: v.pipe(
                        v.string(),
                        v.description('Unique identifier of the archived file.\n'),
                      ),
                      recording_type: v.pipe(
                        v.string(),
                        v.description(
                          'The recording type. The value of this field can be one of the following:\n* `shared_screen_with_speaker_view(CC)`\n* `shared_screen_with_speaker_view`\n* `shared_screen_with_gallery_view`\n* `speaker_view`\n* `gallery_view`\n* `shared_screen`\n* `audio_only`\n* `audio_transcript`\n* `chat_file`,\n* `active_speaker`\n* `host_video`\n',
                        ),
                      ),
                      status: v.pipe(v.string(), v.description('Status of the archived file.\n')),
                    }),
                  ),
                ),
                duration: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Scheduled duration of the meeting or the webinar.'),
                ),
                host_id: v.pipe(
                  v.string(),
                  v.description(
                    'ID of the user set as the host of meeting or the webinar that was archived.\n',
                  ),
                ),
                id: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'Unique identifier of the meeting(meetingId) or the webinar(webinarId).\n',
                  ),
                ),
                recording_count: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'Number of recording files returned in the response of this API call.\n',
                  ),
                ),
                start_time: v.pipe(
                  v.string(),
                  v.description('The time at which the meeting or the webinar started.\n'),
                ),
                timezone: v.pipe(v.string(), v.description('Timezone of the host.')),
                topic: v.pipe(v.string(), v.description('Meeting or webinar topic.')),
                total_size: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Total size of the archive.\n'),
                ),
                type: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'Type of the meeting or the webinar that was archived.<br>\n<br>Meeting types:<br>\n`1` - Instant meeting<br>\n`2` - Scheduled meeting<br>\n`3` - Recurring meeting with no fixed time<br>\n8 - Recurring meeting with fixed time\n \nWebinar types:<br>\n`5` - Webinar<br>\n`6` - Recurring webinar with no fixed time<br>\n`9` - Recurring webinar with a fixed time\n',
                  ),
                ),
                uuid: v.pipe(
                  v.string(),
                  v.description(
                    'Unique identifier of the meeting instance or the webinar instance during which the archiving took place. Each instance of the meeting will have its own UUID.\n',
                  ),
                ),
              }),
            ),
          ),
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
          to: v.pipe(
            v.string(),
            v.description("End date for the query in \"yyyy-MM-dd'T'HH:mm:ss'Z'\" format. "),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
