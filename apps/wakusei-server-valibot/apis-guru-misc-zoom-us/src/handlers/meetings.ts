import { os } from '@orpc/server'
import * as v from 'valibot'

export const getMeetingsMeetingId = os
  .route({
    method: 'GET',
    path: '/meetings/{meetingId}',
    tags: ['Meetings'],
    summary: 'Get a meeting',
    description:
      'Retrieve the details of a meeting.<br><br>\n**Scopes:** `meeting:read:admin` `meeting:read`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light` \n\n',
    successDescription: '**HTTP Status Code:** `200`<br>\nMeeting object returned.',
  })
  .input(
    v.object({
      meetingId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      occurrence_id: v.optional(v.string()),
      show_previous_occurrences: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(
    v.intersect([
      v.partial(
        v.object({
          assistant_id: v.pipe(
            v.string(),
            v.description(
              'Unique identifier of the scheduler who scheduled this meeting on behalf of the host. This field is only returned if you used "schedule_for" option in the [Create a Meeting API request](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meetingcreate).',
            ),
          ),
          host_email: v.pipe(
            v.pipe(v.string(), v.email()),
            v.description('Email address of the meeting host.'),
          ),
          host_id: v.pipe(
            v.string(),
            v.description('ID of the user who is set as host of meeting.'),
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
          uuid: v.pipe(
            v.string(),
            v.description(
              "Unique meeting ID. Each meeting instance will generate its own Meeting UUID (i.e., after a meeting ends, a new UUID will be generated for the next instance of the meeting). You can retrieve a list of UUIDs from past meeting instances using [this API](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/pastmeetings) . Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.\n",
            ),
          ),
        }),
      ),
      v.pipe(
        v.object({
          agenda: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(2000)), v.description('Meeting description')),
          ),
          created_at: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Time of creation. '),
            ),
          ),
          duration: v.optional(
            v.pipe(v.pipe(v.number(), v.integer()), v.description('Meeting duration.')),
          ),
          encrypted_password: v.optional(
            v.pipe(
              v.string(),
              v.description('Encrypted passcode for third party endpoints (H323/SIP).'),
            ),
          ),
          h323_password: v.optional(
            v.pipe(v.string(), v.description('H.323/SIP room system passcode.')),
          ),
          join_url: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'URL for participants to join the meeting. This URL should only be shared with users that you would like to invite for the meeting.',
              ),
            ),
          ),
          occurrences: v.optional(
            v.pipe(
              v.array(
                v.pipe(
                  v.partial(
                    v.object({
                      duration: v.pipe(v.pipe(v.number(), v.integer()), v.description('Duration.')),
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
          password: v.optional(v.pipe(v.string(), v.description('Meeting passcode.'))),
          pmi: v.optional(
            v.pipe(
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
                'Personal Meeting Id. Only used for scheduled meetings and recurring meetings with no fixed time.',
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
            v.pipe(
              v.object({
                allow_multiple_devices: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
                    ),
                  ),
                ),
                alternative_hosts: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
                    ),
                  ),
                ),
                alternative_hosts_email_notification: v.pipe(
                  v.optional(v.boolean(), true),
                  v.description(
                    'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
                  ),
                ),
                approval_type: v.pipe(
                  v.optional(v.union([v.literal(0), v.literal(1), v.literal(2)]), 2),
                  v.description(
                    'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                  ),
                ),
                approved_or_denied_countries_or_regions: v.optional(
                  v.pipe(
                    v.partial(
                      v.object({
                        approved_list: v.pipe(
                          v.array(v.string()),
                          v.description(
                            'List of countries/regions from where participants can join this meeting. ',
                          ),
                        ),
                        denied_list: v.pipe(
                          v.array(v.string()),
                          v.description(
                            'List of countries/regions from where participants can not join this meeting. ',
                          ),
                        ),
                        enable: v.pipe(
                          v.boolean(),
                          v.description(
                            '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
                          ),
                        ),
                        method: v.pipe(
                          v.picklist(['approve', 'deny']),
                          v.description(
                            'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Approve or block users from specific regions/countries from joining this meeting. \n',
                    ),
                  ),
                ),
                audio: v.pipe(
                  v.optional(v.picklist(['both', 'telephony', 'voip']), 'both'),
                  v.description(
                    'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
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
                authentication_exception: v.optional(
                  v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          email: v.pipe(
                            v.pipe(v.string(), v.email()),
                            v.description('Email address of the participant.'),
                          ),
                          name: v.pipe(v.string(), v.description('Name of the participant.')),
                        }),
                      ),
                    ),
                    v.description(
                      'The participants added here will receive unique meeting invite links and bypass authentication.',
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
                  v.pipe(v.string(), v.description('Meeting authentication option id.')),
                ),
                auto_recording: v.pipe(
                  v.optional(v.picklist(['local', 'cloud', 'none']), 'none'),
                  v.description(
                    'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                  ),
                ),
                breakout_room: v.optional(
                  v.pipe(
                    v.partial(
                      v.object({
                        enable: v.pipe(
                          v.boolean(),
                          v.description(
                            'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
                          ),
                        ),
                        rooms: v.pipe(
                          v.array(
                            v.partial(
                              v.object({
                                name: v.pipe(
                                  v.string(),
                                  v.description('Name of the breakout room.'),
                                ),
                                participants: v.pipe(
                                  v.array(v.string()),
                                  v.description(
                                    'Email addresses of the participants who are to be assigned to the breakout room.',
                                  ),
                                ),
                              }),
                            ),
                          ),
                          v.description('Create room(s).'),
                        ),
                      }),
                    ),
                    v.description(
                      'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
                    ),
                  ),
                ),
                close_registration: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description('Close registration after event date'),
                ),
                cn_meeting: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description('Host meeting in China.'),
                ),
                contact_email: v.optional(
                  v.pipe(v.string(), v.description('Contact email for registration')),
                ),
                contact_name: v.optional(
                  v.pipe(v.string(), v.description('Contact name for registration')),
                ),
                custom_keys: v.optional(
                  v.pipe(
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
                ),
                encryption_type: v.optional(
                  v.pipe(
                    v.picklist(['enhanced_encryption', 'e2ee']),
                    v.description(
                      'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                    ),
                  ),
                ),
                enforce_login: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
                    ),
                  ),
                ),
                enforce_login_domains: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
                    ),
                  ),
                ),
                global_dial_in_countries: v.optional(
                  v.pipe(v.array(v.string()), v.description('List of global dial-in countries')),
                ),
                global_dial_in_numbers: v.optional(
                  v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          city: v.pipe(
                            v.string(),
                            v.description('City of the number, if any. For example, Chicago.'),
                          ),
                          country: v.pipe(
                            v.string(),
                            v.description('Country code. For example, BR.'),
                          ),
                          country_name: v.pipe(
                            v.string(),
                            v.description('Full name of country. For example, Brazil.'),
                          ),
                          number: v.pipe(
                            v.string(),
                            v.description('Phone number. For example, +1 2332357613.'),
                          ),
                          type: v.pipe(
                            v.picklist(['toll', 'tollfree']),
                            v.description('Type of number. '),
                          ),
                        }),
                      ),
                    ),
                    v.description('Global Dial-in Countries/Regions'),
                  ),
                ),
                host_video: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description('Start video when the host joins the meeting.'),
                  ),
                ),
                in_meeting: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description('Host meeting in India.'),
                ),
                jbh_time: v.optional(
                  v.pipe(
                    v.union([v.literal(0), v.literal(5), v.literal(10)]),
                    v.description(
                      'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
                    ),
                  ),
                ),
                join_before_host: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description(
                    'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
                  ),
                ),
                language_interpretation: v.optional(
                  v.partial(
                    v.object({
                      enable: v.boolean(),
                      interpreters: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              email: v.pipe(
                                v.pipe(v.string(), v.email()),
                                v.description('Email address of the interpreter.'),
                              ),
                              languages: v.pipe(
                                v.string(),
                                v.description(
                                  'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                                ),
                              ),
                            }),
                          ),
                        ),
                        v.description('Information associated with the interpreter.'),
                      ),
                    }),
                  ),
                ),
                meeting_authentication: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description('`true`- Only authenticated users can join meetings.'),
                  ),
                ),
                mute_upon_entry: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description('Mute participants upon entry.'),
                ),
                participant_video: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description('Start video when participants join the meeting.'),
                  ),
                ),
                registrants_confirmation_email: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Send confirmation email to registrants upon successful registration.',
                    ),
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
                registration_type: v.pipe(
                  v.optional(v.union([v.literal(1), v.literal(2), v.literal(3)]), 1),
                  v.description(
                    'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
                  ),
                ),
                show_share_button: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
                    ),
                  ),
                ),
                use_pmi: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description(
                    'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
                  ),
                ),
                waiting_room: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description('Enable waiting room'),
                ),
                watermark: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description('Add watermark when viewing a shared screen.'),
                ),
              }),
              v.description('Meeting settings.'),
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
              v.description(
                'Meeting start time in GMT/UTC. Start time will not be returned if the meeting is an **instant** meeting. \n',
              ),
            ),
          ),
          start_url: v.optional(
            v.pipe(
              v.string(),
              v.description(
                '<br><aside>The <code>start_url</code> of a Meeting is a URL using which a host or an alternative host can start the Meeting. \n\nThe expiration time for the <code>start_url</code> field listed in the response of [Create a Meeting API](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meetingcreate) is two hours for all regular users. \n\t\nFor users created using the <code>custCreate</code> option via the [Create Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usercreate) API, the expiration time of the <code>start_url</code> field is 90 days.\n\t\nFor security reasons, to retrieve the updated value for the <code>start_url</code> field programmatically (after the expiry time), you must call the [Retrieve a Meeting API](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meeting) and refer to the value of the <code>start_url</code> field in the response.</aside><br>This URL should only be used by the host of the meeting and **should not be shared with anyone other than the host** of the meeting as anyone with this URL will be able to login to the Zoom Client as the host of the meeting.',
              ),
            ),
          ),
          status: v.optional(
            v.pipe(v.picklist(['waiting', 'started']), v.description('Meeting status')),
          ),
          timezone: v.optional(
            v.pipe(v.string(), v.description('Timezone to format the meeting start time on the .')),
          ),
          topic: v.optional(v.pipe(v.string(), v.description('Meeting topic.'))),
          tracking_fields: v.optional(
            v.pipe(
              v.array(
                v.partial(
                  v.object({
                    field: v.pipe(v.string(), v.description('Label of the tracking field.')),
                    value: v.pipe(v.string(), v.description('Value for the field.')),
                    visible: v.pipe(
                      v.boolean(),
                      v.description(
                        'Indicates whether the [tracking field](https://support.zoom.us/hc/en-us/articles/115000293426-Scheduling-Tracking-Fields) is visible in the meeting scheduling options in the Zoom Web Portal or not.\n\n`true`: Tracking field is visible. <br>\n\n`false`: Tracking field is not visible to the users when they look at the meeting details in the Zoom Web Portal but the field was used while scheduling this meeting via API. An invisible tracking field can be used by users while scheduling meetings via API only. ',
                      ),
                    ),
                  }),
                ),
              ),
              v.description('Tracking fields'),
            ),
          ),
          type: v.pipe(
            v.optional(v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(8)]), 2),
            v.description(
              'Meeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`4` - PMI Meeting<br>\n`8` - Recurring meeting with a fixed time.',
            ),
          ),
        }),
        v.description('Meeting object.'),
      ),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMeetingsMeetingId = os
  .route({
    method: 'DELETE',
    path: '/meetings/{meetingId}',
    tags: ['Meetings'],
    summary: 'Delete a meeting',
    description:
      'Delete a meeting.<br><br>\n**Scopes:** `meeting:write:admin` `meeting:write`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light` \n\n',
    successStatus: 204,
    successDescription: '**HTTP Status Code**: `204` <br>\nMeeting deleted.',
  })
  .input(
    v.object({
      meetingId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      occurrence_id: v.optional(v.string()),
      schedule_for_reminder: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      cancel_meeting_reminder: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMeetingsMeetingId = os
  .route({
    method: 'PATCH',
    path: '/meetings/{meetingId}',
    tags: ['Meetings'],
    summary: 'Update a meeting',
    description:
      'Update the details of a meeting.<br>This API has a rate limit of 100 requests per day. Therefore, a meeting can only be updated for a maximum of 100 times within a 24 hour window.<br>\n**Scopes:** `meeting:write:admin` `meeting:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n',
    successStatus: 204,
    successDescription: '**HTTP Status Code:** `204`<br>\nMeeting updated.',
  })
  .input(
    v.object({
      meetingId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      occurrence_id: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMeetingsMeetingIdBatchPolls = os
  .route({
    method: 'POST',
    path: '/meetings/{meetingId}/batch_polls',
    tags: ['Meetings'],
    summary: 'Perform batch poll creation',
    description:
      "Polls allow the meeting host to survey attendees. Use this API to create batch [polls](https://support.zoom.us/hc/en-us/articles/213756303-Polling-for-Meetings) for a meeting.<br><br>\n\n**Scopes**: `meeting:write:admin` `meeting:write`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisites**:<br>\n* Host user type must be **Pro** or higher plan.\n* Polling feature must be enabled in the host's account.\n* Meeting must be a scheduled meeting. Instant meetings do not have polling features enabled.",
    successStatus: 201,
    successDescription: '**HTTP Status Code:** `201` <br>\nMeeting Poll Created',
  })
  .input(
    v.object({
      meetingId: v.string(),
      questions: v.optional(
        v.array(
          v.partial(
            v.object({
              answers: v.pipe(
                v.array(v.string()),
                v.description('Possible answers for the question.'),
              ),
              name: v.pipe(v.string(), v.description('Name of the question.')),
              type: v.pipe(
                v.picklist(['single', 'multiple']),
                v.description(
                  'Question type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                ),
              ),
            }),
          ),
        ),
      ),
      title: v.optional(v.pipe(v.string(), v.description('Meeting Poll Title.'))),
    }),
  )
  .output(
    v.partial(
      v.object({
        polls: v.array(
          v.partial(
            v.object({
              id: v.pipe(v.string(), v.description('Meeting Poll ID')),
              questions: v.array(
                v.partial(
                  v.object({
                    answers: v.pipe(v.array(v.string()), v.description('Answers to questons')),
                    name: v.pipe(v.string(), v.description('Name of question.')),
                    type: v.pipe(
                      v.picklist(['single', 'multiple']),
                      v.description('Poll question and answer type.'),
                    ),
                  }),
                ),
              ),
              status: v.pipe(
                v.picklist(['notstart', 'started', 'ended', 'sharing']),
                v.description(
                  'Status of the Meeting Poll:<br>`notstart` - Poll not started<br>`started` - Poll started<br>`ended` - Poll ended<br>`sharing` - Sharing poll results',
                ),
              ),
              title: v.pipe(v.string(), v.description('Title for the Poll')),
            }),
          ),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeetingsMeetingIdInvitation = os
  .route({
    method: 'GET',
    path: '/meetings/{meetingId}/invitation',
    tags: ['Meetings'],
    summary: 'Get meeting invitation',
    description:
      'Retrieve the meeting invite note that was sent for a specific meeting.<br><br>\n**Scopes:** `meeting:read:admin` `meeting:read`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n',
    successDescription: '**HTTP Status Code:** `200`<br>\nMeeting invitation returned.',
  })
  .input(
    v.object({
      meetingId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(
    v.pipe(
      v.partial(v.object({ invitation: v.pipe(v.string(), v.description('Meeting invitation.')) })),
      v.description('Meeting invitation details.'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeetingsMeetingIdLivestream = os
  .route({
    method: 'GET',
    path: '/meetings/{meetingId}/livestream',
    tags: ['Meetings'],
    summary: 'Get live stream details',
    description:
      "Zoom allows users to [live stream a meeting](https://support.zoom.us/hc/en-us/articles/115001777826-Live-Streaming-Meetings-or-Webinars-Using-a-Custom-Service) to a custom platform. Use this API to get a meeting's live stream configuration details such as Stream URL, Stream Key and Page URL.<br><br>\n**Prerequisites:**<br>\n* Meeting host must be a licensed user with a Pro or higher plan.<br>\n* Live streaming details must have been [configured](https://support.zoom.us/hc/en-us/articles/115001777826-Live-Streaming-Meetings-or-Webinars-Using-a-Custom-Service#h_01589a6f-a40a-4e18-a448-cb746e52ebc5) for the meeting.<br><br>\n**Scopes:** `meeting:read:admin` `meeting:read`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n\n\n",
    successDescription: '**HTTP Status Code:** `200` **OK**<br>\nLive Stream details returned.\n\n',
  })
  .input(v.object({ meetingId: v.string() }))
  .output(
    v.partial(
      v.object({
        page_url: v.pipe(
          v.string(),
          v.description(
            'Live streaming page URL. This is the URL using which anyone can view the live stream of the meeting.',
          ),
        ),
        stream_key: v.pipe(v.string(), v.description('Stream Key.')),
        stream_url: v.pipe(v.string(), v.description('Stream URL.')),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMeetingsMeetingIdLivestream = os
  .route({
    method: 'PATCH',
    path: '/meetings/{meetingId}/livestream',
    tags: ['Meetings'],
    summary: 'Update a live stream',
    description:
      "Zoom allows users to [live stream a meeting](https://support.zoom.us/hc/en-us/articles/115001777826-Live-Streaming-Meetings-or-Webinars-Using-a-Custom-Service) to a custom platform. Use this API to update a meeting's live stream information.<br><br>\n**Prerequisites:**<br>\n* Meeting host must have a Pro license.<br>\n**Scopes:** `meeting:write:admin` `meeting:write`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n\n",
    successStatus: 204,
    successDescription: '**HTTP Status Code:** `204`<br>\nMeeting live stream updated.',
  })
  .input(
    v.object({
      meetingId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      page_url: v.optional(
        v.pipe(
          v.pipe(v.string(), v.url(), v.maxCodePoints(1024)),
          v.description('The livestream page URL.'),
        ),
      ),
      stream_key: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(512)),
        v.description('Stream name and key.'),
      ),
      stream_url: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('Streaming URL.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMeetingsMeetingIdLivestreamStatus = os
  .route({
    method: 'PATCH',
    path: '/meetings/{meetingId}/livestream/status',
    tags: ['Meetings'],
    summary: 'Update Live Stream Status',
    description:
      "Zoom allows users to [live stream a meeting](https://support.zoom.us/hc/en-us/articles/115001777826-Live-Streaming-Meetings-or-Webinars-Using-a-Custom-Service) to a custom platform. Use this API to update the status of a meeting's live stream.<br><br>\n**Prerequisites:**<br>\n* Meeting host must have a Pro license.<br>\n**Scopes:** `meeting:write:admin` `meeting:write`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light` \n\n",
    successStatus: 204,
    successDescription: '**HTTP Status Code:** `204` <br>\nMeeting live stream updated.\n\n',
  })
  .input(
    v.object({
      meetingId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      action: v.optional(
        v.pipe(
          v.picklist(['start', 'stop']),
          v.description(
            'Update the status of a livestream.\n\nThe value can be one of the following:<br>\n`start`: Start a live stream. <br>\n`stop`: Stop an ongoing live stream.',
          ),
        ),
      ),
      settings: v.optional(
        v.pipe(
          v.partial(
            v.object({
              active_speaker_name: v.pipe(
                v.boolean(),
                v.description('Display the name of the active speaker during a live stream.'),
              ),
              display_name: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                v.description('Display name of the live stream.'),
              ),
            }),
          ),
          v.description(
            'Update the settings of a live streaming session. The settings can only be updated for a live stream that has been stopped. You can not update the settings of an ongoing live stream.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeetingsMeetingIdPolls = os
  .route({
    method: 'GET',
    path: '/meetings/{meetingId}/polls',
    tags: ['Meetings'],
    summary: 'List meeting polls',
    description:
      'Polls allow the meeting host to survey attendees. Use this API to list [polls](https://support.zoom.us/hc/en-us/articles/213756303-Polling-for-Meetings) of a meeting.<br><br>\n\n**Scopes**: `meeting:read:admin` `meeting:read`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisites**:<br>\n* Host user type must be **Pro** or higher plan.\n* Meeting must be a scheduled meeting. Instant meetings do not have polling features enabled.',
    successDescription: '**HTTP Status Code:** <br>\nList polls of a Meeting  returned',
  })
  .input(
    v.object({
      meetingId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMeetingsMeetingIdPolls = os
  .route({
    method: 'POST',
    path: '/meetings/{meetingId}/polls',
    tags: ['Meetings'],
    summary: 'Create a meeting poll',
    description:
      "Polls allow the meeting host to survey attendees. Use this API to create a [poll](https://support.zoom.us/hc/en-us/articles/213756303-Polling-for-Meetings) for a meeting.<br><br>\n\n**Scopes**: `meeting:write:admin` `meeting:write`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisites**:<br>\n* Host user type must be **Pro** or higher plan.\n* Polling feature must be enabled in the host's account.\n* Meeting must be a scheduled meeting. Instant meetings do not have polling features enabled.",
    successStatus: 201,
    successDescription: '**HTTP Status Code:** `201` <br>\nMeeting Poll Created',
  })
  .input(
    v.object({
      meetingId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(
    v.intersect([
      v.partial(
        v.object({
          id: v.pipe(v.string(), v.description('Meeting Poll ID')),
          status: v.pipe(
            v.picklist(['notstart', 'started', 'ended', 'sharing']),
            v.description(
              'Status of the Meeting Poll:<br>`notstart` - Poll not started<br>`started` - Poll started<br>`ended` - Poll ended<br>`sharing` - Sharing poll results',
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
                    answers: v.pipe(v.array(v.string()), v.description('Answers to the questions')),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeetingsMeetingIdPollsPollId = os
  .route({
    method: 'GET',
    path: '/meetings/{meetingId}/polls/{pollId}',
    tags: ['Meetings'],
    summary: 'Get a meeting poll',
    description:
      'Polls allow the meeting host to survey attendees. Use this API to get information about a specific meeting [poll](https://support.zoom.us/hc/en-us/articles/213756303-Polling-for-Meetings).<br><br>\n**Scopes**: `meeting:read:admin` `meeting:read`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n\n',
    successDescription: '**HTTP Status Code:** `200` <br>\nMeeting Poll object returned',
  })
  .input(
    v.object({
      meetingId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
          id: v.pipe(v.string(), v.description('Meeting Poll ID')),
          status: v.pipe(
            v.picklist(['notstart', 'started', 'ended', 'sharing']),
            v.description(
              'Status of the Meeting Poll:<br>`notstart` - Poll not started<br>`started` - Poll started<br>`ended` - Poll ended<br>`sharing` - Sharing poll results',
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
                    answers: v.pipe(v.array(v.string()), v.description('Answers to the questions')),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMeetingsMeetingIdPollsPollId = os
  .route({
    method: 'PUT',
    path: '/meetings/{meetingId}/polls/{pollId}',
    tags: ['Meetings'],
    summary: 'Update a meeting poll',
    description:
      'Polls allow the meeting host to survey attendees. Use this API to update information of a specific meeting [poll](https://support.zoom.us/hc/en-us/articles/213756303-Polling-for-Meetings)<br><br>\n**Scopes**: `meeting:write:admin` `meeting:write`\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light` \n\n',
    successStatus: 204,
    successDescription: '**HTTP Status Code:** `204` <br>\nMeeting Poll Updated',
  })
  .input(
    v.object({
      meetingId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      pollId: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMeetingsMeetingIdPollsPollId = os
  .route({
    method: 'DELETE',
    path: '/meetings/{meetingId}/polls/{pollId}',
    tags: ['Meetings'],
    summary: 'Delete a meeting poll',
    description:
      "Polls allow the meeting host to survey attendees. Use this API to delete a meeting [poll](https://support.zoom.us/hc/en-us/articles/213756303-Polling-for-Meetings).<br>\n**Scopes**: `meeting:write:admin` `meeting:write`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light` <br>\n**Prerequisites**:<br>\n* Host user type must be **Pro**.\n* Polling feature should be enabled in the host's account.\n* Meeting must be a scheduled meeting. Instant meetings do not have polling features enabled.",
    successStatus: 204,
    successDescription: '**HTTP Status Code:** `204` <br>\nMeeting Poll deleted',
  })
  .input(
    v.object({
      meetingId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      pollId: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeetingsMeetingIdRecordings = os
  .route({
    method: 'GET',
    path: '/meetings/{meetingId}/recordings',
    tags: ['Cloud Recording'],
    summary: 'Get meeting recordings',
    description:
      'Get all the [recordings](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-Recording#h_7420acb5-1897-4061-87b4-5b76e99c03b4) from a meeting or Webinar instance.<br><br> The recording files can be downloaded via the `download_url` property listed in the response.\n\n> To access a password protected cloud recording, add an "access_token" parameter to the download URL and provide OAuth access token or [JWT](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app) as the value of the "access_token".\n<br>\n\n**Scopes:** `recording:read:admin` `recording:read`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n',
    successDescription:
      '**Error Code:** `200` <br>\nYou do not have the right permissions.\n**HTTP Status Code:** `200`<br>\nRecording object returned.<br>\n',
  })
  .input(
    v.object({
      meetingId: v.string(),
      include_fields: v.optional(v.string()),
      ttl: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 604800 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(604800),
        ),
      ),
    }),
  )
  .output(
    v.intersect([
      v.pipe(
        v.intersect([
          v.partial(
            v.object({
              account_id: v.pipe(
                v.string(),
                v.description('Unique Identifier of the user account.'),
              ),
              duration: v.pipe(v.pipe(v.number(), v.integer()), v.description('Meeting duration.')),
              host_id: v.pipe(v.string(), v.description('ID of the user set as host of meeting.')),
              id: v.pipe(
                v.string(),
                v.description('Meeting ID - also known as the meeting number.'),
              ),
              recording_count: v.pipe(
                v.string(),
                v.description(
                  'Number of recording files returned in the response of this API call.',
                ),
              ),
              start_time: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('The time at which the meeting started.'),
              ),
              topic: v.pipe(v.string(), v.description('Meeting topic.')),
              total_size: v.pipe(v.string(), v.description('Total size of the recording.')),
              type: v.pipe(
                v.string(),
                v.description(
                  'Type of the meeting that was recorded.\n\nMeeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
                ),
              ),
              uuid: v.pipe(
                v.string(),
                v.description(
                  'Unique Meeting Identifier. Each instance of the meeting will have its own UUID.',
                ),
              ),
            }),
          ),
          v.pipe(
            v.partial(
              v.object({
                recording_files: v.pipe(
                  v.array(
                    v.pipe(
                      v.partial(
                        v.object({
                          deleted_time: v.pipe(
                            v.string(),
                            v.description(
                              'The time at which recording was deleted. Returned in the response only for trash query.',
                            ),
                          ),
                          download_url: v.pipe(
                            v.string(),
                            v.description(
                              "The URL using which the recording file can be downloaded. **To access a private or password protected cloud recording of a user in your account, you can use a [Zoom JWT App Type](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app). Use the generated JWT token as the value of the `access_token` query parameter and include this query parameter at the end of the URL as shown in the example.**  \n<br>\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ JWT Token }}`\n\n**Similarly, if the user has installed your OAuth app that contains recording scope(s), you can also use the user's [OAuth access token](https://marketplace.zoom.us/docs/guides/auth/oauth) to download the Cloud Recording.**<br>\n\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ OAuth Access Token }}`\n\n",
                            ),
                          ),
                          file_size: v.pipe(v.number(), v.description('The recording file size.')),
                          file_type: v.pipe(
                            v.string(),
                            v.description(
                              'The recording file type. The value of this field could be one of the following:<br>\n`MP4`: Video file of the recording.<br>`M4A` Audio-only file of the recording.<br>`TIMELINE`: Timestamp file of the recording in JSON file format. To get a timeline file, the "Add a timestamp to the recording" setting must be enabled in the [recording settings](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-recording#h_3f14c3a4-d16b-4a3c-bbe5-ef7d24500048). The time will display in the host\'s timezone, set on their Zoom profile.\n<br> `TRANSCRIPT`: Transcription file of the recording in VTT format.<br> `CHAT`: A TXT file containing in-meeting chat messages that were sent during the meeting.<br>`CC`: File containing closed captions of the recording in VTT file format.<br>`CSV`: File containing polling data in csv format.\n\n<br>\n\nA recording file object with file type of either `CC` or `TIMELINE` **does not have** the following properties:<br>\n\t`id`, `status`, `file_size`, `recording_type`, and `play_url`.',
                            ),
                          ),
                          id: v.pipe(
                            v.string(),
                            v.description(
                              'The recording file ID. Included in the response of general query.',
                            ),
                          ),
                          meeting_id: v.pipe(v.string(), v.description('The meeting ID. ')),
                          play_url: v.pipe(
                            v.string(),
                            v.description('The URL using which a recording file can be played.'),
                          ),
                          recording_end: v.pipe(
                            v.string(),
                            v.description('The recording end time. Response in general query.'),
                          ),
                          recording_start: v.pipe(
                            v.string(),
                            v.description('The recording start time.'),
                          ),
                          recording_type: v.pipe(
                            v.string(),
                            v.description(
                              'The recording type. The value of this field can be one of the following:<br>`shared_screen_with_speaker_view(CC)`<br>`shared_screen_with_speaker_view`<br>`shared_screen_with_gallery_view`<br>`speaker_view`<br>`gallery_view`<br>`shared_screen`<br>`audio_only`<br>`audio_transcript`<br>`chat_file`<br>`active_speaker`<br>`poll`',
                            ),
                          ),
                          status: v.pipe(
                            v.literal('completed'),
                            v.description('The recording status.'),
                          ),
                        }),
                      ),
                      v.description('Recording file object.'),
                    ),
                  ),
                  v.description('List of recording file.'),
                ),
              }),
            ),
            v.description('List of recording file.'),
          ),
        ]),
        v.description('The recording meeting object.'),
      ),
      v.partial(
        v.object({
          download_access_token: v.pipe(
            v.string(),
            v.description(
              'JWT token for downloading the meeting recording.\n This is only returned if the `include_fields` query parameter contains `download_access_token`.',
            ),
          ),
        }),
      ),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMeetingsMeetingIdRecordings = os
  .route({
    method: 'DELETE',
    path: '/meetings/{meetingId}/recordings',
    tags: ['Cloud Recording'],
    summary: 'Delete meeting recordings',
    description:
      "Delete all recording files of a meeting.<br><br>\n\n**Scopes:** `recording:write:admin` `recording:write`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisites**:\n* Cloud Recording should be enabled on the user's account.<br>\n",
    successDescription: '**Error Code:** `200` <br>\nYou do not have the right permission.',
  })
  .input(
    v.object({
      meetingId: v.string(),
      action: v.optional(v.optional(v.picklist(['trash', 'delete']), 'trash')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeetingsMeetingIdRecordingsRegistrants = os
  .route({
    method: 'GET',
    path: '/meetings/{meetingId}/recordings/registrants',
    tags: ['Cloud Recording'],
    summary: 'List recording registrants',
    description:
      'Cloud Recordings of past Zoom Meetings can be made [on-demand](https://support.zoom.us/hc/en-us/articles/360000488283-On-demand-Recordings). Users should be [registered](https://marketplace.zoom.us/docs/api-reference/zoom-api/cloud-recording/meetingrecordingregistrantcreate) to view these recordings.\n\nUse this API to list registrants of **On-demand Cloud Recordings** of a past meeting.<br>\n**Scopes:** `recording:read:admin`, `recording:read`.<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n',
    successDescription: '**HTTP Status Code:** `200`<br>\nRegistrants returned.',
  })
  .input(
    v.object({
      meetingId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      status: v.optional(v.optional(v.picklist(['pending', 'approved', 'denied']), 'approved')),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 300 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(300),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
      page_number: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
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
                    v.partial(v.object({ id: v.string() })),
                    v.pipe(
                      v.pipe(
                        v.object({
                          address: v.optional(
                            v.pipe(v.string(), v.description("Registrant's address.")),
                          ),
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
                  ]),
                ),
                v.description('List of Registrant objects'),
              ),
            }),
          ),
        ]),
        v.description('List of Recording Registration'),
      ),
      v.description('List of meeting recording registrant'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMeetingsMeetingIdRecordingsRegistrants = os
  .route({
    method: 'POST',
    path: '/meetings/{meetingId}/recordings/registrants',
    tags: ['Cloud Recording'],
    summary: 'Create a recording registrant',
    description:
      'Cloud Recordings of past Zoom Meetings can be made [on-demand](https://support.zoom.us/hc/en-us/articles/360000488283-On-demand-Recordings). Users should be [registered](https://marketplace.zoom.us/docs/api-reference/zoom-api/cloud-recording/meetingrecordingregistrantcreate) to view these recordings.\n\nUse this API to register a user to gain access to **On-demand Cloud Recordings** of a past meeting.<br>\n**Scopes:** `recording:write:admin`, `recording:write`.<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n',
    successStatus: 201,
    successDescription: '**HTTP Status Code:** `201` <br>\nRegistration submitted.',
  })
  .input(
    v.object({
      meetingId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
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
        registrant_id: v.pipe(v.string(), v.description('Registrant ID')),
        share_url: v.pipe(
          v.string(),
          v.description(
            'Share URL for the on-demand recording. This includes the “tk” token for the registrant. This is similar to the token that Zoom returns in the URL response to join a registered meeting, for example: `url?tk=xxxx`. Except while the meeting registration token can be used to join the meeting, this token can only be used to watch the recording.',
          ),
        ),
        topic: v.pipe(v.string(), v.description('Meeting Topic')),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeetingsMeetingIdRecordingsRegistrantsQuestions = os
  .route({
    method: 'GET',
    path: '/meetings/{meetingId}/recordings/registrants/questions',
    tags: ['Cloud Recording'],
    summary: 'Get registration questions',
    description:
      'For [on-demand](https://support.zoom.us/hc/en-us/articles/360000488283-On-demand-Recordings) meeting recordings, you can include fields with questions that will be shown to registrants when they register to view the recording.\n\nUse this API to retrieve a list of questions that are displayed for users to complete when registering to view the recording of a specific meeting.<br>\n**Scopes:** `recording:read:admin`, `recording:read`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n',
    successDescription:
      '**HTTP Status Code:** `200`<br>\nRecording Registrant Question object returned.',
  })
  .input(v.object({ meetingId: v.string() }))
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
                      'Answer choices for the question. Can not be used with Short answer type.',
                    ),
                  ),
                  required: v.pipe(
                    v.boolean(),
                    v.description(
                      'State whether registrants are required to answer custom questions or not.',
                    ),
                  ),
                  title: v.pipe(v.string(), v.description('Title of the question.')),
                  type: v.pipe(
                    v.picklist(['short', 'single', 'multiple']),
                    v.description('The type of registration question and answers.'),
                  ),
                }),
              ),
            ),
            v.description('Array of Registrant Custom Questions'),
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
                    v.description('Field name.'),
                  ),
                  required: v.pipe(
                    v.boolean(),
                    v.description(
                      'State whether the field is required to be answered by the registrant or not.',
                    ),
                  ),
                }),
              ),
            ),
            v.description('Array of Registrant Questions'),
          ),
        }),
      ),
      v.description('Recording Registrant Questions'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMeetingsMeetingIdRecordingsRegistrantsQuestions = os
  .route({
    method: 'PATCH',
    path: '/meetings/{meetingId}/recordings/registrants/questions',
    tags: ['Cloud Recording'],
    summary: 'Update registration questions',
    description:
      'For [on-demand](https://support.zoom.us/hc/en-us/articles/360000488283-On-demand-Recordings) meeting recordings, you can include fields with questions that will be shown to registrants when they register to view the recording.\n\nUse this API to update registration questions that are to be answered by users while registering to view a recording.<br>\n**Scopes:** `recording:write:admin`, `recording:write`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n',
    successStatus: 204,
    successDescription: '**HTTP Status Code:** `200`<br>\nRecording Registrant Questions Updated',
  })
  .input(v.object({ meetingId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMeetingsMeetingIdRecordingsRegistrantsStatus = os
  .route({
    method: 'PUT',
    path: '/meetings/{meetingId}/recordings/registrants/status',
    tags: ['Cloud Recording'],
    summary: "Update registrant's status",
    description:
      "A registrant can either be approved or denied from viewing the [on-demand](https://support.zoom.us/hc/en-us/articles/360000488283-On-demand-Recordings) recording. \nUse this API to update a registrant's status.\n\n**Scopes:** `recording:write:admin`, `recording:write`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n",
    successStatus: 204,
    successDescription: '**HTTP Status Code:** `204`<br>\nRegistrant status updated.',
  })
  .input(
    v.object({
      meetingId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      action: v.picklist(['approve', 'deny']),
      registrants: v.optional(
        v.pipe(
          v.array(v.partial(v.object({ id: v.string() }))),
          v.description('List of registrants'),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeetingsMeetingIdRecordingsSettings = os
  .route({
    method: 'GET',
    path: '/meetings/{meetingId}/recordings/settings',
    tags: ['Cloud Recording'],
    summary: 'Get meeting recording settings',
    description:
      "Retrieve settings applied to a meeting's [Cloud Recording](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-Recording).<br><br>\n**Scopes**: `recording:read:admin` `recording:read`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light` <br>",
    successDescription: '**HTTP Status Code:** `200` <br>\nMeeting recording settings returned',
  })
  .input(v.object({ meetingId: v.string() }))
  .output(
    v.partial(
      v.object({
        approval_type: v.pipe(
          v.union([v.literal(0), v.literal(1), v.literal(2)]),
          v.description(
            'Approval type for the registration.<br>\n`0`- Automatically approve the registration when a user registers.<br>\n`1` - Manually approve or deny the registration of a user.<br>\n`2` - No registration required to view the recording.',
          ),
        ),
        authentication_domains: v.pipe(v.string(), v.description('Authentication domains.')),
        authentication_option: v.pipe(v.string(), v.description('Authentication Options.')),
        on_demand: v.pipe(
          v.boolean(),
          v.description('Determine whether registration  isrequired to view the recording.'),
        ),
        password: v.pipe(
          v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(10)),
          v.description(
            'Enable password protection for the recording by setting a password. The password must have a minimum of **eight** characters with a mix of numbers, letters and special characters.<br><br>\n**Note:** If the account owner or the admin has set minimum password strength requirements for recordings via Account Settings, the password value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
          ),
        ),
        recording_authentication: v.pipe(
          v.boolean(),
          v.description('Only authenticated users can view.'),
        ),
        send_email_to_host: v.pipe(
          v.boolean(),
          v.description(
            'Send an email to host when someone registers to view the recording. This applies for On-demand recordings only.',
          ),
        ),
        share_recording: v.pipe(
          v.picklist(['publicly', 'internally', 'none']),
          v.description('Determine how the meeting recording is shared.'),
        ),
        show_social_share_buttons: v.pipe(
          v.boolean(),
          v.description(
            'Show social share buttons on registration page. This applies for On-demand recordings only.',
          ),
        ),
        topic: v.pipe(v.string(), v.description('Name of the recording.')),
        viewer_download: v.pipe(
          v.boolean(),
          v.description('Determine whether a viewer can download the recording file or not.'),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMeetingsMeetingIdRecordingsSettings = os
  .route({
    method: 'PATCH',
    path: '/meetings/{meetingId}/recordings/settings',
    tags: ['Cloud Recording'],
    summary: 'Update meeting recording settings',
    description:
      "Update settings applied to a meeting's [Cloud Recording](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-Recording)<br><br>\n**Scopes**: `recording:write:admin` `recording:write`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light` <br>",
    successStatus: 204,
    successDescription: "**HTTP Status Code:** `204` <br>\nMeeting recording setting's updated",
  })
  .input(
    v.object({
      meetingId: v.string(),
      approval_type: v.optional(
        v.pipe(
          v.union([v.literal(0), v.literal(1), v.literal(2)]),
          v.description(
            'Approval type for the registration.<br>\n`0`- Automatically approve the registration when a user registers.<br>\n`1` - Manually approve or deny the registration of a user.<br>\n`2` - No registration required to view the recording.',
          ),
        ),
      ),
      authentication_domains: v.optional(
        v.pipe(v.string(), v.description('Authentication domains.')),
      ),
      authentication_option: v.optional(
        v.pipe(v.string(), v.description('Authentication Options.')),
      ),
      on_demand: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Determine whether registration  isrequired to view the recording.'),
        ),
      ),
      password: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(10)),
          v.description(
            'Enable password protection for the recording by setting a password. The password must have a minimum of **eight** characters with a mix of numbers, letters and special characters.<br><br>\n**Note:** If the account owner or the admin has set minimum password strength requirements for recordings via Account Settings, the password value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
          ),
        ),
      ),
      recording_authentication: v.optional(
        v.pipe(v.boolean(), v.description('Only authenticated users can view.')),
      ),
      send_email_to_host: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Send an email to host when someone registers to view the recording. This applies for On-demand recordings only.',
          ),
        ),
      ),
      share_recording: v.optional(
        v.pipe(
          v.picklist(['publicly', 'internally', 'none']),
          v.description('Determine how the meeting recording is shared.'),
        ),
      ),
      show_social_share_buttons: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Show social share buttons on registration page. This applies for On-demand recordings only.',
          ),
        ),
      ),
      topic: v.optional(v.pipe(v.string(), v.description('Name of the recording.'))),
      viewer_download: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Determine whether a viewer can download the recording file or not.'),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMeetingsMeetingIdRecordingsStatus = os
  .route({
    method: 'PUT',
    path: '/meetings/{meetingId}/recordings/status',
    tags: ['Cloud Recording'],
    summary: 'Recover meeting recordings',
    description:
      'Zoom allows users to recover recordings from trash for up to 30 days from the deletion date. Use this API to recover all deleted [Cloud Recordings](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-Recording) of a specific meeting.<br><br>\n**Scopes**: `recording:write:admin` `recording:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisites**:<br>\n* A Pro user with Cloud Recording enabled.',
    successDescription: '**Error Code:** `200`<br>\nYou do not have the right permissions.',
  })
  .input(v.object({ meetingId: v.string(), action: v.optional(v.literal('recover')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMeetingsMeetingIdRecordingsRecordingId = os
  .route({
    method: 'DELETE',
    path: '/meetings/{meetingId}/recordings/{recordingId}',
    tags: ['Cloud Recording'],
    summary: 'Delete a meeting recording file',
    description:
      'Delete a sprecific recording file from a meeting.<br><br>\n**Scopes**: `recording:write:admin` `recording:write`<br>\n <br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
    successDescription: '**Error Code:** `200`<br>\nYou do not have the right permissions.',
  })
  .input(
    v.object({
      meetingId: v.string(),
      recordingId: v.string(),
      action: v.optional(v.optional(v.picklist(['trash', 'delete']), 'trash')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMeetingsMeetingIdRecordingsRecordingIdStatus = os
  .route({
    method: 'PUT',
    path: '/meetings/{meetingId}/recordings/{recordingId}/status',
    tags: ['Cloud Recording'],
    summary: 'Recover a single recording',
    description:
      'Zoom allows users to recover recordings from trash for up to 30 days from the deletion date. Use this API to recover a single recording file from the meeting.<br>\n**Scopes:** `recording:write:admin` `recording:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n',
    successStatus: 204,
    successDescription: '**HTTP Status Code:** `204` <br> Meeting recording recovered.\n\n',
  })
  .input(
    v.object({
      meetingId: v.string(),
      recordingId: v.string(),
      action: v.optional(v.literal('recover')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeetingsMeetingIdRegistrants = os
  .route({
    method: 'GET',
    path: '/meetings/{meetingId}/registrants',
    tags: ['Meetings'],
    summary: 'List meeting registrants',
    description:
      'A host or a user with admin permission can require [registration for a Zoom meeting](https://support.zoom.us/hc/en-us/articles/211579443-Registration-for-Meetings). Use this API to list users that have registered for a meeting.<br><br>\n**Scopes**: `meeting:read:admin` `meeting:read`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
    successDescription:
      '**HTTP Status Code:** `200`<br>\nSuccessfully listedd meeting registrants.',
  })
  .input(
    v.object({
      meetingId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      occurrence_id: v.optional(v.string()),
      status: v.optional(v.optional(v.picklist(['pending', 'approved', 'denied']), 'approved')),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 300 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(300),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
      page_number: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMeetingsMeetingIdRegistrants = os
  .route({
    method: 'POST',
    path: '/meetings/{meetingId}/registrants',
    tags: ['Meetings'],
    summary: 'Add meeting registrant',
    description:
      'Register a participant for a meeting.<br><br> Note that there is a maximum limit of 4999 registrants per meeting and users will see an error if the capacity has reached.\n\n**Prerequisite:**<br>\n* Host user type must be "Licensed".\n\n**Scopes:** `meeting:write:admin` `meeting:write`\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
    successStatus: 201,
    successDescription: '**HTTP Status Code:** `201`<br>\nRegistration created.',
  })
  .input(
    v.object({
      meetingId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      occurrence_ids: v.optional(v.string()),
    }),
  )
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
        join_url: v.pipe(
          v.string(),
          v.description(
            'Unique URL for this registrant to join the meeting. This URL should only be shared with the registrant for whom the API request was made.\nIf the meeting was [created](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meetingcreate) with manual approval type (`approval_type`: 1), the join URL will not be returned in the response.',
          ),
        ),
        registrant_id: v.pipe(v.string(), v.description('Unique identifier of the registrant.')),
        start_time: v.pipe(v.string(), v.description('The start time for the meeting.')),
        topic: v.pipe(v.string(), v.description('Topic of the meeting.')),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeetingsMeetingIdRegistrantsQuestions = os
  .route({
    method: 'GET',
    path: '/meetings/{meetingId}/registrants/questions',
    tags: ['Meetings'],
    summary: 'List registration questions ',
    description:
      'List registration questions that will be displayed to users while [registering for a meeting](https://support.zoom.us/hc/en-us/articles/211579443-Registration-for-Meetings).<br>\n\n**Scopes:** `meeting:read`, `meeting:read:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n',
    successDescription:
      '**HTTP Status Code:** `200`<br>\nMeeting Registrant Question object returned',
  })
  .input(
    v.object({
      meetingId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
                      'Answer choices for the question. Can not be used for `short` question type as this type of question requires registrants to type out the answer.',
                    ),
                  ),
                  required: v.pipe(
                    v.boolean(),
                    v.description(
                      'Indicates whether or not the custom question is required to be answered by participants or not.',
                    ),
                  ),
                  title: v.pipe(v.string(), v.description('Title of the custom question.')),
                  type: v.pipe(
                    v.picklist(['short', 'single']),
                    v.description('Type of the question being asked.'),
                  ),
                }),
              ),
            ),
            v.description('Array of Registrant Custom Questions'),
          ),
          questions: v.pipe(
            v.array(
              v.partial(
                v.object({
                  field_name: v.pipe(
                    v.picklist([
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
                    v.description('Field name of the question.'),
                  ),
                  required: v.pipe(
                    v.boolean(),
                    v.description(
                      'Indicates whether or not the displayed fields are required to be filled out by registrants.',
                    ),
                  ),
                }),
              ),
            ),
            v.description('Array of Registrant Questions'),
          ),
        }),
      ),
      v.description('Meeting Registrant Questions'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMeetingsMeetingIdRegistrantsQuestions = os
  .route({
    method: 'PATCH',
    path: '/meetings/{meetingId}/registrants/questions',
    tags: ['Meetings'],
    summary: 'Update registration questions',
    description:
      'Update registration questions that will be displayed to users while [registering for a meeting](https://support.zoom.us/hc/en-us/articles/211579443-Registration-for-Meetings).<br><br>\n**Scopes:** `meeting:write`, `meeting:write:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n \n\n',
    successStatus: 204,
    successDescription: '**HTTP Status Code:** `204`<br>\nMeeting Registrant Questions Updated',
  })
  .input(
    v.object({
      meetingId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMeetingsMeetingIdRegistrantsStatus = os
  .route({
    method: 'PUT',
    path: '/meetings/{meetingId}/registrants/status',
    tags: ['Meetings'],
    summary: "Update registrant's status",
    description:
      "Update a meeting registrant's status by either approving, cancelling or denying a registrant from joining the meeting.<br><br>\n**Scopes:** `meeting:write:admin` `meeting:write`\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`",
    successStatus: 204,
    successDescription: '**HTTP Status Code:** `204`<br>\nRegistrant status updated.',
  })
  .input(
    v.object({
      meetingId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      occurrence_id: v.optional(v.string()),
      action: v.pipe(
        v.picklist(['approve', 'cancel', 'deny']),
        v.description(
          "Registrant Status:<br>`approve` - Approve registrant.<br>`cancel` - Cancel previously approved registrant's registration.<br>`deny` - Deny registrant.",
        ),
      ),
      registrants: v.optional(
        v.pipe(
          v.array(v.partial(v.object({ email: v.string(), id: v.string() }))),
          v.description('List of registrants.'),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMeetingsMeetingIdRegistrantsRegistrantId = os
  .route({
    method: 'DELETE',
    path: '/meetings/{meetingId}/registrants/{registrantId}',
    tags: ['Meetings'],
    summary: 'Delete a meeting registrant',
    description:
      'Delete a meeting registrant.<br><br>\n**Scopes**: `meeting:write:admin` `meeting:write`<br>\n <br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
    successStatus: 204,
    successDescription: '**HTTP status code:** `204` <br>\nOK',
  })
  .input(
    v.object({
      meetingId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      registrantId: v.string(),
      occurrence_id: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMeetingsMeetingIdStatus = os
  .route({
    method: 'PUT',
    path: '/meetings/{meetingId}/status',
    tags: ['Meetings'],
    summary: 'Update meeting status',
    description:
      'Update the status of a meeting.<br><br>\n**Scopes:** `meeting:write:admin` `meeting:write`\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
    successStatus: 204,
    successDescription: '**HTTP Status Code:** `204`<br>\nMeeting updated.',
  })
  .input(
    v.object({
      meetingId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      action: v.optional(
        v.pipe(
          v.picklist(['end', 'recover']),
          v.description(
            '`end` - End a meeting.<br>\n`recover` - [Recover](https://support.zoom.us/hc/en-us/articles/360038297111-Recover-a-deleted-meeting) a deleted meeting.\n',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
