import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const webinarsRouter = t.router({
  getWebinarsWebinarId: t.procedure
    .input(
      v.object({
        webinarId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        occurrence_id: v.optional(v.string()),
        show_previous_occurrences: v.optional(v.boolean()),
      }),
    )
    .output(
      v.intersect([
        v.partial(
          v.object({
            host_email: v.pipe(
              v.pipe(v.string(), v.email()),
              v.description('Email address of the meeting host.'),
            ),
            host_id: v.pipe(v.string(), v.description('ID of the user set as host of webinar.')),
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
            uuid: v.pipe(
              v.string(),
              v.description(
                "Unique Webinar ID. Each Webinar instance will generate its own Webinar UUID (i.e., after a Webinar ends, a new UUID will be generated for the next instance of the Webinar). You can retrieve a list of UUIDs from past Webinar instances using [this API](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/pastwebinars). Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.\n\n",
              ),
            ),
          }),
        ),
        v.pipe(
          v.object({
            agenda: v.optional(v.pipe(v.string(), v.description('Webinar agenda.'))),
            created_at: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('Create time.'),
              ),
            ),
            duration: v.optional(
              v.pipe(v.pipe(v.number(), v.integer()), v.description('Webinar duration.')),
            ),
            join_url: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'URL to join the Webinar. This URL should only be shared with the users who should be invited to the Webinar.',
                ),
              ),
            ),
            occurrences: v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.partial(
                      v.object({
                        duration: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Duration.'),
                        ),
                        occurrence_id: v.pipe(
                          v.string(),
                          v.description(
                            'Occurrence ID: Unique Identifier that identifies an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences.',
                          ),
                        ),
                        start_time: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description('Start time.'),
                        ),
                        status: v.pipe(v.string(), v.description('Occurrence status.')),
                      }),
                    ),
                    v.description(
                      'Occurence object. This object is only returned for Recurring Webinars.',
                    ),
                  ),
                ),
                v.description('Array of occurrence objects.'),
              ),
            ),
            password: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(10)),
                v.description(
                  'Webinar passcode. \n\nIf "Require a passcode when scheduling new meetings" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the passcode field will be autogenerated for the Webinar in the response even if it is not provided in the API request. <br><br>\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. \n\n\n\n\n\n',
                ),
              ),
            ),
            recurrence: v.optional(
              v.pipe(
                v.object({
                  end_date_time: v.optional(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'Select a date when the webinar will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
                      ),
                    ),
                  ),
                  end_times: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer(), v.maxValue(365)), 1),
                    v.description(
                      'Select how many times the webinar will recur before it is canceled. (Cannot be used with "end_date_time".)',
                    ),
                  ),
                  monthly_day: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        "Use this field **only if you're scheduling a recurring webinar of type** `3` to state which day in a month, the webinar should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the webinar to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the webinar to recur once every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
                      ),
                    ),
                  ),
                  monthly_week: v.optional(
                    v.pipe(
                      v.union([
                        v.literal(-1),
                        v.literal(1),
                        v.literal(2),
                        v.literal(3),
                        v.literal(4),
                      ]),
                      v.description(
                        "Use this field **only if you're scheduling a recurring webinar of type** `3` to state the week of the month when the webinar should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the webinar should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
                      ),
                    ),
                  ),
                  monthly_week_day: v.optional(
                    v.pipe(
                      v.union([
                        v.literal(1),
                        v.literal(2),
                        v.literal(3),
                        v.literal(4),
                        v.literal(5),
                        v.literal(6),
                        v.literal(7),
                      ]),
                      v.description(
                        "Use this field **only if you're scheduling a recurring webinar of type** `3` to state a specific day in a week when the monthly webinar should recur. To use this field, you must also use the `monthly_week` field. <br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
                      ),
                    ),
                  ),
                  repeat_interval: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'Define the interval at which the webinar should recur. For instance, if you would like to schedule a Webinar that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily webinar, the maximum interval you can set is `90` days. For a weekly webinar, the maximum interval that you can set is `12` weeks. For a monthly webinar, the maximum interval that you can set is `3` months.',
                      ),
                    ),
                  ),
                  type: v.pipe(
                    v.union([v.literal(1), v.literal(2), v.literal(3)]),
                    v.description(
                      'Recurrence webinar types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
                    ),
                  ),
                  weekly_days: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Use this field **only if you\'re scheduling a recurring webinar of type** `2` to state which day(s) of the week the webinar should repeat. <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the Webinar should recur on Sunday, provide `"1"` as the value of this field.  <br><br> **Note:** If you would like the webinar to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the Webinar should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n<br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.\n\n',
                      ),
                    ),
                  ),
                }),
                v.description(
                  'Recurrence object. Use this object only for a webinar of type `9` i.e., a recurring webinar with fixed time. ',
                ),
              ),
            ),
            settings: v.optional(
              v.pipe(
                v.object({
                  allow_multiple_devices: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description('Allow attendees to join from multiple devices.'),
                    ),
                  ),
                  alternative_hosts: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Alternative host emails or IDs. Multiple values separated by comma.',
                      ),
                    ),
                  ),
                  approval_type: v.pipe(
                    v.optional(v.union([v.literal(0), v.literal(1), v.literal(2)]), 2),
                    v.description(
                      '`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                    ),
                  ),
                  attendees_and_panelists_reminder_email_notification: v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          enable: v.pipe(
                            v.boolean(),
                            v.description(
                              '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
                            ),
                          ),
                          type: v.pipe(
                            v.union([
                              v.literal(0),
                              v.literal(1),
                              v.literal(2),
                              v.literal(3),
                              v.literal(4),
                              v.literal(5),
                              v.literal(6),
                              v.literal(7),
                            ]),
                            v.description(
                              '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
                            ),
                          ),
                        }),
                      ),
                      v.description('Send reminder email to attendees and panelists.'),
                    ),
                  ),
                  audio: v.pipe(
                    v.optional(v.picklist(['both', 'telephony', 'voip']), 'both'),
                    v.description(
                      'Determine how participants can join the audio portion of the webinar.',
                    ),
                  ),
                  authentication_domains: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
                      ),
                    ),
                  ),
                  authentication_name: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
                      ),
                    ),
                  ),
                  authentication_option: v.optional(
                    v.pipe(v.string(), v.description('Webinar authentication option id.')),
                  ),
                  auto_recording: v.pipe(
                    v.optional(v.picklist(['local', 'cloud', 'none']), 'none'),
                    v.description(
                      'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                    ),
                  ),
                  close_registration: v.optional(
                    v.pipe(v.boolean(), v.description('Close registration after event date.')),
                  ),
                  contact_email: v.optional(
                    v.pipe(v.string(), v.description('Contact email for registration')),
                  ),
                  contact_name: v.optional(
                    v.pipe(v.string(), v.description('Contact name for registration')),
                  ),
                  email_language: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
                      ),
                    ),
                  ),
                  enforce_login: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
                      ),
                    ),
                  ),
                  enforce_login_domains: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
                      ),
                    ),
                  ),
                  follow_up_absentees_email_notification: v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          enable: v.pipe(
                            v.boolean(),
                            v.description(
                              '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
                            ),
                          ),
                          type: v.pipe(
                            v.union([
                              v.literal(0),
                              v.literal(1),
                              v.literal(2),
                              v.literal(3),
                              v.literal(4),
                              v.literal(5),
                              v.literal(6),
                              v.literal(7),
                            ]),
                            v.description(
                              '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                            ),
                          ),
                        }),
                      ),
                      v.description('Send follow-up email to absentees.'),
                    ),
                  ),
                  follow_up_attendees_email_notification: v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          enable: v.pipe(
                            v.boolean(),
                            v.description(
                              '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
                            ),
                          ),
                          type: v.pipe(
                            v.union([
                              v.literal(0),
                              v.literal(1),
                              v.literal(2),
                              v.literal(3),
                              v.literal(4),
                              v.literal(5),
                              v.literal(6),
                              v.literal(7),
                            ]),
                            v.description(
                              '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                            ),
                          ),
                        }),
                      ),
                      v.description('Send follow-up email to attendees.'),
                    ),
                  ),
                  global_dial_in_countries: v.optional(
                    v.pipe(v.array(v.string()), v.description('List of global dial-in countries')),
                  ),
                  hd_video: v.pipe(
                    v.optional(v.boolean(), false),
                    v.description('Default to HD video.'),
                  ),
                  host_video: v.optional(
                    v.pipe(v.boolean(), v.description('Start video when host joins webinar.')),
                  ),
                  meeting_authentication: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description('`true`- Only authenticated users can join Webinar.'),
                    ),
                  ),
                  notify_registrants: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'Send notification email to registrants when the host updates a webinar.',
                      ),
                    ),
                  ),
                  on_demand: v.pipe(
                    v.optional(v.boolean(), false),
                    v.description('Make the webinar on-demand'),
                  ),
                  panelists_invitation_email_notification: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
                      ),
                    ),
                  ),
                  panelists_video: v.optional(
                    v.pipe(v.boolean(), v.description('Start video when panelists join webinar.')),
                  ),
                  post_webinar_survey: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        "Zoom will open a survey page in attendees' browsers after leaving the webinar",
                      ),
                    ),
                  ),
                  practice_session: v.pipe(
                    v.optional(v.boolean(), false),
                    v.description('Enable practice session.'),
                  ),
                  question_and_answer: v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          allow_anonymous_questions: v.pipe(
                            v.boolean(),
                            v.description(
                              '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
                            ),
                          ),
                          answer_questions: v.pipe(
                            v.picklist(['only', 'all']),
                            v.description(
                              'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
                            ),
                          ),
                          attendees_can_comment: v.pipe(
                            v.boolean(),
                            v.description(
                              '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
                            ),
                          ),
                          attendees_can_upvote: v.pipe(
                            v.boolean(),
                            v.description(
                              '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
                            ),
                          ),
                          enable: v.pipe(
                            v.boolean(),
                            v.description(
                              "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
                      ),
                    ),
                  ),
                  registrants_confirmation_email: v.optional(
                    v.pipe(v.boolean(), v.description('Send confirmation email to registrants')),
                  ),
                  registrants_email_notification: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                      ),
                    ),
                  ),
                  registrants_restrict_number: v.pipe(
                    v.optional(
                      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(20000)),
                      0,
                    ),
                    v.description(
                      'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
                    ),
                  ),
                  registration_type: v.pipe(
                    v.optional(v.union([v.literal(1), v.literal(2), v.literal(3)]), 1),
                    v.description(
                      'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
                    ),
                  ),
                  show_share_button: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description('Show social share buttons on the registration page.'),
                    ),
                  ),
                  survey_url: v.optional(
                    v.pipe(v.string(), v.description('Survey url for post webinar survey')),
                  ),
                }),
                v.description('Webinar settings.'),
              ),
            ),
            start_time: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('Webinar start time in GMT/UTC.'),
              ),
            ),
            start_url: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  '<br><aside>The <code>start_url</code> of a Webinar is a URL using which a host or an alternative host can start the Webinar. This URL should only be used by the host of the meeting and should not be shared with anyone other than the host of the Webinar. \n\nThe expiration time for the <code>start_url</code> field listed in the response of [Create a Webinar API](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/webinarcreate) is two hours for all regular users. \n\t\nFor users created using the <code>custCreate</code> option via the [Create Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usercreate) API, the expiration time of the <code>start_url</code> field is 90 days.\n\t\nFor security reasons, to retrieve the latest value for the <code>start_url</code> field programmatically (after expiry), you must call the [Retrieve a Webinar API](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/webinar) and refer to the value of the <code>start_url</code> field in the response.</aside><br><br><br>',
                ),
              ),
            ),
            timezone: v.optional(
              v.pipe(v.string(), v.description('Time zone to format start_time.')),
            ),
            topic: v.optional(
              v.pipe(v.pipe(v.string(), v.maxCodePoints(200)), v.description('Webinar topic.')),
            ),
            tracking_fields: v.optional(
              v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      field: v.pipe(v.string(), v.description('Tracking fields type')),
                      value: v.pipe(v.string(), v.description('Tracking fields value')),
                    }),
                  ),
                ),
                v.description('Tracking fields'),
              ),
            ),
            type: v.pipe(
              v.optional(v.union([v.literal(5), v.literal(6), v.literal(9)]), 5),
              v.description(
                'Webinar Types:<br>`5` - Webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
              ),
            ),
          }),
          v.description('Webinar object.'),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebinarsWebinarId: t.procedure
    .input(
      v.object({
        webinarId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        occurrence_id: v.optional(v.string()),
        cancel_webinar_reminder: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWebinarsWebinarId: t.procedure
    .input(
      v.object({
        webinarId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        occurrence_id: v.optional(v.string()),
        body: v.pipe(
          v.pipe(
            v.object({
              agenda: v.optional(v.pipe(v.string(), v.description('Webinar description.'))),
              duration: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Webinar duration (minutes). Used for scheduled webinar only.'),
                ),
              ),
              password: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(10)),
                  v.description(
                    '[Webinar passcode](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords). By default, passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ * !] and can have a maximum of 10 characters.\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. \n\nIf "**Require a passcode when scheduling new meetings**" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the passcode field will be autogenerated for the Webinar in the response even if it is not provided in the API request. <br><br>\n\n\n\n\n\n\n\n',
                  ),
                ),
              ),
              recurrence: v.optional(
                v.pipe(
                  v.object({
                    end_date_time: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description(
                          'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
                        ),
                      ),
                    ),
                    end_times: v.pipe(
                      v.optional(v.pipe(v.number(), v.integer(), v.maxValue(365)), 1),
                      v.description(
                        'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
                      ),
                    ),
                    monthly_day: v.pipe(
                      v.optional(v.pipe(v.number(), v.integer()), 1),
                      v.description(
                        "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
                      ),
                    ),
                    monthly_week: v.optional(
                      v.pipe(
                        v.union([
                          v.literal(-1),
                          v.literal(1),
                          v.literal(2),
                          v.literal(3),
                          v.literal(4),
                        ]),
                        v.description(
                          "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
                        ),
                      ),
                    ),
                    monthly_week_day: v.optional(
                      v.pipe(
                        v.union([
                          v.literal(1),
                          v.literal(2),
                          v.literal(3),
                          v.literal(4),
                          v.literal(5),
                          v.literal(6),
                          v.literal(7),
                        ]),
                        v.description(
                          "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
                        ),
                      ),
                    ),
                    repeat_interval: v.optional(
                      v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
                        ),
                      ),
                    ),
                    type: v.pipe(
                      v.union([v.literal(1), v.literal(2), v.literal(3)]),
                      v.description(
                        'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
                      ),
                    ),
                    weekly_days: v.pipe(
                      v.optional(v.picklist(['1', '2', '3', '4', '5', '6', '7']), '1'),
                      v.description(
                        'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
                      ),
                    ),
                  }),
                  v.description(
                    'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
                  ),
                ),
              ),
              settings: v.optional(
                v.intersect([
                  v.pipe(
                    v.object({
                      allow_multiple_devices: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description('Allow attendees to join from multiple devices.'),
                        ),
                      ),
                      alternative_hosts: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            'Alternative host emails or IDs. Multiple values separated by comma.',
                          ),
                        ),
                      ),
                      approval_type: v.pipe(
                        v.optional(v.union([v.literal(0), v.literal(1), v.literal(2)]), 2),
                        v.description(
                          '`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                        ),
                      ),
                      attendees_and_panelists_reminder_email_notification: v.optional(
                        v.pipe(
                          v.partial(
                            v.object({
                              enable: v.pipe(
                                v.boolean(),
                                v.description(
                                  '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
                                ),
                              ),
                              type: v.pipe(
                                v.union([
                                  v.literal(0),
                                  v.literal(1),
                                  v.literal(2),
                                  v.literal(3),
                                  v.literal(4),
                                  v.literal(5),
                                  v.literal(6),
                                  v.literal(7),
                                ]),
                                v.description(
                                  '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
                                ),
                              ),
                            }),
                          ),
                          v.description('Send reminder email to attendees and panelists.'),
                        ),
                      ),
                      audio: v.pipe(
                        v.optional(v.picklist(['both', 'telephony', 'voip']), 'both'),
                        v.description(
                          'Determine how participants can join the audio portion of the webinar.',
                        ),
                      ),
                      authentication_domains: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
                          ),
                        ),
                      ),
                      authentication_name: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
                          ),
                        ),
                      ),
                      authentication_option: v.optional(
                        v.pipe(v.string(), v.description('Webinar authentication option id.')),
                      ),
                      auto_recording: v.pipe(
                        v.optional(v.picklist(['local', 'cloud', 'none']), 'none'),
                        v.description(
                          'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                        ),
                      ),
                      close_registration: v.optional(
                        v.pipe(v.boolean(), v.description('Close registration after event date.')),
                      ),
                      contact_email: v.optional(
                        v.pipe(v.string(), v.description('Contact email for registration')),
                      ),
                      contact_name: v.optional(
                        v.pipe(v.string(), v.description('Contact name for registration')),
                      ),
                      email_language: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
                          ),
                        ),
                      ),
                      enforce_login: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
                          ),
                        ),
                      ),
                      enforce_login_domains: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
                          ),
                        ),
                      ),
                      follow_up_absentees_email_notification: v.optional(
                        v.pipe(
                          v.partial(
                            v.object({
                              enable: v.pipe(
                                v.boolean(),
                                v.description(
                                  '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
                                ),
                              ),
                              type: v.pipe(
                                v.union([
                                  v.literal(0),
                                  v.literal(1),
                                  v.literal(2),
                                  v.literal(3),
                                  v.literal(4),
                                  v.literal(5),
                                  v.literal(6),
                                  v.literal(7),
                                ]),
                                v.description(
                                  '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                                ),
                              ),
                            }),
                          ),
                          v.description('Send follow-up email to absentees.'),
                        ),
                      ),
                      follow_up_attendees_email_notification: v.optional(
                        v.pipe(
                          v.partial(
                            v.object({
                              enable: v.pipe(
                                v.boolean(),
                                v.description(
                                  '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
                                ),
                              ),
                              type: v.pipe(
                                v.union([
                                  v.literal(0),
                                  v.literal(1),
                                  v.literal(2),
                                  v.literal(3),
                                  v.literal(4),
                                  v.literal(5),
                                  v.literal(6),
                                  v.literal(7),
                                ]),
                                v.description(
                                  '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                                ),
                              ),
                            }),
                          ),
                          v.description('Send follow-up email to attendees.'),
                        ),
                      ),
                      global_dial_in_countries: v.optional(
                        v.pipe(
                          v.array(v.string()),
                          v.description('List of global dial-in countries'),
                        ),
                      ),
                      hd_video: v.pipe(
                        v.optional(v.boolean(), false),
                        v.description('Default to HD video.'),
                      ),
                      host_video: v.optional(
                        v.pipe(v.boolean(), v.description('Start video when host joins webinar.')),
                      ),
                      meeting_authentication: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description('`true`- Only authenticated users can join Webinar.'),
                        ),
                      ),
                      notify_registrants: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            'Send notification email to registrants when the host updates a webinar.',
                          ),
                        ),
                      ),
                      on_demand: v.pipe(
                        v.optional(v.boolean(), false),
                        v.description('Make the webinar on-demand'),
                      ),
                      panelists_invitation_email_notification: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
                          ),
                        ),
                      ),
                      panelists_video: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description('Start video when panelists join webinar.'),
                        ),
                      ),
                      post_webinar_survey: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            "Zoom will open a survey page in attendees' browsers after leaving the webinar",
                          ),
                        ),
                      ),
                      practice_session: v.pipe(
                        v.optional(v.boolean(), false),
                        v.description('Enable practice session.'),
                      ),
                      question_and_answer: v.optional(
                        v.pipe(
                          v.partial(
                            v.object({
                              allow_anonymous_questions: v.pipe(
                                v.boolean(),
                                v.description(
                                  '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
                                ),
                              ),
                              answer_questions: v.pipe(
                                v.picklist(['only', 'all']),
                                v.description(
                                  'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
                                ),
                              ),
                              attendees_can_comment: v.pipe(
                                v.boolean(),
                                v.description(
                                  '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
                                ),
                              ),
                              attendees_can_upvote: v.pipe(
                                v.boolean(),
                                v.description(
                                  '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
                                ),
                              ),
                              enable: v.pipe(
                                v.boolean(),
                                v.description(
                                  "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
                                ),
                              ),
                            }),
                          ),
                          v.description(
                            "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
                          ),
                        ),
                      ),
                      registrants_confirmation_email: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description('Send confirmation email to registrants'),
                        ),
                      ),
                      registrants_email_notification: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                          ),
                        ),
                      ),
                      registrants_restrict_number: v.pipe(
                        v.optional(
                          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(20000)),
                          0,
                        ),
                        v.description(
                          'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
                        ),
                      ),
                      registration_type: v.pipe(
                        v.optional(v.union([v.literal(1), v.literal(2), v.literal(3)]), 1),
                        v.description(
                          'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
                        ),
                      ),
                      show_share_button: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description('Show social share buttons on the registration page.'),
                        ),
                      ),
                      survey_url: v.optional(
                        v.pipe(v.string(), v.description('Survey url for post webinar survey')),
                      ),
                    }),
                    v.description('Webinar settings.'),
                  ),
                  v.partial(
                    v.object({
                      registrants_confirmation_email: v.pipe(
                        v.boolean(),
                        v.description('Send confirmation email to registrants.'),
                      ),
                    }),
                  ),
                ]),
              ),
              start_time: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    "Webinar start time, in the format \"yyyy-MM-dd'T'HH:mm:ss'Z'.\" Should be in GMT time. In the format \"yyyy-MM-dd'T'HH:mm:ss.\" This should be in local time and the timezone should be specified. Only used for scheduled webinars and recurring webinars with a fixed time.",
                  ),
                ),
              ),
              timezone: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](#timezones) list for supported time zones and their formats.',
                  ),
                ),
              ),
              topic: v.optional(v.pipe(v.string(), v.description('Webinar topic.'))),
              tracking_fields: v.optional(
                v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        field: v.pipe(v.string(), v.description('Tracking fields type')),
                        value: v.pipe(v.string(), v.description('Tracking fields value')),
                      }),
                    ),
                  ),
                  v.description('Tracking fields'),
                ),
              ),
              type: v.pipe(
                v.optional(v.union([v.literal(5), v.literal(6), v.literal(9)]), 5),
                v.description(
                  'Webinar Types:<br>`5` - webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
                ),
              ),
            }),
            v.description('Base webinar object for sessions.'),
          ),
          v.description('Webinar object'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebinarsWebinarIdBatchRegistrants: t.procedure
    .input(
      v.object({
        webinarId: v.string(),
        auto_approve: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If a meeting was scheduled with approval_type `1` (manual approval), but you would like to automatically approve the registrants that are added via this API, you can set the value of this field to `true`. \n\nYou **cannot** use this field to change approval setting for a meeting  that was originally scheduled with approval_type `0` (automatic approval).',
            ),
          ),
        ),
        registrants: v.optional(
          v.array(
            v.object({
              email: v.pipe(
                v.pipe(v.string(), v.email()),
                v.description('Email address of the registrant.'),
              ),
              first_name: v.pipe(v.string(), v.description('First name of the registrant.')),
              last_name: v.optional(
                v.pipe(v.string(), v.description('Last name of the registrant.')),
              ),
            }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          registrants: v.array(
            v.partial(
              v.object({
                email: v.pipe(v.string(), v.description('Email address of the registrant.')),
                join_url: v.pipe(
                  v.string(),
                  v.description('Unique URL using which registrant can join the webinar.'),
                ),
                registrant_id: v.pipe(
                  v.string(),
                  v.description('Unique identifier of the registrant.'),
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
      v.object({
        webinarId: v.pipe(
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
        v.pipe(
          v.partial(
            v.object({
              panelists: v.pipe(
                v.array(
                  v.intersect([
                    v.partial(
                      v.object({ id: v.pipe(v.string(), v.description("Panelist's ID.")) }),
                    ),
                    v.pipe(
                      v.partial(
                        v.object({
                          email: v.pipe(
                            v.pipe(v.string(), v.email()),
                            v.description("Panelist's email."),
                          ),
                          name: v.pipe(v.string(), v.description("Panelist's full name.")),
                        }),
                      ),
                      v.description('Panelist base object.'),
                    ),
                    v.partial(
                      v.object({ join_url: v.pipe(v.string(), v.description('Join URL.')) }),
                    ),
                  ]),
                ),
                v.description('List of panelist objects.'),
              ),
              total_records: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Total records.'),
              ),
            }),
          ),
          v.description('List of panelists.'),
        ),
        v.description('Webinar panelist.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebinarsWebinarIdPanelists: t.procedure
    .input(
      v.object({
        webinarId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        panelists: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.partial(
                  v.object({
                    email: v.pipe(
                      v.pipe(v.string(), v.email()),
                      v.description("Panelist's email."),
                    ),
                    name: v.pipe(v.string(), v.description("Panelist's full name.")),
                  }),
                ),
                v.description('Panelist base object.'),
              ),
            ),
            v.description('List of panelist objects.'),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          id: v.pipe(v.string(), v.description('Webinar Id.')),
          updated_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The time at which the panelist was added.'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebinarsWebinarIdPanelists: t.procedure
    .input(
      v.object({
        webinarId: v.pipe(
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebinarsWebinarIdPanelistsPanelistId: t.procedure
    .input(
      v.object({
        webinarId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        panelistId: v.pipe(v.number(), v.integer()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebinarsWebinarIdPolls: t.procedure
    .input(
      v.object({
        webinarId: v.pipe(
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
            polls: v.pipe(
              v.array(
                v.intersect([
                  v.partial(
                    v.object({
                      id: v.pipe(v.string(), v.description('ID of Poll')),
                      status: v.pipe(
                        v.picklist(['notstart', 'started', 'ended', 'sharing']),
                        v.description(
                          'Status of Poll:<br>`notstart` - Poll not started<br>`started` - Poll started<br>`ended` - Poll ended<br>`sharing` - Sharing poll results',
                        ),
                      ),
                    }),
                  ),
                  v.pipe(
                    v.partial(
                      v.object({
                        questions: v.pipe(
                          v.array(
                            v.partial(
                              v.object({
                                answers: v.pipe(
                                  v.array(v.string()),
                                  v.description('Answers to the questions'),
                                ),
                                name: v.pipe(
                                  v.string(),
                                  v.description('Question to be asked to the attendees.'),
                                ),
                                type: v.pipe(
                                  v.picklist(['single', 'multiple']),
                                  v.description(
                                    'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                                  ),
                                ),
                              }),
                            ),
                          ),
                          v.description('Array of Polls'),
                        ),
                        title: v.pipe(v.string(), v.description('Title for the poll.')),
                      }),
                    ),
                    v.description('Poll'),
                  ),
                ]),
              ),
              v.description('Array of Polls'),
            ),
            total_records: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The number of all records available across pages'),
            ),
          }),
        ),
        v.description('Poll List'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebinarsWebinarIdPolls: t.procedure
    .input(
      v.object({
        webinarId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        body: v.pipe(
          v.partial(
            v.object({
              questions: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      answers: v.pipe(
                        v.array(v.string()),
                        v.description('Answers to the questions'),
                      ),
                      name: v.pipe(
                        v.string(),
                        v.description('Question to be asked to the attendees.'),
                      ),
                      type: v.pipe(
                        v.picklist(['single', 'multiple']),
                        v.description(
                          'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                        ),
                      ),
                    }),
                  ),
                ),
                v.description('Array of Polls'),
              ),
              title: v.pipe(v.string(), v.description('Title for the poll.')),
            }),
          ),
          v.description('Poll'),
        ),
      }),
    )
    .output(
      v.intersect([
        v.partial(
          v.object({
            id: v.pipe(v.string(), v.description('Webinar Poll ID')),
            status: v.pipe(
              v.picklist(['notstart', 'started', 'ended', 'sharing']),
              v.description(
                'Status of the Webinar Poll:<br>`notstart` - Poll not started<br>`started` - Poll started<br>`ended` - Poll ended<br>`sharing` - Sharing poll results',
              ),
            ),
          }),
        ),
        v.pipe(
          v.partial(
            v.object({
              questions: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      answers: v.pipe(
                        v.array(v.string()),
                        v.description('Answers to the questions'),
                      ),
                      name: v.pipe(
                        v.string(),
                        v.description('Question to be asked to the attendees.'),
                      ),
                      type: v.pipe(
                        v.picklist(['single', 'multiple']),
                        v.description(
                          'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                        ),
                      ),
                    }),
                  ),
                ),
                v.description('Array of Polls'),
              ),
              title: v.pipe(v.string(), v.description('Title for the poll.')),
            }),
          ),
          v.description('Poll'),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebinarsWebinarIdPollsPollId: t.procedure
    .input(
      v.object({
        webinarId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        pollId: v.string(),
      }),
    )
    .output(
      v.intersect([
        v.partial(
          v.object({
            id: v.pipe(v.string(), v.description('Webinar Poll ID')),
            status: v.pipe(
              v.picklist(['notstart', 'started', 'ended', 'sharing']),
              v.description(
                'Status of the Webinar Poll:<br>`notstart` - Poll not started<br>`started` - Poll started<br>`ended` - Poll ended<br>`sharing` - Sharing poll results',
              ),
            ),
          }),
        ),
        v.pipe(
          v.partial(
            v.object({
              questions: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      answers: v.pipe(
                        v.array(v.string()),
                        v.description('Answers to the questions'),
                      ),
                      name: v.pipe(
                        v.string(),
                        v.description('Question to be asked to the attendees.'),
                      ),
                      type: v.pipe(
                        v.picklist(['single', 'multiple']),
                        v.description(
                          'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                        ),
                      ),
                    }),
                  ),
                ),
                v.description('Array of Polls'),
              ),
              title: v.pipe(v.string(), v.description('Title for the poll.')),
            }),
          ),
          v.description('Poll'),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebinarsWebinarIdPollsPollId: t.procedure
    .input(
      v.object({
        webinarId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        pollId: v.string(),
        body: v.pipe(
          v.partial(
            v.object({
              questions: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      answers: v.pipe(
                        v.array(v.string()),
                        v.description('Answers to the questions'),
                      ),
                      name: v.pipe(
                        v.string(),
                        v.description('Question to be asked to the attendees.'),
                      ),
                      type: v.pipe(
                        v.picklist(['single', 'multiple']),
                        v.description(
                          'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                        ),
                      ),
                    }),
                  ),
                ),
                v.description('Array of Polls'),
              ),
              title: v.pipe(v.string(), v.description('Title for the poll.')),
            }),
          ),
          v.description('Poll'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebinarsWebinarIdPollsPollId: t.procedure
    .input(
      v.object({
        webinarId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        pollId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebinarsWebinarIdRegistrants: t.procedure
    .input(
      v.object({
        webinarId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        occurrence_id: v.optional(v.string()),
        status: v.optional(v.picklist(['pending', 'approved', 'denied']), 'approved'),
        tracking_source_id: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
        page_number: v.optional(v.pipe(v.number(), v.integer()), 1),
        next_page_token: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.pipe(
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
                registrants: v.pipe(
                  v.array(
                    v.intersect([
                      v.partial(
                        v.object({ id: v.pipe(v.string(), v.description('Registrant ID.')) }),
                      ),
                      v.pipe(
                        v.pipe(
                          v.object({
                            address: v.optional(
                              v.pipe(v.string(), v.description("Registrant's address.")),
                            ),
                            city: v.optional(
                              v.pipe(v.string(), v.description("Registrant's city.")),
                            ),
                            comments: v.optional(
                              v.pipe(
                                v.string(),
                                v.description(
                                  'A field that allows registrants to provide any questions or comments that they might have.',
                                ),
                              ),
                            ),
                            country: v.optional(
                              v.pipe(
                                v.string(),
                                v.description(
                                  "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
                                ),
                              ),
                            ),
                            custom_questions: v.optional(
                              v.pipe(
                                v.array(
                                  v.pipe(
                                    v.partial(v.object({ title: v.string(), value: v.string() })),
                                    v.description('Custom Question.'),
                                  ),
                                ),
                                v.description('Custom questions.'),
                              ),
                            ),
                            email: v.pipe(
                              v.pipe(v.string(), v.maxCodePoints(128)),
                              v.description('A valid email address of the registrant.'),
                            ),
                            first_name: v.pipe(
                              v.pipe(v.string(), v.maxCodePoints(64)),
                              v.description("Registrant's first name."),
                            ),
                            industry: v.optional(
                              v.pipe(v.string(), v.description("Registrant's Industry.")),
                            ),
                            job_title: v.optional(
                              v.pipe(v.string(), v.description("Registrant's job title.")),
                            ),
                            last_name: v.optional(
                              v.pipe(
                                v.pipe(v.string(), v.maxCodePoints(64)),
                                v.description("Registrant's last name."),
                              ),
                            ),
                            no_of_employees: v.optional(
                              v.pipe(
                                v.string(),
                                v.description(
                                  'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
                                ),
                              ),
                            ),
                            org: v.optional(
                              v.pipe(v.string(), v.description("Registrant's Organization.")),
                            ),
                            phone: v.optional(
                              v.pipe(v.string(), v.description("Registrant's Phone number.")),
                            ),
                            purchasing_time_frame: v.optional(
                              v.pipe(
                                v.string(),
                                v.description(
                                  'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
                                ),
                              ),
                            ),
                            role_in_purchase_process: v.optional(
                              v.pipe(
                                v.string(),
                                v.description(
                                  'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
                                ),
                              ),
                            ),
                            state: v.optional(
                              v.pipe(v.string(), v.description("Registrant's State/Province.")),
                            ),
                            zip: v.optional(
                              v.pipe(v.string(), v.description("Registrant's Zip/Postal Code.")),
                            ),
                          }),
                          v.description('Registrant base object.'),
                        ),
                        v.description(' Registrant.'),
                      ),
                      v.partial(
                        v.object({
                          create_time: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            v.description('The time at which the registrant registered.'),
                          ),
                          join_url: v.pipe(
                            v.string(),
                            v.description(
                              'The URL using which an approved registrant can join the webinar.',
                            ),
                          ),
                          status: v.pipe(
                            v.string(),
                            v.description(
                              "The status of the registrant's registration. <br> `approved`: User has been successfully approved for the webinar.<br> `pending`:  The registration is still pending.<br> `denied`: User has been denied from joining the webinar.",
                            ),
                          ),
                        }),
                      ),
                    ]),
                  ),
                  v.description('List of registrant objects.'),
                ),
              }),
            ),
          ]),
          v.description('List of users.'),
        ),
        v.description('List of users.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebinarsWebinarIdRegistrants: t.procedure
    .input(
      v.object({
        webinarId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        occurrence_ids: v.optional(v.string()),
        body: v.pipe(
          v.pipe(
            v.object({
              address: v.optional(v.pipe(v.string(), v.description("Registrant's address."))),
              city: v.optional(v.pipe(v.string(), v.description("Registrant's city."))),
              comments: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'A field that allows registrants to provide any questions or comments that they might have.',
                  ),
                ),
              ),
              country: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
                  ),
                ),
              ),
              custom_questions: v.optional(
                v.pipe(
                  v.array(
                    v.pipe(
                      v.partial(v.object({ title: v.string(), value: v.string() })),
                      v.description('Custom Question.'),
                    ),
                  ),
                  v.description('Custom questions.'),
                ),
              ),
              email: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(128)),
                v.description('A valid email address of the registrant.'),
              ),
              first_name: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(64)),
                v.description("Registrant's first name."),
              ),
              industry: v.optional(v.pipe(v.string(), v.description("Registrant's Industry."))),
              job_title: v.optional(v.pipe(v.string(), v.description("Registrant's job title."))),
              last_name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(64)),
                  v.description("Registrant's last name."),
                ),
              ),
              no_of_employees: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
                  ),
                ),
              ),
              org: v.optional(v.pipe(v.string(), v.description("Registrant's Organization."))),
              phone: v.optional(v.pipe(v.string(), v.description("Registrant's Phone number."))),
              purchasing_time_frame: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
                  ),
                ),
              ),
              role_in_purchase_process: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
                  ),
                ),
              ),
              state: v.optional(v.pipe(v.string(), v.description("Registrant's State/Province."))),
              zip: v.optional(v.pipe(v.string(), v.description("Registrant's Zip/Postal Code."))),
            }),
            v.description('Registrant base object.'),
          ),
          v.description('Webinar registrant.'),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          id: v.pipe(v.string(), v.description('Webinar ID')),
          join_url: v.pipe(
            v.string(),
            v.description(
              'Unique URL for this registrant to join the Webinar. This URL should only be shared with the registrant for whom the API request was made.',
            ),
          ),
          registrant_id: v.pipe(v.string(), v.description('Registrant ID')),
          start_time: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Start time'),
          ),
          topic: v.pipe(v.pipe(v.string(), v.maxCodePoints(200)), v.description('Topic')),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebinarsWebinarIdRegistrantsQuestions: t.procedure
    .input(
      v.object({
        webinarId: v.pipe(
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
            custom_questions: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    answers: v.pipe(
                      v.array(v.string()),
                      v.description(
                        "An array of answer choices. Can't be used for short answer type.",
                      ),
                    ),
                    required: v.pipe(
                      v.boolean(),
                      v.description(
                        'State whether or not the custom question is required to be answered by a registrant.',
                      ),
                    ),
                    title: v.pipe(v.string(), v.description('Custom question.')),
                    type: v.pipe(
                      v.picklist(['short', 'single_radio', 'single_dropdown', 'multiple']),
                      v.description('The question-answer type.'),
                    ),
                  }),
                ),
              ),
              v.description('Array of Registrant Custom Questions.'),
            ),
            questions: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    field_name: v.pipe(
                      v.picklist([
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
                      ]),
                      v.description('Field name'),
                    ),
                    required: v.pipe(
                      v.boolean(),
                      v.description('State whether the selected fields are required or optional.'),
                    ),
                  }),
                ),
              ),
              v.description(
                'Array of registration fields whose values should be provided by registrants during registration.',
              ),
            ),
          }),
        ),
        v.description('Webinar Registrant Questions'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWebinarsWebinarIdRegistrantsQuestions: t.procedure
    .input(
      v.object({
        webinarId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        body: v.pipe(
          v.partial(
            v.object({
              custom_questions: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      answers: v.pipe(
                        v.array(v.string()),
                        v.description(
                          "An array of answer choices. Can't be used for short answer type.",
                        ),
                      ),
                      required: v.pipe(
                        v.boolean(),
                        v.description(
                          'State whether or not the custom question is required to be answered by a registrant.',
                        ),
                      ),
                      title: v.pipe(v.string(), v.description('Custom question.')),
                      type: v.pipe(
                        v.picklist(['short', 'single_radio', 'single_dropdown', 'multiple']),
                        v.description('The question-answer type.'),
                      ),
                    }),
                  ),
                ),
                v.description('Array of Registrant Custom Questions.'),
              ),
              questions: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      field_name: v.pipe(
                        v.picklist([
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
                        ]),
                        v.description('Field name'),
                      ),
                      required: v.pipe(
                        v.boolean(),
                        v.description(
                          'State whether the selected fields are required or optional.',
                        ),
                      ),
                    }),
                  ),
                ),
                v.description(
                  'Array of registration fields whose values should be provided by registrants during registration.',
                ),
              ),
            }),
          ),
          v.description('Webinar Registrant Questions'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebinarsWebinarIdRegistrantsStatus: t.procedure
    .input(
      v.object({
        webinarId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        occurrence_id: v.optional(v.string()),
        action: v.pipe(
          v.picklist(['approve', 'cancel', 'deny']),
          v.description(
            'Used to approve a registrant, deny a registrant, or cancel a previously approved registrant. ',
          ),
        ),
        registrants: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  email: v.pipe(v.string(), v.description("Registrant's email address.")),
                  id: v.pipe(v.string(), v.description('Registrant ID')),
                }),
              ),
            ),
            v.description('List of registrants.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebinarsWebinarIdRegistrantsRegistrantId: t.procedure
    .input(
      v.object({
        webinarId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        registrantId: v.string(),
        occurrence_id: v.optional(v.string()),
      }),
    )
    .output(
      v.intersect([
        v.partial(v.object({ id: v.string() })),
        v.pipe(
          v.pipe(
            v.object({
              address: v.optional(v.pipe(v.string(), v.description("Registrant's address."))),
              city: v.optional(v.pipe(v.string(), v.description("Registrant's city."))),
              comments: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'A field that allows registrants to provide any questions or comments that they might have.',
                  ),
                ),
              ),
              country: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
                  ),
                ),
              ),
              custom_questions: v.optional(
                v.pipe(
                  v.array(
                    v.pipe(
                      v.partial(v.object({ title: v.string(), value: v.string() })),
                      v.description('Custom Question.'),
                    ),
                  ),
                  v.description('Custom questions.'),
                ),
              ),
              email: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(128)),
                v.description('A valid email address of the registrant.'),
              ),
              first_name: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(64)),
                v.description("Registrant's first name."),
              ),
              industry: v.optional(v.pipe(v.string(), v.description("Registrant's Industry."))),
              job_title: v.optional(v.pipe(v.string(), v.description("Registrant's job title."))),
              last_name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(64)),
                  v.description("Registrant's last name."),
                ),
              ),
              no_of_employees: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
                  ),
                ),
              ),
              org: v.optional(v.pipe(v.string(), v.description("Registrant's Organization."))),
              phone: v.optional(v.pipe(v.string(), v.description("Registrant's Phone number."))),
              purchasing_time_frame: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
                  ),
                ),
              ),
              role_in_purchase_process: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
                  ),
                ),
              ),
              state: v.optional(v.pipe(v.string(), v.description("Registrant's State/Province."))),
              zip: v.optional(v.pipe(v.string(), v.description("Registrant's Zip/Postal Code."))),
            }),
            v.description('Registrant base object.'),
          ),
          v.description('Webinar registrant.'),
        ),
        v.partial(
          v.object({
            create_time: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            join_url: v.string(),
            status: v.string(),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebinarsWebinarIdRegistrantsRegistrantId: t.procedure
    .input(
      v.object({
        webinarId: v.pipe(v.number(), v.integer()),
        registrantId: v.string(),
        occurrence_id: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebinarsWebinarIdStatus: t.procedure
    .input(
      v.object({
        webinarId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        action: v.optional(v.literal('end')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebinarsWebinarIdTrackingSources: t.procedure
    .input(
      v.object({
        webinarId: v.pipe(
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
          total_records: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The total number of registration records for this Webinar.'),
          ),
          tracking_sources: v.pipe(
            v.array(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description('Unique Identifier of the tracking source.'),
                  ),
                  registration_count: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of registrations made from this source.'),
                  ),
                  source_name: v.pipe(
                    v.string(),
                    v.description(
                      'Name of the source (platform) where the registration URL was shared.',
                    ),
                  ),
                  tracking_url: v.pipe(
                    v.string(),
                    v.description('Tracking URL. The URL that was shared for the registration.'),
                  ),
                  visitor_count: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'Number of visitors who visited the registration page from this source.',
                    ),
                  ),
                }),
              ),
            ),
            v.description('Tracking Sources object.'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
