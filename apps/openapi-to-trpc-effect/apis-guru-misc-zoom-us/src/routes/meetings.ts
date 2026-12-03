import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'

const t = initTRPC.create()

export const meetingsRouter = t.router({
  getMeetingsMeetingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.Union([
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
            assistant_id: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Unique identifier of the scheduler who scheduled this meeting on behalf of the host. This field is only returned if you used "schedule_for" option in the [Create a Meeting API request](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meetingcreate).',
              }),
            ),
            host_email: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              ).annotate({ description: 'Email address of the meeting host.' }),
            ),
            host_id: Schema.optionalKey(
              Schema.String.annotate({
                description: 'ID of the user who is set as host of meeting.',
              }),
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
                    '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
                }),
            ),
            uuid: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "Unique meeting ID. Each meeting instance will generate its own Meeting UUID (i.e., after a meeting ends, a new UUID will be generated for the next instance of the meeting). You can retrieve a list of UUIDs from past meeting instances using [this API](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/pastmeetings) . Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.\n",
              }),
            ),
          }).fields,
          ...Schema.Struct({
            agenda: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 2000, {
                  expected: 'a string of at most 2000 characters',
                }),
              ).annotate({ description: 'Meeting description' }),
            ),
            created_at: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'Time of creation. ' }),
            ),
            duration: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Meeting duration.' }),
            ),
            encrypted_password: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Encrypted passcode for third party endpoints (H323/SIP).',
              }),
            ),
            h323_password: Schema.optionalKey(
              Schema.String.annotate({ description: 'H.323/SIP room system passcode.' }),
            ),
            join_url: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'URL for participants to join the meeting. This URL should only be shared with users that you would like to invite for the meeting.',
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
              Schema.String.annotate({ description: 'Meeting passcode.' }),
            ),
            pmi: Schema.optionalKey(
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
                    'Personal Meeting Id. Only used for scheduled meetings and recurring meetings with no fixed time.',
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
              allow_multiple_devices: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
                }),
              ),
              alternative_hosts: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
                }),
              ),
              alternative_hosts_email_notification: Schema.Boolean.pipe(
                Schema.withDecodingDefault(Effect.succeed(true)),
              ).annotate({
                description:
                  'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
              }),
              approval_type: Schema.Literals([0, 1, 2])
                .pipe(Schema.withDecodingDefault(Effect.succeed(2)))
                .annotate({
                  description:
                    'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                }),
              approved_or_denied_countries_or_regions: Schema.optionalKey(
                Schema.Struct({
                  approved_list: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description:
                        'List of countries/regions from where participants can join this meeting. ',
                    }),
                  ),
                  denied_list: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description:
                        'List of countries/regions from where participants can not join this meeting. ',
                    }),
                  ),
                  enable: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
                    }),
                  ),
                  method: Schema.optionalKey(
                    Schema.Literals(['approve', 'deny']).annotate({
                      description:
                        'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
                    }),
                  ),
                }).annotate({
                  description:
                    'Approve or block users from specific regions/countries from joining this meeting. \n',
                }),
              ),
              audio: Schema.Literals(['both', 'telephony', 'voip'])
                .pipe(Schema.withDecodingDefault(Effect.succeed('both')))
                .annotate({
                  description:
                    'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
                }),
              authentication_domains: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
                }),
              ),
              authentication_exception: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    email: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                      ).annotate({ description: 'Email address of the participant.' }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Name of the participant.' }),
                    ),
                  }),
                ).annotate({
                  description:
                    'The participants added here will receive unique meeting invite links and bypass authentication.',
                }),
              ),
              authentication_name: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
                }),
              ),
              authentication_option: Schema.optionalKey(
                Schema.String.annotate({ description: 'Meeting authentication option id.' }),
              ),
              auto_recording: Schema.Literals(['local', 'cloud', 'none'])
                .pipe(Schema.withDecodingDefault(Effect.succeed('none')))
                .annotate({
                  description:
                    'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                }),
              breakout_room: Schema.optionalKey(
                Schema.Struct({
                  enable: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
                    }),
                  ),
                  rooms: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        name: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Name of the breakout room.' }),
                        ),
                        participants: Schema.optionalKey(
                          Schema.Array(Schema.String).annotate({
                            description:
                              'Email addresses of the participants who are to be assigned to the breakout room.',
                          }),
                        ),
                      }),
                    ).annotate({ description: 'Create room(s).' }),
                  ),
                }).annotate({
                  description:
                    'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
                }),
              ),
              close_registration: Schema.Boolean.pipe(
                Schema.withDecodingDefault(Effect.succeed(false)),
              ).annotate({ description: 'Close registration after event date' }),
              cn_meeting: Schema.Boolean.pipe(
                Schema.withDecodingDefault(Effect.succeed(false)),
              ).annotate({ description: 'Host meeting in China.' }),
              contact_email: Schema.optionalKey(
                Schema.String.annotate({ description: 'Contact email for registration' }),
              ),
              contact_name: Schema.optionalKey(
                Schema.String.annotate({ description: 'Contact name for registration' }),
              ),
              custom_keys: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    key: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 64, {
                          expected: 'a string of at most 64 characters',
                        }),
                      ).annotate({ description: 'Custom key associated with the user.' }),
                    ),
                    value: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 256, {
                          expected: 'a string of at most 256 characters',
                        }),
                      ).annotate({
                        description: 'Value of the custom key associated with the user.',
                      }),
                    ),
                  }),
                )
                  .check(Schema.isMaxLength(10))
                  .annotate({ description: 'Custom keys and values assigned to the meeting.' }),
              ),
              encryption_type: Schema.optionalKey(
                Schema.Literals(['enhanced_encryption', 'e2ee']).annotate({
                  description:
                    'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                }),
              ),
              enforce_login: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
                }),
              ),
              enforce_login_domains: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
                }),
              ),
              global_dial_in_countries: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'List of global dial-in countries',
                }),
              ),
              global_dial_in_numbers: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    city: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'City of the number, if any. For example, Chicago.',
                      }),
                    ),
                    country: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Country code. For example, BR.' }),
                    ),
                    country_name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Full name of country. For example, Brazil.',
                      }),
                    ),
                    number: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Phone number. For example, +1 2332357613.',
                      }),
                    ),
                    type: Schema.optionalKey(
                      Schema.Literals(['toll', 'tollfree']).annotate({
                        description: 'Type of number. ',
                      }),
                    ),
                  }),
                ).annotate({ description: 'Global Dial-in Countries/Regions' }),
              ),
              host_video: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Start video when the host joins the meeting.',
                }),
              ),
              in_meeting: Schema.Boolean.pipe(
                Schema.withDecodingDefault(Effect.succeed(false)),
              ).annotate({ description: 'Host meeting in India.' }),
              jbh_time: Schema.optionalKey(
                Schema.Literals([0, 5, 10]).annotate({
                  description:
                    'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
                }),
              ),
              join_before_host: Schema.Boolean.pipe(
                Schema.withDecodingDefault(Effect.succeed(false)),
              ).annotate({
                description:
                  'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
              }),
              language_interpretation: Schema.optionalKey(
                Schema.Struct({
                  enable: Schema.optionalKey(Schema.Boolean),
                  interpreters: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        email: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                          ).annotate({ description: 'Email address of the interpreter.' }),
                        ),
                        languages: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                          }),
                        ),
                      }),
                    ).annotate({ description: 'Information associated with the interpreter.' }),
                  ),
                }),
              ),
              meeting_authentication: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: '`true`- Only authenticated users can join meetings.',
                }),
              ),
              mute_upon_entry: Schema.Boolean.pipe(
                Schema.withDecodingDefault(Effect.succeed(false)),
              ).annotate({ description: 'Mute participants upon entry.' }),
              participant_video: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Start video when participants join the meeting.',
                }),
              ),
              registrants_confirmation_email: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Send confirmation email to registrants upon successful registration.',
                }),
              ),
              registrants_email_notification: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                }),
              ),
              registration_type: Schema.Literals([1, 2, 3])
                .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
                .annotate({
                  description:
                    'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
                }),
              show_share_button: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
                }),
              ),
              use_pmi: Schema.Boolean.pipe(
                Schema.withDecodingDefault(Effect.succeed(false)),
              ).annotate({
                description:
                  'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
              }),
              waiting_room: Schema.Boolean.pipe(
                Schema.withDecodingDefault(Effect.succeed(false)),
              ).annotate({ description: 'Enable waiting room' }),
              watermark: Schema.Boolean.pipe(
                Schema.withDecodingDefault(Effect.succeed(false)),
              ).annotate({ description: 'Add watermark when viewing a shared screen.' }),
            }).annotate({ description: 'Meeting settings.' }),
            start_time: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  'Meeting start time in GMT/UTC. Start time will not be returned if the meeting is an **instant** meeting. \n',
              }),
            ),
            start_url: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  '<br><aside>The <code>start_url</code> of a Meeting is a URL using which a host or an alternative host can start the Meeting. \n\nThe expiration time for the <code>start_url</code> field listed in the response of [Create a Meeting API](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meetingcreate) is two hours for all regular users. \n\t\nFor users created using the <code>custCreate</code> option via the [Create Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usercreate) API, the expiration time of the <code>start_url</code> field is 90 days.\n\t\nFor security reasons, to retrieve the updated value for the <code>start_url</code> field programmatically (after the expiry time), you must call the [Retrieve a Meeting API](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meeting) and refer to the value of the <code>start_url</code> field in the response.</aside><br>This URL should only be used by the host of the meeting and **should not be shared with anyone other than the host** of the meeting as anyone with this URL will be able to login to the Zoom Client as the host of the meeting.',
              }),
            ),
            status: Schema.optionalKey(
              Schema.Literals(['waiting', 'started']).annotate({ description: 'Meeting status' }),
            ),
            timezone: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Timezone to format the meeting start time on the .',
              }),
            ),
            topic: Schema.optionalKey(Schema.String.annotate({ description: 'Meeting topic.' })),
            tracking_fields: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  field: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Label of the tracking field.' }),
                  ),
                  value: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Value for the field.' }),
                  ),
                  visible: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Indicates whether the [tracking field](https://support.zoom.us/hc/en-us/articles/115000293426-Scheduling-Tracking-Fields) is visible in the meeting scheduling options in the Zoom Web Portal or not.\n\n`true`: Tracking field is visible. <br>\n\n`false`: Tracking field is not visible to the users when they look at the meeting details in the Zoom Web Portal but the field was used while scheduling this meeting via API. An invisible tracking field can be used by users while scheduling meetings via API only. ',
                    }),
                  ),
                }),
              ).annotate({ description: 'Tracking fields' }),
            ),
            type: Schema.Literals([1, 2, 3, 8])
              .pipe(Schema.withDecodingDefault(Effect.succeed(2)))
              .annotate({
                description:
                  'Meeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`4` - PMI Meeting<br>\n`8` - Recurring meeting with a fixed time.',
              }),
          }).annotate({ description: 'Meeting object.' }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMeetingsMeetingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.Union([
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
          schedule_for_reminder: Schema.optionalKey(Schema.Boolean),
          cancel_meeting_reminder: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMeetingsMeetingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.Union([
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
            ...Schema.Struct({
              schedule_for: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Email or userId if you want to schedule meeting for another user.',
                }),
              ),
            }).fields,
            ...Schema.Struct({
              agenda: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 2000, {
                    expected: 'a string of at most 2000 characters',
                  }),
                ).annotate({ description: 'Meeting description.' }),
              ),
              duration: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Meeting duration (minutes). Used for scheduled meetings only.',
                }),
              ),
              password: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 10, {
                    expected: 'a string of at most 10 characters',
                  }),
                ).annotate({
                  description:
                    'Meeting passcode. Passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ *] and can have a maximum of 10 characters.\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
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
                      description:
                        'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
                    }),
                  ),
                  alternative_hosts: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
                    }),
                  ),
                  alternative_hosts_email_notification: Schema.Boolean.pipe(
                    Schema.withDecodingDefault(Effect.succeed(true)),
                  ).annotate({
                    description:
                      'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
                  }),
                  approval_type: Schema.Literals([0, 1, 2])
                    .pipe(Schema.withDecodingDefault(Effect.succeed(2)))
                    .annotate({
                      description:
                        'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                    }),
                  approved_or_denied_countries_or_regions: Schema.optionalKey(
                    Schema.Struct({
                      approved_list: Schema.optionalKey(
                        Schema.Array(Schema.String).annotate({
                          description:
                            'List of countries/regions from where participants can join this meeting. ',
                        }),
                      ),
                      denied_list: Schema.optionalKey(
                        Schema.Array(Schema.String).annotate({
                          description:
                            'List of countries/regions from where participants can not join this meeting. ',
                        }),
                      ),
                      enable: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
                        }),
                      ),
                      method: Schema.optionalKey(
                        Schema.Literals(['approve', 'deny']).annotate({
                          description:
                            'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
                        }),
                      ),
                    }).annotate({
                      description:
                        'Approve or block users from specific regions/countries from joining this meeting. \n',
                    }),
                  ),
                  audio: Schema.Literals(['both', 'telephony', 'voip'])
                    .pipe(Schema.withDecodingDefault(Effect.succeed('both')))
                    .annotate({
                      description:
                        'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
                    }),
                  authentication_domains: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
                    }),
                  ),
                  authentication_exception: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        email: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                          ).annotate({ description: 'Email address of the participant.' }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Name of the participant.' }),
                        ),
                      }),
                    ).annotate({
                      description:
                        'The participants added here will receive unique meeting invite links and bypass authentication.',
                    }),
                  ),
                  authentication_name: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
                    }),
                  ),
                  authentication_option: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Meeting authentication option id.' }),
                  ),
                  auto_recording: Schema.Literals(['local', 'cloud', 'none'])
                    .pipe(Schema.withDecodingDefault(Effect.succeed('none')))
                    .annotate({
                      description:
                        'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                    }),
                  breakout_room: Schema.optionalKey(
                    Schema.Struct({
                      enable: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
                        }),
                      ),
                      rooms: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            name: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Name of the breakout room.' }),
                            ),
                            participants: Schema.optionalKey(
                              Schema.Array(Schema.String).annotate({
                                description:
                                  'Email addresses of the participants who are to be assigned to the breakout room.',
                              }),
                            ),
                          }),
                        ).annotate({ description: 'Create room(s).' }),
                      ),
                    }).annotate({
                      description:
                        'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
                    }),
                  ),
                  close_registration: Schema.Boolean.pipe(
                    Schema.withDecodingDefault(Effect.succeed(false)),
                  ).annotate({ description: 'Close registration after event date' }),
                  cn_meeting: Schema.Boolean.pipe(
                    Schema.withDecodingDefault(Effect.succeed(false)),
                  ).annotate({ description: 'Host meeting in China.' }),
                  contact_email: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Contact email for registration' }),
                  ),
                  contact_name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Contact name for registration' }),
                  ),
                  custom_keys: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        key: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 64, {
                              expected: 'a string of at most 64 characters',
                            }),
                          ).annotate({ description: 'Custom key associated with the user.' }),
                        ),
                        value: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 256, {
                              expected: 'a string of at most 256 characters',
                            }),
                          ).annotate({
                            description: 'Value of the custom key associated with the user.',
                          }),
                        ),
                      }),
                    )
                      .check(Schema.isMaxLength(10))
                      .annotate({ description: 'Custom keys and values assigned to the meeting.' }),
                  ),
                  encryption_type: Schema.optionalKey(
                    Schema.Literals(['enhanced_encryption', 'e2ee']).annotate({
                      description:
                        'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                    }),
                  ),
                  enforce_login: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
                    }),
                  ),
                  enforce_login_domains: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
                    }),
                  ),
                  global_dial_in_countries: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description: 'List of global dial-in countries',
                    }),
                  ),
                  global_dial_in_numbers: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        city: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'City of the number, if any. For example, Chicago.',
                          }),
                        ),
                        country: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Country code. For example, BR.' }),
                        ),
                        country_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Full name of country. For example, Brazil.',
                          }),
                        ),
                        number: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Phone number. For example, +1 2332357613.',
                          }),
                        ),
                        type: Schema.optionalKey(
                          Schema.Literals(['toll', 'tollfree']).annotate({
                            description: 'Type of number. ',
                          }),
                        ),
                      }),
                    ).annotate({ description: 'Global Dial-in Countries/Regions' }),
                  ),
                  host_video: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Start video when the host joins the meeting.',
                    }),
                  ),
                  in_meeting: Schema.Boolean.pipe(
                    Schema.withDecodingDefault(Effect.succeed(false)),
                  ).annotate({ description: 'Host meeting in India.' }),
                  jbh_time: Schema.optionalKey(
                    Schema.Literals([0, 5, 10]).annotate({
                      description:
                        'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
                    }),
                  ),
                  join_before_host: Schema.Boolean.pipe(
                    Schema.withDecodingDefault(Effect.succeed(false)),
                  ).annotate({
                    description:
                      'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
                  }),
                  language_interpretation: Schema.optionalKey(
                    Schema.Struct({
                      enable: Schema.optionalKey(Schema.Boolean),
                      interpreters: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            email: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                                ),
                              ).annotate({ description: 'Email address of the interpreter.' }),
                            ),
                            languages: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                              }),
                            ),
                          }),
                        ).annotate({ description: 'Information associated with the interpreter.' }),
                      ),
                    }),
                  ),
                  meeting_authentication: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: '`true`- Only authenticated users can join meetings.',
                    }),
                  ),
                  mute_upon_entry: Schema.Boolean.pipe(
                    Schema.withDecodingDefault(Effect.succeed(false)),
                  ).annotate({ description: 'Mute participants upon entry.' }),
                  participant_video: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Start video when participants join the meeting.',
                    }),
                  ),
                  registrants_confirmation_email: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Send confirmation email to registrants upon successful registration.',
                    }),
                  ),
                  registrants_email_notification: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                    }),
                  ),
                  registration_type: Schema.Literals([1, 2, 3])
                    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
                    .annotate({
                      description:
                        'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
                    }),
                  show_share_button: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
                    }),
                  ),
                  use_pmi: Schema.Boolean.pipe(
                    Schema.withDecodingDefault(Effect.succeed(false)),
                  ).annotate({
                    description:
                      'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
                  }),
                  waiting_room: Schema.Boolean.pipe(
                    Schema.withDecodingDefault(Effect.succeed(false)),
                  ).annotate({ description: 'Enable waiting room' }),
                  watermark: Schema.Boolean.pipe(
                    Schema.withDecodingDefault(Effect.succeed(false)),
                  ).annotate({ description: 'Add watermark when viewing a shared screen.' }),
                }).annotate({ description: 'Meeting settings.' }).fields,
                ...Schema.Struct({
                  registrants_confirmation_email: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Send confirmation Email to Registrants',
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
                    "Meeting start time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss'Z'\", always use GMT time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss\", you should use local time and  specify the time zone. Only used for scheduled meetings and recurring meetings with a fixed time.",
                }),
              ),
              template_id: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Unique identifier of the meeting template. \n\nUse this field if you would like to [schedule the meeting from a meeting template](https://support.zoom.us/hc/en-us/articles/360036559151-Meeting-templates#h_86f06cff-0852-4998-81c5-c83663c176fb). You can retrieve the value of this field by calling the [List meeting templates]() API.',
                }),
              ),
              timezone: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](#timezones) list for supported time zones and their formats.',
                }),
              ),
              topic: Schema.optionalKey(Schema.String.annotate({ description: 'Meeting topic.' })),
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
              type: Schema.Literals([1, 2, 3, 8])
                .pipe(Schema.withDecodingDefault(Effect.succeed(2)))
                .annotate({
                  description:
                    'Meeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with a fixed time.',
                }),
            })
              .annotate({ description: 'Base object for sessions.' })
              .annotate({ description: 'Meeting object' }).fields,
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeetingsMeetingIdBatchPolls: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.String,
          questions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                answers: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description: 'Possible answers for the question.',
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Name of the question.' }),
                ),
                type: Schema.optionalKey(
                  Schema.Literals(['single', 'multiple']).annotate({
                    description:
                      'Question type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                  }),
                ),
              }),
            ),
          ),
          title: Schema.optionalKey(Schema.String.annotate({ description: 'Meeting Poll Title.' })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          polls: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(Schema.String.annotate({ description: 'Meeting Poll ID' })),
                questions: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      answers: Schema.optionalKey(
                        Schema.Array(Schema.String).annotate({
                          description: 'Answers to questons',
                        }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Name of question.' }),
                      ),
                      type: Schema.optionalKey(
                        Schema.Literals(['single', 'multiple']).annotate({
                          description: 'Poll question and answer type.',
                        }),
                      ),
                    }),
                  ),
                ),
                status: Schema.optionalKey(
                  Schema.Literals(['notstart', 'started', 'ended', 'sharing']).annotate({
                    description:
                      'Status of the Meeting Poll:<br>`notstart` - Poll not started<br>`started` - Poll started<br>`ended` - Poll ended<br>`sharing` - Sharing poll results',
                  }),
                ),
                title: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Title for the Poll' }),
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
  getMeetingsMeetingIdInvitation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.Union([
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
          invitation: Schema.optionalKey(
            Schema.String.annotate({ description: 'Meeting invitation.' }),
          ),
        }).annotate({ description: 'Meeting invitation details.' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeetingsMeetingIdLivestream: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ meetingId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Live streaming page URL. This is the URL using which anyone can view the live stream of the meeting.',
            }),
          ),
          stream_key: Schema.optionalKey(Schema.String.annotate({ description: 'Stream Key.' })),
          stream_url: Schema.optionalKey(Schema.String.annotate({ description: 'Stream URL.' })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMeetingsMeetingIdLivestream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.Union([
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
          page_url: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => URL.canParse(input)),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ).annotate({ description: 'The livestream page URL.' }),
          ),
          stream_key: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 512, {
              expected: 'a string of at most 512 characters',
            }),
          ).annotate({ description: 'Stream name and key.' }),
          stream_url: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ).annotate({ description: 'Streaming URL.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMeetingsMeetingIdLivestreamStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.Union([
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
          action: Schema.optionalKey(
            Schema.Literals(['start', 'stop']).annotate({
              description:
                'Update the status of a livestream.\n\nThe value can be one of the following:<br>\n`start`: Start a live stream. <br>\n`stop`: Stop an ongoing live stream.',
            }),
          ),
          settings: Schema.optionalKey(
            Schema.Struct({
              active_speaker_name: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Display the name of the active speaker during a live stream.',
                }),
              ),
              display_name: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 50, {
                    expected: 'a string of at most 50 characters',
                  }),
                ).annotate({ description: 'Display name of the live stream.' }),
              ),
            }).annotate({
              description:
                'Update the settings of a live streaming session. The settings can only be updated for a live stream that has been stopped. You can not update the settings of an ongoing live stream.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeetingsMeetingIdPolls: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.Union([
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
  postMeetingsMeetingIdPolls: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.Union([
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
            id: Schema.optionalKey(Schema.String.annotate({ description: 'Meeting Poll ID' })),
            status: Schema.optionalKey(
              Schema.Literals(['notstart', 'started', 'ended', 'sharing']).annotate({
                description:
                  'Status of the Meeting Poll:<br>`notstart` - Poll not started<br>`started` - Poll started<br>`ended` - Poll ended<br>`sharing` - Sharing poll results',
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
  getMeetingsMeetingIdPollsPollId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.Union([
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
            id: Schema.optionalKey(Schema.String.annotate({ description: 'Meeting Poll ID' })),
            status: Schema.optionalKey(
              Schema.Literals(['notstart', 'started', 'ended', 'sharing']).annotate({
                description:
                  'Status of the Meeting Poll:<br>`notstart` - Poll not started<br>`started` - Poll started<br>`ended` - Poll ended<br>`sharing` - Sharing poll results',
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
  putMeetingsMeetingIdPollsPollId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.Union([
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
  deleteMeetingsMeetingIdPollsPollId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.Union([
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
  getMeetingsMeetingIdRecordings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.String,
          include_fields: Schema.optionalKey(Schema.String),
          ttl: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(604800),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            ...Schema.Struct({
              account_id: Schema.optionalKey(
                Schema.String.annotate({ description: 'Unique Identifier of the user account.' }),
              ),
              duration: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ description: 'Meeting duration.' }),
              ),
              host_id: Schema.optionalKey(
                Schema.String.annotate({ description: 'ID of the user set as host of meeting.' }),
              ),
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Meeting ID - also known as the meeting number.',
                }),
              ),
              recording_count: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Number of recording files returned in the response of this API call.',
                }),
              ),
              start_time: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({ description: 'The time at which the meeting started.' }),
              ),
              topic: Schema.optionalKey(Schema.String.annotate({ description: 'Meeting topic.' })),
              total_size: Schema.optionalKey(
                Schema.String.annotate({ description: 'Total size of the recording.' }),
              ),
              type: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Type of the meeting that was recorded.\n\nMeeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
                }),
              ),
              uuid: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Unique Meeting Identifier. Each instance of the meeting will have its own UUID.',
                }),
              ),
            }).fields,
            ...Schema.Struct({
              recording_files: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    deleted_time: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The time at which recording was deleted. Returned in the response only for trash query.',
                      }),
                    ),
                    download_url: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          "The URL using which the recording file can be downloaded. **To access a private or password protected cloud recording of a user in your account, you can use a [Zoom JWT App Type](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app). Use the generated JWT token as the value of the `access_token` query parameter and include this query parameter at the end of the URL as shown in the example.**  \n<br>\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ JWT Token }}`\n\n**Similarly, if the user has installed your OAuth app that contains recording scope(s), you can also use the user's [OAuth access token](https://marketplace.zoom.us/docs/guides/auth/oauth) to download the Cloud Recording.**<br>\n\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ OAuth Access Token }}`\n\n",
                      }),
                    ),
                    file_size: Schema.optionalKey(
                      Schema.Number.annotate({ description: 'The recording file size.' }),
                    ),
                    file_type: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The recording file type. The value of this field could be one of the following:<br>\n`MP4`: Video file of the recording.<br>`M4A` Audio-only file of the recording.<br>`TIMELINE`: Timestamp file of the recording in JSON file format. To get a timeline file, the "Add a timestamp to the recording" setting must be enabled in the [recording settings](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-recording#h_3f14c3a4-d16b-4a3c-bbe5-ef7d24500048). The time will display in the host\'s timezone, set on their Zoom profile.\n<br> `TRANSCRIPT`: Transcription file of the recording in VTT format.<br> `CHAT`: A TXT file containing in-meeting chat messages that were sent during the meeting.<br>`CC`: File containing closed captions of the recording in VTT file format.<br>`CSV`: File containing polling data in csv format.\n\n<br>\n\nA recording file object with file type of either `CC` or `TIMELINE` **does not have** the following properties:<br>\n\t`id`, `status`, `file_size`, `recording_type`, and `play_url`.',
                      }),
                    ),
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The recording file ID. Included in the response of general query.',
                      }),
                    ),
                    meeting_id: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The meeting ID. ' }),
                    ),
                    play_url: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The URL using which a recording file can be played.',
                      }),
                    ),
                    recording_end: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The recording end time. Response in general query.',
                      }),
                    ),
                    recording_start: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The recording start time.' }),
                    ),
                    recording_type: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The recording type. The value of this field can be one of the following:<br>`shared_screen_with_speaker_view(CC)`<br>`shared_screen_with_speaker_view`<br>`shared_screen_with_gallery_view`<br>`speaker_view`<br>`gallery_view`<br>`shared_screen`<br>`audio_only`<br>`audio_transcript`<br>`chat_file`<br>`active_speaker`<br>`poll`',
                      }),
                    ),
                    status: Schema.optionalKey(
                      Schema.Literal('completed').annotate({
                        description: 'The recording status.',
                      }),
                    ),
                  }).annotate({ description: 'Recording file object.' }),
                ).annotate({ description: 'List of recording file.' }),
              ),
            }).annotate({ description: 'List of recording file.' }).fields,
          }).annotate({ description: 'The recording meeting object.' }).fields,
          ...Schema.Struct({
            download_access_token: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'JWT token for downloading the meeting recording.\n This is only returned if the `include_fields` query parameter contains `download_access_token`.',
              }),
            ),
          }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMeetingsMeetingIdRecordings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.String,
          action: Schema.Literals(['trash', 'delete']).pipe(
            Schema.withDecodingDefault(Effect.succeed('trash')),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeetingsMeetingIdRecordingsRegistrants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.Union([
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
          status: Schema.Literals(['pending', 'approved', 'denied']).pipe(
            Schema.withDecodingDefault(Effect.succeed('approved')),
          ),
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
                  ...Schema.Struct({ id: Schema.optionalKey(Schema.String) }).fields,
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
                }),
              ).annotate({ description: 'List of Registrant objects' }),
            ),
          }).fields,
        })
          .annotate({ description: 'List of Recording Registration' })
          .annotate({ description: 'List of meeting recording registrant' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeetingsMeetingIdRecordingsRegistrants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.Union([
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
            .annotate({ description: ' Registrant.' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
                  '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
              }),
          ),
          registrant_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Registrant ID' }),
          ),
          share_url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Share URL for the on-demand recording. This includes the “tk” token for the registrant. This is similar to the token that Zoom returns in the URL response to join a registered meeting, for example: `url?tk=xxxx`. Except while the meeting registration token can be used to join the meeting, this token can only be used to watch the recording.',
            }),
          ),
          topic: Schema.optionalKey(Schema.String.annotate({ description: 'Meeting Topic' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeetingsMeetingIdRecordingsRegistrantsQuestions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ meetingId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_questions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                answers: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'Answer choices for the question. Can not be used with Short answer type.',
                  }),
                ),
                required: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'State whether registrants are required to answer custom questions or not.',
                  }),
                ),
                title: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Title of the question.' }),
                ),
                type: Schema.optionalKey(
                  Schema.Literals(['short', 'single', 'multiple']).annotate({
                    description: 'The type of registration question and answers.',
                  }),
                ),
              }),
            ).annotate({ description: 'Array of Registrant Custom Questions' }),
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
                  ]).annotate({ description: 'Field name.' }),
                ),
                required: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'State whether the field is required to be answered by the registrant or not.',
                  }),
                ),
              }),
            ).annotate({ description: 'Array of Registrant Questions' }),
          ),
        }).annotate({ description: 'Recording Registrant Questions' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMeetingsMeetingIdRecordingsRegistrantsQuestions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.String,
          body: Schema.Struct({
            custom_questions: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  answers: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description:
                        'Answer choices for the question. Can not be used with Short answer type.',
                    }),
                  ),
                  required: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'State whether registrants are required to answer custom questions or not.',
                    }),
                  ),
                  title: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Title of the question.' }),
                  ),
                  type: Schema.optionalKey(
                    Schema.Literals(['short', 'single', 'multiple']).annotate({
                      description: 'The type of registration question and answers.',
                    }),
                  ),
                }),
              ).annotate({ description: 'Array of Registrant Custom Questions' }),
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
                    ]).annotate({ description: 'Field name.' }),
                  ),
                  required: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'State whether the field is required to be answered by the registrant or not.',
                    }),
                  ),
                }),
              ).annotate({ description: 'Array of Registrant Questions' }),
            ),
          }).annotate({ description: 'Recording Registrant Questions' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMeetingsMeetingIdRecordingsRegistrantsStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.Union([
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
          action: Schema.Literals(['approve', 'deny']),
          registrants: Schema.optionalKey(
            Schema.Array(Schema.Struct({ id: Schema.optionalKey(Schema.String) })).annotate({
              description: 'List of registrants',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeetingsMeetingIdRecordingsSettings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ meetingId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          approval_type: Schema.optionalKey(
            Schema.Literals([0, 1, 2]).annotate({
              description:
                'Approval type for the registration.<br>\n`0`- Automatically approve the registration when a user registers.<br>\n`1` - Manually approve or deny the registration of a user.<br>\n`2` - No registration required to view the recording.',
            }),
          ),
          authentication_domains: Schema.optionalKey(
            Schema.String.annotate({ description: 'Authentication domains.' }),
          ),
          authentication_option: Schema.optionalKey(
            Schema.String.annotate({ description: 'Authentication Options.' }),
          ),
          on_demand: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Determine whether registration  isrequired to view the recording.',
            }),
          ),
          password: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 8, {
                expected: 'a string of at least 8 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 10, {
                expected: 'a string of at most 10 characters',
              }),
            ).annotate({
              description:
                'Enable password protection for the recording by setting a password. The password must have a minimum of **eight** characters with a mix of numbers, letters and special characters.<br><br>\n**Note:** If the account owner or the admin has set minimum password strength requirements for recordings via Account Settings, the password value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
            }),
          ),
          recording_authentication: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Only authenticated users can view.' }),
          ),
          send_email_to_host: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Send an email to host when someone registers to view the recording. This applies for On-demand recordings only.',
            }),
          ),
          share_recording: Schema.optionalKey(
            Schema.Literals(['publicly', 'internally', 'none']).annotate({
              description: 'Determine how the meeting recording is shared.',
            }),
          ),
          show_social_share_buttons: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Show social share buttons on registration page. This applies for On-demand recordings only.',
            }),
          ),
          topic: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the recording.' }),
          ),
          viewer_download: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Determine whether a viewer can download the recording file or not.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMeetingsMeetingIdRecordingsSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.String,
          approval_type: Schema.optionalKey(
            Schema.Literals([0, 1, 2]).annotate({
              description:
                'Approval type for the registration.<br>\n`0`- Automatically approve the registration when a user registers.<br>\n`1` - Manually approve or deny the registration of a user.<br>\n`2` - No registration required to view the recording.',
            }),
          ),
          authentication_domains: Schema.optionalKey(
            Schema.String.annotate({ description: 'Authentication domains.' }),
          ),
          authentication_option: Schema.optionalKey(
            Schema.String.annotate({ description: 'Authentication Options.' }),
          ),
          on_demand: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Determine whether registration  isrequired to view the recording.',
            }),
          ),
          password: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 8, {
                expected: 'a string of at least 8 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 10, {
                expected: 'a string of at most 10 characters',
              }),
            ).annotate({
              description:
                'Enable password protection for the recording by setting a password. The password must have a minimum of **eight** characters with a mix of numbers, letters and special characters.<br><br>\n**Note:** If the account owner or the admin has set minimum password strength requirements for recordings via Account Settings, the password value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
            }),
          ),
          recording_authentication: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Only authenticated users can view.' }),
          ),
          send_email_to_host: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Send an email to host when someone registers to view the recording. This applies for On-demand recordings only.',
            }),
          ),
          share_recording: Schema.optionalKey(
            Schema.Literals(['publicly', 'internally', 'none']).annotate({
              description: 'Determine how the meeting recording is shared.',
            }),
          ),
          show_social_share_buttons: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Show social share buttons on registration page. This applies for On-demand recordings only.',
            }),
          ),
          topic: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the recording.' }),
          ),
          viewer_download: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Determine whether a viewer can download the recording file or not.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMeetingsMeetingIdRecordingsStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.String,
          action: Schema.optionalKey(Schema.Literal('recover')),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMeetingsMeetingIdRecordingsRecordingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.String,
          recordingId: Schema.String,
          action: Schema.Literals(['trash', 'delete']).pipe(
            Schema.withDecodingDefault(Effect.succeed('trash')),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMeetingsMeetingIdRecordingsRecordingIdStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.String,
          recordingId: Schema.String,
          action: Schema.optionalKey(Schema.Literal('recover')),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeetingsMeetingIdRegistrants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.Union([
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
  postMeetingsMeetingIdRegistrants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.Union([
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
            }).annotate({ description: 'Registrant base object.' }).fields,
            ...Schema.Struct({
              language: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Registrant's language preference for confirmation  emails. The value can be one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.",
                }),
              ),
            }).fields,
            ...Schema.Struct({ auto_approve: Schema.optionalKey(Schema.Boolean) }).fields,
          }).annotate({ description: ' Registrant.' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
                  '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
              }),
          ),
          join_url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique URL for this registrant to join the meeting. This URL should only be shared with the registrant for whom the API request was made.\nIf the meeting was [created](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meetingcreate) with manual approval type (`approval_type`: 1), the join URL will not be returned in the response.',
            }),
          ),
          registrant_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Unique identifier of the registrant.' }),
          ),
          start_time: Schema.optionalKey(
            Schema.String.annotate({ description: 'The start time for the meeting.' }),
          ),
          topic: Schema.optionalKey(
            Schema.String.annotate({ description: 'Topic of the meeting.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeetingsMeetingIdRegistrantsQuestions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.Union([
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
                    description:
                      'Answer choices for the question. Can not be used for `short` question type as this type of question requires registrants to type out the answer.',
                  }),
                ),
                required: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Indicates whether or not the custom question is required to be answered by participants or not.',
                  }),
                ),
                title: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Title of the custom question.' }),
                ),
                type: Schema.optionalKey(
                  Schema.Literals(['short', 'single']).annotate({
                    description: 'Type of the question being asked.',
                  }),
                ),
              }),
            ).annotate({ description: 'Array of Registrant Custom Questions' }),
          ),
          questions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                field_name: Schema.optionalKey(
                  Schema.Literals([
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
                  ]).annotate({ description: 'Field name of the question.' }),
                ),
                required: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Indicates whether or not the displayed fields are required to be filled out by registrants.',
                  }),
                ),
              }),
            ).annotate({ description: 'Array of Registrant Questions' }),
          ),
        }).annotate({ description: 'Meeting Registrant Questions' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMeetingsMeetingIdRegistrantsQuestions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.Union([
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
                        'Answer choices for the question. Can not be used for `short` question type as this type of question requires registrants to type out the answer.',
                    }),
                  ),
                  required: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Indicates whether or not the custom question is required to be answered by participants or not.',
                    }),
                  ),
                  title: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Title of the custom question.' }),
                  ),
                  type: Schema.optionalKey(
                    Schema.Literals(['short', 'single']).annotate({
                      description: 'Type of the question being asked.',
                    }),
                  ),
                }),
              ).annotate({ description: 'Array of Registrant Custom Questions' }),
            ),
            questions: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  field_name: Schema.optionalKey(
                    Schema.Literals([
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
                    ]).annotate({ description: 'Field name of the question.' }),
                  ),
                  required: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Indicates whether or not the displayed fields are required to be filled out by registrants.',
                    }),
                  ),
                }),
              ).annotate({ description: 'Array of Registrant Questions' }),
            ),
          }).annotate({ description: 'Meeting Registrant Questions' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMeetingsMeetingIdRegistrantsStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.Union([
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
              "Registrant Status:<br>`approve` - Approve registrant.<br>`cancel` - Cancel previously approved registrant's registration.<br>`deny` - Deny registrant.",
          }),
          registrants: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                email: Schema.optionalKey(Schema.String),
                id: Schema.optionalKey(Schema.String),
              }),
            ).annotate({ description: 'List of registrants.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMeetingsMeetingIdRegistrantsRegistrantId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          occurrence_id: Schema.optionalKey(Schema.String),
          meetingId: Schema.Number.check(Schema.isInt()),
          registrantId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMeetingsMeetingIdStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.Union([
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
          action: Schema.optionalKey(
            Schema.Literals(['end', 'recover']).annotate({
              description:
                '`end` - End a meeting.<br>\n`recover` - [Recover](https://support.zoom.us/hc/en-us/articles/360038297111-Recover-a-deleted-meeting) a deleted meeting.\n',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
