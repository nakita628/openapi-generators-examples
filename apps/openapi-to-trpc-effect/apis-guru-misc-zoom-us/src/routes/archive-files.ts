import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const archiveFilesRouter = t.router({
  getArchiveFiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300)).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
          next_page_token: Schema.optionalKey(Schema.String),
          from: Schema.optionalKey(Schema.String),
          to: Schema.optionalKey(Schema.String),
          query_data_type: Schema.Literals(['meeting_start_time', 'archive_complete_time']).pipe(
            Schema.withDecodingDefault(Effect.succeed('meeting_start_time')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Start date for the query in "yyyy-MM-dd\'T\'HH:mm:ss\'Z\'" format. The duration for the query defined using the "from" and "to" parameters should not exceed 7 days as this API only provides a week\'s data at once.',
            }),
          ),
          meetings: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                archive_files: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      download_url: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The URL using which the archived file can be downloaded. To download the archived file of a meeting or a webinar hosted in your account, create a [Zoom JWT App Type](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app). Use the generated JWT token as the value of the access_token query parameter and include this query parameter at the end of the URL as shown in the example.\n \nExample: `https://{{base-domain}}/rec/archive/download/xxx?access_token={{Your-JWT}}`\n\nIf a user has authorized and installed your OAuth app that supports archiving, use the user’s [OAuth access token](https://marketplace.zoom.us/docs/guides/auth/oauth) to download the file.\n\nExample: `https://{{base-domain}}/rec/archive/download/xxx?access_token={{ OAuth Access Token }}`',
                        }),
                      ),
                      file_extension: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Extension of the recording file.\n',
                        }),
                      ),
                      file_size: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'The recording file size.\n',
                        }),
                      ),
                      file_type: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Recorded file type. The value of this field could be one of the following:\n\n`MP4`: Video file of the recording.<br>\n`M4A`: Audio-only file of the recording.<br>\n`TRANSCRIPT`: Transcription file of the recording in VTT format.\nCHAT: A TXT file containing in-meeting chat messages that were sent during the meeting.<br>\n`CC`: File containing closed captions of the recording in VTT file format.<br>\n`CSV`: File containing polling data in csv format.',
                        }),
                      ),
                      id: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Unique identifier of the archived file.\n',
                        }),
                      ),
                      recording_type: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The recording type. The value of this field can be one of the following:\n* `shared_screen_with_speaker_view(CC)`\n* `shared_screen_with_speaker_view`\n* `shared_screen_with_gallery_view`\n* `speaker_view`\n* `gallery_view`\n* `shared_screen`\n* `audio_only`\n* `audio_transcript`\n* `chat_file`,\n* `active_speaker`\n* `host_video`\n',
                        }),
                      ),
                      status: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Status of the archived file.\n' }),
                      ),
                    }),
                  ),
                ),
                duration: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Scheduled duration of the meeting or the webinar.',
                  }),
                ),
                host_id: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'ID of the user set as the host of meeting or the webinar that was archived.\n',
                  }),
                ),
                id: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'Unique identifier of the meeting(meetingId) or the webinar(webinarId).\n',
                  }),
                ),
                recording_count: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'Number of recording files returned in the response of this API call.\n',
                  }),
                ),
                start_time: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The time at which the meeting or the webinar started.\n',
                  }),
                ),
                timezone: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Timezone of the host.' }),
                ),
                topic: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Meeting or webinar topic.' }),
                ),
                total_size: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Total size of the archive.\n',
                  }),
                ),
                type: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'Type of the meeting or the webinar that was archived.<br>\n<br>Meeting types:<br>\n`1` - Instant meeting<br>\n`2` - Scheduled meeting<br>\n`3` - Recurring meeting with no fixed time<br>\n8 - Recurring meeting with fixed time\n \nWebinar types:<br>\n`5` - Webinar<br>\n`6` - Recurring webinar with no fixed time<br>\n`9` - Recurring webinar with a fixed time\n',
                  }),
                ),
                uuid: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Unique identifier of the meeting instance or the webinar instance during which the archiving took place. Each instance of the meeting will have its own UUID.\n',
                  }),
                ),
              }),
            ),
          ),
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
          to: Schema.optionalKey(
            Schema.String.annotate({
              description: "End date for the query in \"yyyy-MM-dd'T'HH:mm:ss'Z'\" format. ",
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
