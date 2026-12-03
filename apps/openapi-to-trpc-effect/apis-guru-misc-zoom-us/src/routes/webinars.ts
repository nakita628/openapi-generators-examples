import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'

const t = initTRPC.create()

export const webinarsRouter = t.router({
  getWebinarsWebinarId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webinarId: Schema.Union([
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
            ),
          occurrence_id: Schema.optionalKey(Schema.String),
          show_previous_occurrences: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            host_email: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              ).annotate({ description: 'Email address of the meeting host.' }),
            ),
            host_id: Schema.optionalKey(
              Schema.String.annotate({ description: 'ID of the user set as host of webinar.' }),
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
            uuid: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "Unique Webinar ID. Each Webinar instance will generate its own Webinar UUID (i.e., after a Webinar ends, a new UUID will be generated for the next instance of the Webinar). You can retrieve a list of UUIDs from past Webinar instances using [this API](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/pastwebinars). Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.\n\n",
              }),
            ),
          }).fields,
          ...Schema.Struct({
            agenda: Schema.optionalKey(Schema.String.annotate({ description: 'Webinar agenda.' })),
            created_at: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'Create time.' }),
            ),
            duration: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Webinar duration.' }),
            ),
            join_url: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'URL to join the Webinar. This URL should only be shared with the users who should be invited to the Webinar.',
              }),
            ),
            occurrences: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  duration: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({ description: 'Duration.' }),
                  ),
                  occurrence_id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Occurrence ID: Unique Identifier that identifies an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences.',
                    }),
                  ),
                  start_time: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ description: 'Start time.' }),
                  ),
                  status: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Occurrence status.' }),
                  ),
                }).annotate({
                  description:
                    'Occurence object. This object is only returned for Recurring Webinars.',
                }),
              ).annotate({ description: 'Array of occurrence objects.' }),
            ),
            password: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 10, {
                  expected: 'a string of at most 10 characters',
                }),
              ).annotate({
                description:
                  'Webinar passcode. \n\nIf "Require a passcode when scheduling new meetings" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the passcode field will be autogenerated for the Webinar in the response even if it is not provided in the API request. <br><br>\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. \n\n\n\n\n\n',
              }),
            ),
            recurrence: Schema.Struct({
              end_date_time: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Select a date when the webinar will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
                }),
              ),
              end_times: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(365))
                .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
                .annotate({
                  description:
                    'Select how many times the webinar will recur before it is canceled. (Cannot be used with "end_date_time".)',
                }),
              monthly_day: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    "Use this field **only if you're scheduling a recurring webinar of type** `3` to state which day in a month, the webinar should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the webinar to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the webinar to recur once every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
                }),
              ),
              monthly_week: Schema.optionalKey(
                Schema.Literals([-1, 1, 2, 3, 4]).annotate({
                  description:
                    "Use this field **only if you're scheduling a recurring webinar of type** `3` to state the week of the month when the webinar should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the webinar should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
                }),
              ),
              monthly_week_day: Schema.optionalKey(
                Schema.Literals([1, 2, 3, 4, 5, 6, 7]).annotate({
                  description:
                    "Use this field **only if you're scheduling a recurring webinar of type** `3` to state a specific day in a week when the monthly webinar should recur. To use this field, you must also use the `monthly_week` field. <br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
                }),
              ),
              repeat_interval: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Define the interval at which the webinar should recur. For instance, if you would like to schedule a Webinar that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily webinar, the maximum interval you can set is `90` days. For a weekly webinar, the maximum interval that you can set is `12` weeks. For a monthly webinar, the maximum interval that you can set is `3` months.',
                }),
              ),
              type: Schema.Literals([1, 2, 3]).annotate({
                description:
                  'Recurrence webinar types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
              }),
              weekly_days: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Use this field **only if you\'re scheduling a recurring webinar of type** `2` to state which day(s) of the week the webinar should repeat. <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the Webinar should recur on Sunday, provide `"1"` as the value of this field.  <br><br> **Note:** If you would like the webinar to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the Webinar should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n<br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.\n\n',
                }),
              ),
            }).annotate({
              description:
                'Recurrence object. Use this object only for a webinar of type `9` i.e., a recurring webinar with fixed time. ',
            }),
            settings: Schema.Struct({
              allow_multiple_devices: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Allow attendees to join from multiple devices.',
                }),
              ),
              alternative_hosts: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Alternative host emails or IDs. Multiple values separated by comma.',
                }),
              ),
              approval_type: Schema.Literals([0, 1, 2])
                .pipe(Schema.withDecodingDefault(Effect.succeed(2)))
                .annotate({
                  description:
                    '`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                }),
              attendees_and_panelists_reminder_email_notification: Schema.optionalKey(
                Schema.Struct({
                  enable: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
                    }),
                  ),
                  type: Schema.optionalKey(
                    Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7]).annotate({
                      description:
                        '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
                    }),
                  ),
                }).annotate({ description: 'Send reminder email to attendees and panelists.' }),
              ),
              audio: Schema.Literals(['both', 'telephony', 'voip'])
                .pipe(Schema.withDecodingDefault(Effect.succeed('both')))
                .annotate({
                  description:
                    'Determine how participants can join the audio portion of the webinar.',
                }),
              authentication_domains: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
                }),
              ),
              authentication_name: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
                }),
              ),
              authentication_option: Schema.optionalKey(
                Schema.String.annotate({ description: 'Webinar authentication option id.' }),
              ),
              auto_recording: Schema.Literals(['local', 'cloud', 'none'])
                .pipe(Schema.withDecodingDefault(Effect.succeed('none')))
                .annotate({
                  description:
                    'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                }),
              close_registration: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Close registration after event date.' }),
              ),
              contact_email: Schema.optionalKey(
                Schema.String.annotate({ description: 'Contact email for registration' }),
              ),
              contact_name: Schema.optionalKey(
                Schema.String.annotate({ description: 'Contact name for registration' }),
              ),
              email_language: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
                }),
              ),
              enforce_login: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
                }),
              ),
              enforce_login_domains: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
                }),
              ),
              follow_up_absentees_email_notification: Schema.optionalKey(
                Schema.Struct({
                  enable: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
                    }),
                  ),
                  type: Schema.optionalKey(
                    Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7]).annotate({
                      description:
                        '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                    }),
                  ),
                }).annotate({ description: 'Send follow-up email to absentees.' }),
              ),
              follow_up_attendees_email_notification: Schema.optionalKey(
                Schema.Struct({
                  enable: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
                    }),
                  ),
                  type: Schema.optionalKey(
                    Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7]).annotate({
                      description:
                        '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                    }),
                  ),
                }).annotate({ description: 'Send follow-up email to attendees.' }),
              ),
              global_dial_in_countries: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'List of global dial-in countries',
                }),
              ),
              hd_video: Schema.Boolean.pipe(
                Schema.withDecodingDefault(Effect.succeed(false)),
              ).annotate({ description: 'Default to HD video.' }),
              host_video: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Start video when host joins webinar.' }),
              ),
              meeting_authentication: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: '`true`- Only authenticated users can join Webinar.',
                }),
              ),
              notify_registrants: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Send notification email to registrants when the host updates a webinar.',
                }),
              ),
              on_demand: Schema.Boolean.pipe(
                Schema.withDecodingDefault(Effect.succeed(false)),
              ).annotate({ description: 'Make the webinar on-demand' }),
              panelists_invitation_email_notification: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
                }),
              ),
              panelists_video: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Start video when panelists join webinar.',
                }),
              ),
              post_webinar_survey: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    "Zoom will open a survey page in attendees' browsers after leaving the webinar",
                }),
              ),
              practice_session: Schema.Boolean.pipe(
                Schema.withDecodingDefault(Effect.succeed(false)),
              ).annotate({ description: 'Enable practice session.' }),
              question_and_answer: Schema.optionalKey(
                Schema.Struct({
                  allow_anonymous_questions: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
                    }),
                  ),
                  answer_questions: Schema.optionalKey(
                    Schema.Literals(['only', 'all']).annotate({
                      description:
                        'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
                    }),
                  ),
                  attendees_can_comment: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
                    }),
                  ),
                  attendees_can_upvote: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
                    }),
                  ),
                  enable: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
                    }),
                  ),
                }).annotate({
                  description:
                    "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
                }),
              ),
              registrants_confirmation_email: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Send confirmation email to registrants' }),
              ),
              registrants_email_notification: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                }),
              ),
              registrants_restrict_number: Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(20000),
              )
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({
                  description:
                    'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
                }),
              registration_type: Schema.Literals([1, 2, 3])
                .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
                .annotate({
                  description:
                    'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
                }),
              show_share_button: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Show social share buttons on the registration page.',
                }),
              ),
              survey_url: Schema.optionalKey(
                Schema.String.annotate({ description: 'Survey url for post webinar survey' }),
              ),
            }).annotate({ description: 'Webinar settings.' }),
            start_time: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'Webinar start time in GMT/UTC.' }),
            ),
            start_url: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  '<br><aside>The <code>start_url</code> of a Webinar is a URL using which a host or an alternative host can start the Webinar. This URL should only be used by the host of the meeting and should not be shared with anyone other than the host of the Webinar. \n\nThe expiration time for the <code>start_url</code> field listed in the response of [Create a Webinar API](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/webinarcreate) is two hours for all regular users. \n\t\nFor users created using the <code>custCreate</code> option via the [Create Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usercreate) API, the expiration time of the <code>start_url</code> field is 90 days.\n\t\nFor security reasons, to retrieve the latest value for the <code>start_url</code> field programmatically (after expiry), you must call the [Retrieve a Webinar API](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/webinar) and refer to the value of the <code>start_url</code> field in the response.</aside><br><br><br>',
              }),
            ),
            timezone: Schema.optionalKey(
              Schema.String.annotate({ description: 'Time zone to format start_time.' }),
            ),
            topic: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 200, {
                  expected: 'a string of at most 200 characters',
                }),
              ).annotate({ description: 'Webinar topic.' }),
            ),
            tracking_fields: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  field: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Tracking fields type' }),
                  ),
                  value: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Tracking fields value' }),
                  ),
                }),
              ).annotate({ description: 'Tracking fields' }),
            ),
            type: Schema.Literals([5, 6, 9])
              .pipe(Schema.withDecodingDefault(Effect.succeed(5)))
              .annotate({
                description:
                  'Webinar Types:<br>`5` - Webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
              }),
          }).annotate({ description: 'Webinar object.' }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebinarsWebinarId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webinarId: Schema.Union([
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
            ),
          occurrence_id: Schema.optionalKey(Schema.String),
          cancel_webinar_reminder: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWebinarsWebinarId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webinarId: Schema.Union([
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
            ),
          occurrence_id: Schema.optionalKey(Schema.String),
          body: Schema.Struct({
            agenda: Schema.optionalKey(
              Schema.String.annotate({ description: 'Webinar description.' }),
            ),
            duration: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Webinar duration (minutes). Used for scheduled webinar only.',
              }),
            ),
            password: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 10, {
                  expected: 'a string of at most 10 characters',
                }),
              ).annotate({
                description:
                  '[Webinar passcode](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords). By default, passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ * !] and can have a maximum of 10 characters.\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. \n\nIf "**Require a passcode when scheduling new meetings**" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the passcode field will be autogenerated for the Webinar in the response even if it is not provided in the API request. <br><br>\n\n\n\n\n\n\n\n',
              }),
            ),
            recurrence: Schema.Struct({
              end_date_time: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
                }),
              ),
              end_times: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(365))
                .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
                .annotate({
                  description:
                    'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
                }),
              monthly_day: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
                .annotate({
                  description:
                    "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
                }),
              monthly_week: Schema.optionalKey(
                Schema.Literals([-1, 1, 2, 3, 4]).annotate({
                  description:
                    "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
                }),
              ),
              monthly_week_day: Schema.optionalKey(
                Schema.Literals([1, 2, 3, 4, 5, 6, 7]).annotate({
                  description:
                    "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
                }),
              ),
              repeat_interval: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
                }),
              ),
              type: Schema.Literals([1, 2, 3]).annotate({
                description:
                  'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
              }),
              weekly_days: Schema.Literals(['1', '2', '3', '4', '5', '6', '7'])
                .pipe(Schema.withDecodingDefault(Effect.succeed('1')))
                .annotate({
                  description:
                    'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
                }),
            }).annotate({
              description:
                'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
            }),
            settings: Schema.Struct({
              ...Schema.Struct({
                allow_multiple_devices: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Allow attendees to join from multiple devices.',
                  }),
                ),
                alternative_hosts: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Alternative host emails or IDs. Multiple values separated by comma.',
                  }),
                ),
                approval_type: Schema.Literals([0, 1, 2])
                  .pipe(Schema.withDecodingDefault(Effect.succeed(2)))
                  .annotate({
                    description:
                      '`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                  }),
                attendees_and_panelists_reminder_email_notification: Schema.optionalKey(
                  Schema.Struct({
                    enable: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
                      }),
                    ),
                    type: Schema.optionalKey(
                      Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7]).annotate({
                        description:
                          '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
                      }),
                    ),
                  }).annotate({ description: 'Send reminder email to attendees and panelists.' }),
                ),
                audio: Schema.Literals(['both', 'telephony', 'voip'])
                  .pipe(Schema.withDecodingDefault(Effect.succeed('both')))
                  .annotate({
                    description:
                      'Determine how participants can join the audio portion of the webinar.',
                  }),
                authentication_domains: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
                  }),
                ),
                authentication_name: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
                  }),
                ),
                authentication_option: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Webinar authentication option id.' }),
                ),
                auto_recording: Schema.Literals(['local', 'cloud', 'none'])
                  .pipe(Schema.withDecodingDefault(Effect.succeed('none')))
                  .annotate({
                    description:
                      'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                  }),
                close_registration: Schema.optionalKey(
                  Schema.Boolean.annotate({ description: 'Close registration after event date.' }),
                ),
                contact_email: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Contact email for registration' }),
                ),
                contact_name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Contact name for registration' }),
                ),
                email_language: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
                  }),
                ),
                enforce_login: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
                  }),
                ),
                enforce_login_domains: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
                  }),
                ),
                follow_up_absentees_email_notification: Schema.optionalKey(
                  Schema.Struct({
                    enable: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
                      }),
                    ),
                    type: Schema.optionalKey(
                      Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7]).annotate({
                        description:
                          '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                      }),
                    ),
                  }).annotate({ description: 'Send follow-up email to absentees.' }),
                ),
                follow_up_attendees_email_notification: Schema.optionalKey(
                  Schema.Struct({
                    enable: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
                      }),
                    ),
                    type: Schema.optionalKey(
                      Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7]).annotate({
                        description:
                          '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                      }),
                    ),
                  }).annotate({ description: 'Send follow-up email to attendees.' }),
                ),
                global_dial_in_countries: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description: 'List of global dial-in countries',
                  }),
                ),
                hd_video: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(false)),
                ).annotate({ description: 'Default to HD video.' }),
                host_video: Schema.optionalKey(
                  Schema.Boolean.annotate({ description: 'Start video when host joins webinar.' }),
                ),
                meeting_authentication: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: '`true`- Only authenticated users can join Webinar.',
                  }),
                ),
                notify_registrants: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Send notification email to registrants when the host updates a webinar.',
                  }),
                ),
                on_demand: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(false)),
                ).annotate({ description: 'Make the webinar on-demand' }),
                panelists_invitation_email_notification: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
                  }),
                ),
                panelists_video: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Start video when panelists join webinar.',
                  }),
                ),
                post_webinar_survey: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      "Zoom will open a survey page in attendees' browsers after leaving the webinar",
                  }),
                ),
                practice_session: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(false)),
                ).annotate({ description: 'Enable practice session.' }),
                question_and_answer: Schema.optionalKey(
                  Schema.Struct({
                    allow_anonymous_questions: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
                      }),
                    ),
                    answer_questions: Schema.optionalKey(
                      Schema.Literals(['only', 'all']).annotate({
                        description:
                          'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
                      }),
                    ),
                    attendees_can_comment: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
                      }),
                    ),
                    attendees_can_upvote: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
                      }),
                    ),
                    enable: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
                      }),
                    ),
                  }).annotate({
                    description:
                      "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
                  }),
                ),
                registrants_confirmation_email: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Send confirmation email to registrants',
                  }),
                ),
                registrants_email_notification: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                  }),
                ),
                registrants_restrict_number: Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(20000),
                )
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({
                    description:
                      'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
                  }),
                registration_type: Schema.Literals([1, 2, 3])
                  .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
                  .annotate({
                    description:
                      'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
                  }),
                show_share_button: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Show social share buttons on the registration page.',
                  }),
                ),
                survey_url: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Survey url for post webinar survey' }),
                ),
              }).annotate({ description: 'Webinar settings.' }).fields,
              ...Schema.Struct({
                registrants_confirmation_email: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Send confirmation email to registrants.',
                  }),
                ),
              }).fields,
            }),
            start_time: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  "Webinar start time, in the format \"yyyy-MM-dd'T'HH:mm:ss'Z'.\" Should be in GMT time. In the format \"yyyy-MM-dd'T'HH:mm:ss.\" This should be in local time and the timezone should be specified. Only used for scheduled webinars and recurring webinars with a fixed time.",
              }),
            ),
            timezone: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](#timezones) list for supported time zones and their formats.',
              }),
            ),
            topic: Schema.optionalKey(Schema.String.annotate({ description: 'Webinar topic.' })),
            tracking_fields: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  field: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Tracking fields type' }),
                  ),
                  value: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Tracking fields value' }),
                  ),
                }),
              ).annotate({ description: 'Tracking fields' }),
            ),
            type: Schema.Literals([5, 6, 9])
              .pipe(Schema.withDecodingDefault(Effect.succeed(5)))
              .annotate({
                description:
                  'Webinar Types:<br>`5` - webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
              }),
          })
            .annotate({ description: 'Base webinar object for sessions.' })
            .annotate({ description: 'Webinar object' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebinarsWebinarIdBatchRegistrants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webinarId: Schema.String,
          auto_approve: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If a meeting was scheduled with approval_type `1` (manual approval), but you would like to automatically approve the registrants that are added via this API, you can set the value of this field to `true`. \n\nYou **cannot** use this field to change approval setting for a meeting  that was originally scheduled with approval_type `0` (automatic approval).',
            }),
          ),
          registrants: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                email: Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                ).annotate({ description: 'Email address of the registrant.' }),
                first_name: Schema.String.annotate({
                  description: 'First name of the registrant.',
                }),
                last_name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Last name of the registrant.' }),
                ),
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          registrants: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                email: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Email address of the registrant.' }),
                ),
                join_url: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Unique URL using which registrant can join the webinar.',
                  }),
                ),
                registrant_id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Unique identifier of the registrant.' }),
                ),
              }),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebinarsWebinarIdPanelists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webinarId: Schema.Union([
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
            ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          panelists: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ...Schema.Struct({
                  id: Schema.optionalKey(Schema.String.annotate({ description: "Panelist's ID." })),
                }).fields,
                ...Schema.Struct({
                  email: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                    ).annotate({ description: "Panelist's email." }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({ description: "Panelist's full name." }),
                  ),
                }).annotate({ description: 'Panelist base object.' }).fields,
                ...Schema.Struct({
                  join_url: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Join URL.' }),
                  ),
                }).fields,
              }),
            ).annotate({ description: 'List of panelist objects.' }),
          ),
          total_records: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Total records.' }),
          ),
        })
          .annotate({ description: 'List of panelists.' })
          .annotate({ description: 'Webinar panelist.' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebinarsWebinarIdPanelists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webinarId: Schema.Union([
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
            ),
          panelists: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                email: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                  ).annotate({ description: "Panelist's email." }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: "Panelist's full name." }),
                ),
              }).annotate({ description: 'Panelist base object.' }),
            ).annotate({ description: 'List of panelist objects.' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String.annotate({ description: 'Webinar Id.' })),
          updated_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'The time at which the panelist was added.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebinarsWebinarIdPanelists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webinarId: Schema.Union([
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
            ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebinarsWebinarIdPanelistsPanelistId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webinarId: Schema.Union([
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
            ),
          panelistId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebinarsWebinarIdPolls: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webinarId: Schema.Union([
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
            ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          polls: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ...Schema.Struct({
                  id: Schema.optionalKey(Schema.String.annotate({ description: 'ID of Poll' })),
                  status: Schema.optionalKey(
                    Schema.Literals(['notstart', 'started', 'ended', 'sharing']).annotate({
                      description:
                        'Status of Poll:<br>`notstart` - Poll not started<br>`started` - Poll started<br>`ended` - Poll ended<br>`sharing` - Sharing poll results',
                    }),
                  ),
                }).fields,
                ...Schema.Struct({
                  questions: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        answers: Schema.optionalKey(
                          Schema.Array(Schema.String).annotate({
                            description: 'Answers to the questions',
                          }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Question to be asked to the attendees.',
                          }),
                        ),
                        type: Schema.optionalKey(
                          Schema.Literals(['single', 'multiple']).annotate({
                            description:
                              'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                          }),
                        ),
                      }),
                    ).annotate({ description: 'Array of Polls' }),
                  ),
                  title: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Title for the poll.' }),
                  ),
                }).annotate({ description: 'Poll' }).fields,
              }),
            ).annotate({ description: 'Array of Polls' }),
          ),
          total_records: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of all records available across pages',
            }),
          ),
        }).annotate({ description: 'Poll List' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebinarsWebinarIdPolls: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webinarId: Schema.Union([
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
            ),
          body: Schema.Struct({
            questions: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  answers: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description: 'Answers to the questions',
                    }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Question to be asked to the attendees.',
                    }),
                  ),
                  type: Schema.optionalKey(
                    Schema.Literals(['single', 'multiple']).annotate({
                      description:
                        'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                    }),
                  ),
                }),
              ).annotate({ description: 'Array of Polls' }),
            ),
            title: Schema.optionalKey(
              Schema.String.annotate({ description: 'Title for the poll.' }),
            ),
          }).annotate({ description: 'Poll' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            id: Schema.optionalKey(Schema.String.annotate({ description: 'Webinar Poll ID' })),
            status: Schema.optionalKey(
              Schema.Literals(['notstart', 'started', 'ended', 'sharing']).annotate({
                description:
                  'Status of the Webinar Poll:<br>`notstart` - Poll not started<br>`started` - Poll started<br>`ended` - Poll ended<br>`sharing` - Sharing poll results',
              }),
            ),
          }).fields,
          ...Schema.Struct({
            questions: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  answers: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description: 'Answers to the questions',
                    }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Question to be asked to the attendees.',
                    }),
                  ),
                  type: Schema.optionalKey(
                    Schema.Literals(['single', 'multiple']).annotate({
                      description:
                        'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                    }),
                  ),
                }),
              ).annotate({ description: 'Array of Polls' }),
            ),
            title: Schema.optionalKey(
              Schema.String.annotate({ description: 'Title for the poll.' }),
            ),
          }).annotate({ description: 'Poll' }).fields,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebinarsWebinarIdPollsPollId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webinarId: Schema.Union([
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
            ),
          pollId: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            id: Schema.optionalKey(Schema.String.annotate({ description: 'Webinar Poll ID' })),
            status: Schema.optionalKey(
              Schema.Literals(['notstart', 'started', 'ended', 'sharing']).annotate({
                description:
                  'Status of the Webinar Poll:<br>`notstart` - Poll not started<br>`started` - Poll started<br>`ended` - Poll ended<br>`sharing` - Sharing poll results',
              }),
            ),
          }).fields,
          ...Schema.Struct({
            questions: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  answers: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description: 'Answers to the questions',
                    }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Question to be asked to the attendees.',
                    }),
                  ),
                  type: Schema.optionalKey(
                    Schema.Literals(['single', 'multiple']).annotate({
                      description:
                        'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                    }),
                  ),
                }),
              ).annotate({ description: 'Array of Polls' }),
            ),
            title: Schema.optionalKey(
              Schema.String.annotate({ description: 'Title for the poll.' }),
            ),
          }).annotate({ description: 'Poll' }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebinarsWebinarIdPollsPollId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webinarId: Schema.Union([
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
            ),
          pollId: Schema.String,
          body: Schema.Struct({
            questions: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  answers: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description: 'Answers to the questions',
                    }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Question to be asked to the attendees.',
                    }),
                  ),
                  type: Schema.optionalKey(
                    Schema.Literals(['single', 'multiple']).annotate({
                      description:
                        'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                    }),
                  ),
                }),
              ).annotate({ description: 'Array of Polls' }),
            ),
            title: Schema.optionalKey(
              Schema.String.annotate({ description: 'Title for the poll.' }),
            ),
          }).annotate({ description: 'Poll' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebinarsWebinarIdPollsPollId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webinarId: Schema.Union([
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
            ),
          pollId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebinarsWebinarIdRegistrants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webinarId: Schema.Union([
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
            ),
          occurrence_id: Schema.optionalKey(Schema.String),
          status: Schema.Literals(['pending', 'approved', 'denied']).pipe(
            Schema.withDecodingDefault(Effect.succeed('approved')),
          ),
          tracking_source_id: Schema.optionalKey(Schema.String),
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
            page_number: Schema.Number.check(Schema.isInt())
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
              }),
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
            registrants: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  ...Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Registrant ID.' }),
                    ),
                  }).fields,
                  ...Schema.Struct({
                    address: Schema.optionalKey(
                      Schema.String.annotate({ description: "Registrant's address." }),
                    ),
                    city: Schema.optionalKey(
                      Schema.String.annotate({ description: "Registrant's city." }),
                    ),
                    comments: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'A field that allows registrants to provide any questions or comments that they might have.',
                      }),
                    ),
                    country: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
                      }),
                    ),
                    custom_questions: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          title: Schema.optionalKey(Schema.String),
                          value: Schema.optionalKey(Schema.String),
                        }).annotate({ description: 'Custom Question.' }),
                      ).annotate({ description: 'Custom questions.' }),
                    ),
                    email: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 128, {
                        expected: 'a string of at most 128 characters',
                      }),
                    ).annotate({ description: 'A valid email address of the registrant.' }),
                    first_name: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 64, {
                        expected: 'a string of at most 64 characters',
                      }),
                    ).annotate({ description: "Registrant's first name." }),
                    industry: Schema.optionalKey(
                      Schema.String.annotate({ description: "Registrant's Industry." }),
                    ),
                    job_title: Schema.optionalKey(
                      Schema.String.annotate({ description: "Registrant's job title." }),
                    ),
                    last_name: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 64, {
                          expected: 'a string of at most 64 characters',
                        }),
                      ).annotate({ description: "Registrant's last name." }),
                    ),
                    no_of_employees: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
                      }),
                    ),
                    org: Schema.optionalKey(
                      Schema.String.annotate({ description: "Registrant's Organization." }),
                    ),
                    phone: Schema.optionalKey(
                      Schema.String.annotate({ description: "Registrant's Phone number." }),
                    ),
                    purchasing_time_frame: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
                      }),
                    ),
                    role_in_purchase_process: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
                      }),
                    ),
                    state: Schema.optionalKey(
                      Schema.String.annotate({ description: "Registrant's State/Province." }),
                    ),
                    zip: Schema.optionalKey(
                      Schema.String.annotate({ description: "Registrant's Zip/Postal Code." }),
                    ),
                  })
                    .annotate({ description: 'Registrant base object.' })
                    .annotate({ description: ' Registrant.' }).fields,
                  ...Schema.Struct({
                    create_time: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'The time at which the registrant registered.' }),
                    ),
                    join_url: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The URL using which an approved registrant can join the webinar.',
                      }),
                    ),
                    status: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          "The status of the registrant's registration. <br> `approved`: User has been successfully approved for the webinar.<br> `pending`:  The registration is still pending.<br> `denied`: User has been denied from joining the webinar.",
                      }),
                    ),
                  }).fields,
                }),
              ).annotate({ description: 'List of registrant objects.' }),
            ),
          }).fields,
        })
          .annotate({ description: 'List of users.' })
          .annotate({ description: 'List of users.' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebinarsWebinarIdRegistrants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webinarId: Schema.Union([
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
            ),
          occurrence_ids: Schema.optionalKey(Schema.String),
          body: Schema.Struct({
            address: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's address." }),
            ),
            city: Schema.optionalKey(Schema.String.annotate({ description: "Registrant's city." })),
            comments: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A field that allows registrants to provide any questions or comments that they might have.',
              }),
            ),
            country: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
              }),
            ),
            custom_questions: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  title: Schema.optionalKey(Schema.String),
                  value: Schema.optionalKey(Schema.String),
                }).annotate({ description: 'Custom Question.' }),
              ).annotate({ description: 'Custom questions.' }),
            ),
            email: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'A valid email address of the registrant.' }),
            first_name: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: "Registrant's first name." }),
            industry: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's Industry." }),
            ),
            job_title: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's job title." }),
            ),
            last_name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 64, {
                  expected: 'a string of at most 64 characters',
                }),
              ).annotate({ description: "Registrant's last name." }),
            ),
            no_of_employees: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
              }),
            ),
            org: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's Organization." }),
            ),
            phone: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's Phone number." }),
            ),
            purchasing_time_frame: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
              }),
            ),
            role_in_purchase_process: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
              }),
            ),
            state: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's State/Province." }),
            ),
            zip: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's Zip/Postal Code." }),
            ),
          })
            .annotate({ description: 'Registrant base object.' })
            .annotate({ description: 'Webinar registrant.' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String.annotate({ description: 'Webinar ID' })),
          join_url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique URL for this registrant to join the Webinar. This URL should only be shared with the registrant for whom the API request was made.',
            }),
          ),
          registrant_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Registrant ID' }),
          ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Start time' }),
          ),
          topic: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({ description: 'Topic' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebinarsWebinarIdRegistrantsQuestions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webinarId: Schema.Union([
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
            ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_questions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                answers: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description: "An array of answer choices. Can't be used for short answer type.",
                  }),
                ),
                required: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'State whether or not the custom question is required to be answered by a registrant.',
                  }),
                ),
                title: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Custom question.' }),
                ),
                type: Schema.optionalKey(
                  Schema.Literals([
                    'short',
                    'single_radio',
                    'single_dropdown',
                    'multiple',
                  ]).annotate({ description: 'The question-answer type.' }),
                ),
              }),
            ).annotate({ description: 'Array of Registrant Custom Questions.' }),
          ),
          questions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                field_name: Schema.optionalKey(
                  Schema.Literals([
                    'last_name',
                    'address',
                    'city',
                    'country',
                    'zip',
                    'state',
                    'phone',
                    'industry',
                    'org',
                    'job_title',
                    'purchasing_time_frame',
                    'role_in_purchase_process',
                    'no_of_employees',
                    'comments',
                  ]).annotate({ description: 'Field name' }),
                ),
                required: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'State whether the selected fields are required or optional.',
                  }),
                ),
              }),
            ).annotate({
              description:
                'Array of registration fields whose values should be provided by registrants during registration.',
            }),
          ),
        }).annotate({ description: 'Webinar Registrant Questions' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWebinarsWebinarIdRegistrantsQuestions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webinarId: Schema.Union([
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
            ),
          body: Schema.Struct({
            custom_questions: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  answers: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description:
                        "An array of answer choices. Can't be used for short answer type.",
                    }),
                  ),
                  required: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'State whether or not the custom question is required to be answered by a registrant.',
                    }),
                  ),
                  title: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Custom question.' }),
                  ),
                  type: Schema.optionalKey(
                    Schema.Literals([
                      'short',
                      'single_radio',
                      'single_dropdown',
                      'multiple',
                    ]).annotate({ description: 'The question-answer type.' }),
                  ),
                }),
              ).annotate({ description: 'Array of Registrant Custom Questions.' }),
            ),
            questions: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  field_name: Schema.optionalKey(
                    Schema.Literals([
                      'last_name',
                      'address',
                      'city',
                      'country',
                      'zip',
                      'state',
                      'phone',
                      'industry',
                      'org',
                      'job_title',
                      'purchasing_time_frame',
                      'role_in_purchase_process',
                      'no_of_employees',
                      'comments',
                    ]).annotate({ description: 'Field name' }),
                  ),
                  required: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'State whether the selected fields are required or optional.',
                    }),
                  ),
                }),
              ).annotate({
                description:
                  'Array of registration fields whose values should be provided by registrants during registration.',
              }),
            ),
          }).annotate({ description: 'Webinar Registrant Questions' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebinarsWebinarIdRegistrantsStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webinarId: Schema.Union([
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
            ),
          occurrence_id: Schema.optionalKey(Schema.String),
          action: Schema.Literals(['approve', 'cancel', 'deny']).annotate({
            description:
              'Used to approve a registrant, deny a registrant, or cancel a previously approved registrant. ',
          }),
          registrants: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                email: Schema.optionalKey(
                  Schema.String.annotate({ description: "Registrant's email address." }),
                ),
                id: Schema.optionalKey(Schema.String.annotate({ description: 'Registrant ID' })),
              }),
            ).annotate({ description: 'List of registrants.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebinarsWebinarIdRegistrantsRegistrantId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webinarId: Schema.Union([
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
            ),
          registrantId: Schema.String,
          occurrence_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({ id: Schema.optionalKey(Schema.String) }).fields,
          ...Schema.Struct({
            address: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's address." }),
            ),
            city: Schema.optionalKey(Schema.String.annotate({ description: "Registrant's city." })),
            comments: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A field that allows registrants to provide any questions or comments that they might have.',
              }),
            ),
            country: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
              }),
            ),
            custom_questions: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  title: Schema.optionalKey(Schema.String),
                  value: Schema.optionalKey(Schema.String),
                }).annotate({ description: 'Custom Question.' }),
              ).annotate({ description: 'Custom questions.' }),
            ),
            email: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'A valid email address of the registrant.' }),
            first_name: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: "Registrant's first name." }),
            industry: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's Industry." }),
            ),
            job_title: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's job title." }),
            ),
            last_name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 64, {
                  expected: 'a string of at most 64 characters',
                }),
              ).annotate({ description: "Registrant's last name." }),
            ),
            no_of_employees: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
              }),
            ),
            org: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's Organization." }),
            ),
            phone: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's Phone number." }),
            ),
            purchasing_time_frame: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
              }),
            ),
            role_in_purchase_process: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
              }),
            ),
            state: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's State/Province." }),
            ),
            zip: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's Zip/Postal Code." }),
            ),
          })
            .annotate({ description: 'Registrant base object.' })
            .annotate({ description: 'Webinar registrant.' }).fields,
          ...Schema.Struct({
            create_time: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            join_url: Schema.optionalKey(Schema.String),
            status: Schema.optionalKey(Schema.String),
          }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebinarsWebinarIdRegistrantsRegistrantId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webinarId: Schema.Number.check(Schema.isInt()),
          registrantId: Schema.String,
          occurrence_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebinarsWebinarIdStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webinarId: Schema.Union([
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
            ),
          action: Schema.optionalKey(Schema.Literal('end')),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebinarsWebinarIdTrackingSources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webinarId: Schema.Union([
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
            ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total_records: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The total number of registration records for this Webinar.',
            }),
          ),
          tracking_sources: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Unique Identifier of the tracking source.',
                  }),
                ),
                registration_count: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of registrations made from this source.',
                  }),
                ),
                source_name: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Name of the source (platform) where the registration URL was shared.',
                  }),
                ),
                tracking_url: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Tracking URL. The URL that was shared for the registration.',
                  }),
                ),
                visitor_count: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'Number of visitors who visited the registration page from this source.',
                  }),
                ),
              }),
            ).annotate({ description: 'Tracking Sources object.' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
