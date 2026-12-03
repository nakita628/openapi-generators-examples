import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const meetingsRouter = t.router({
  getMeetingsMeetingId: t.procedure
    .input(
      z.object({
        meetingId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        occurrence_id: z.string().exactOptional(),
        show_previous_occurrences: z.boolean().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z.object({
          assistant_id: z
            .string()
            .meta({
              description:
                'Unique identifier of the scheduler who scheduled this meeting on behalf of the host. This field is only returned if you used "schedule_for" option in the [Create a Meeting API request](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meetingcreate).',
            })
            .exactOptional(),
          host_email: z
            .email()
            .meta({ description: 'Email address of the meeting host.' })
            .exactOptional(),
          host_id: z
            .string()
            .meta({ description: 'ID of the user who is set as host of meeting.' })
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
          uuid: z
            .string()
            .meta({
              description:
                "Unique meeting ID. Each meeting instance will generate its own Meeting UUID (i.e., after a meeting ends, a new UUID will be generated for the next instance of the meeting). You can retrieve a list of UUIDs from past meeting instances using [this API](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/pastmeetings) . Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.\n",
            })
            .exactOptional(),
        }),
        z
          .object({
            agenda: z
              .string()
              .max(2000)
              .meta({ description: 'Meeting description' })
              .exactOptional(),
            created_at: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Time of creation. ' })
              .exactOptional(),
            duration: z.int().meta({ description: 'Meeting duration.' }).exactOptional(),
            encrypted_password: z
              .string()
              .meta({ description: 'Encrypted passcode for third party endpoints (H323/SIP).' })
              .exactOptional(),
            h323_password: z
              .string()
              .meta({ description: 'H.323/SIP room system passcode.' })
              .exactOptional(),
            join_url: z
              .string()
              .meta({
                description:
                  'URL for participants to join the meeting. This URL should only be shared with users that you would like to invite for the meeting.',
              })
              .exactOptional(),
            occurrences: z
              .array(
                z
                  .object({
                    duration: z.int().meta({ description: 'Duration.' }).exactOptional(),
                    occurrence_id: z
                      .string()
                      .meta({
                        description:
                          'Occurrence ID: Unique Identifier that identifies an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences.',
                      })
                      .exactOptional(),
                    start_time: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'Start time.' })
                      .exactOptional(),
                    status: z.string().meta({ description: 'Occurrence status.' }).exactOptional(),
                  })
                  .meta({
                    description:
                      'Occurence object. This object is only returned for Recurring Webinars.',
                  }),
              )
              .meta({ description: 'Array of occurrence objects.' })
              .exactOptional(),
            password: z.string().meta({ description: 'Meeting passcode.' }).exactOptional(),
            pmi: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'Personal Meeting Id. Only used for scheduled meetings and recurring meetings with no fixed time.',
              })
              .exactOptional(),
            recurrence: z
              .object({
                end_date_time: z.iso
                  .datetime({ offset: true })
                  .meta({
                    description:
                      'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
                  })
                  .exactOptional(),
                end_times: z
                  .int()
                  .max(365)
                  .default(1)
                  .meta({
                    description:
                      'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
                  })
                  .exactOptional(),
                monthly_day: z
                  .int()
                  .default(1)
                  .meta({
                    description:
                      "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
                  })
                  .exactOptional(),
                monthly_week: z
                  .union([z.literal(-1), z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
                  .meta({
                    description:
                      "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
                  })
                  .exactOptional(),
                monthly_week_day: z
                  .union([
                    z.literal(1),
                    z.literal(2),
                    z.literal(3),
                    z.literal(4),
                    z.literal(5),
                    z.literal(6),
                    z.literal(7),
                  ])
                  .meta({
                    description:
                      "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
                  })
                  .exactOptional(),
                repeat_interval: z
                  .int()
                  .meta({
                    description:
                      'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
                  })
                  .exactOptional(),
                type: z
                  .union([z.literal(1), z.literal(2), z.literal(3)])
                  .meta({
                    description:
                      'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
                  }),
                weekly_days: z
                  .enum(['1', '2', '3', '4', '5', '6', '7'])
                  .default('1')
                  .meta({
                    description:
                      'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
              })
              .exactOptional(),
            settings: z
              .object({
                allow_multiple_devices: z
                  .boolean()
                  .meta({
                    description:
                      'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
                  })
                  .exactOptional(),
                alternative_hosts: z
                  .string()
                  .meta({
                    description:
                      "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
                  })
                  .exactOptional(),
                alternative_hosts_email_notification: z
                  .boolean()
                  .default(true)
                  .meta({
                    description:
                      'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
                  })
                  .exactOptional(),
                approval_type: z
                  .union([z.literal(0), z.literal(1), z.literal(2)])
                  .default(2)
                  .meta({
                    description:
                      'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                  })
                  .exactOptional(),
                approved_or_denied_countries_or_regions: z
                  .object({
                    approved_list: z
                      .array(z.string())
                      .meta({
                        description:
                          'List of countries/regions from where participants can join this meeting. ',
                      })
                      .exactOptional(),
                    denied_list: z
                      .array(z.string())
                      .meta({
                        description:
                          'List of countries/regions from where participants can not join this meeting. ',
                      })
                      .exactOptional(),
                    enable: z
                      .boolean()
                      .meta({
                        description:
                          '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
                      })
                      .exactOptional(),
                    method: z
                      .enum(['approve', 'deny'])
                      .meta({
                        description:
                          'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'Approve or block users from specific regions/countries from joining this meeting. \n',
                  })
                  .exactOptional(),
                audio: z
                  .enum(['both', 'telephony', 'voip'])
                  .default('both')
                  .meta({
                    description:
                      'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
                  })
                  .exactOptional(),
                authentication_domains: z
                  .string()
                  .meta({
                    description:
                      'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
                  })
                  .exactOptional(),
                authentication_exception: z
                  .array(
                    z.object({
                      email: z
                        .email()
                        .meta({ description: 'Email address of the participant.' })
                        .exactOptional(),
                      name: z
                        .string()
                        .meta({ description: 'Name of the participant.' })
                        .exactOptional(),
                    }),
                  )
                  .meta({
                    description:
                      'The participants added here will receive unique meeting invite links and bypass authentication.',
                  })
                  .exactOptional(),
                authentication_name: z
                  .string()
                  .meta({
                    description:
                      'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
                  })
                  .exactOptional(),
                authentication_option: z
                  .string()
                  .meta({ description: 'Meeting authentication option id.' })
                  .exactOptional(),
                auto_recording: z
                  .enum(['local', 'cloud', 'none'])
                  .default('none')
                  .meta({
                    description:
                      'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                  })
                  .exactOptional(),
                breakout_room: z
                  .object({
                    enable: z
                      .boolean()
                      .meta({
                        description:
                          'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
                      })
                      .exactOptional(),
                    rooms: z
                      .array(
                        z.object({
                          name: z
                            .string()
                            .meta({ description: 'Name of the breakout room.' })
                            .exactOptional(),
                          participants: z
                            .array(z.string())
                            .meta({
                              description:
                                'Email addresses of the participants who are to be assigned to the breakout room.',
                            })
                            .exactOptional(),
                        }),
                      )
                      .meta({ description: 'Create room(s).' })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
                  })
                  .exactOptional(),
                close_registration: z
                  .boolean()
                  .default(false)
                  .meta({ description: 'Close registration after event date' })
                  .exactOptional(),
                cn_meeting: z
                  .boolean()
                  .default(false)
                  .meta({ description: 'Host meeting in China.' })
                  .exactOptional(),
                contact_email: z
                  .string()
                  .meta({ description: 'Contact email for registration' })
                  .exactOptional(),
                contact_name: z
                  .string()
                  .meta({ description: 'Contact name for registration' })
                  .exactOptional(),
                custom_keys: z
                  .array(
                    z.object({
                      key: z
                        .string()
                        .max(64)
                        .meta({ description: 'Custom key associated with the user.' })
                        .exactOptional(),
                      value: z
                        .string()
                        .max(256)
                        .meta({ description: 'Value of the custom key associated with the user.' })
                        .exactOptional(),
                    }),
                  )
                  .max(10)
                  .meta({ description: 'Custom keys and values assigned to the meeting.' })
                  .exactOptional(),
                encryption_type: z
                  .enum(['enhanced_encryption', 'e2ee'])
                  .meta({
                    description:
                      'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                  })
                  .exactOptional(),
                enforce_login: z
                  .boolean()
                  .meta({
                    description:
                      'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
                  })
                  .exactOptional(),
                enforce_login_domains: z
                  .string()
                  .meta({
                    description:
                      'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
                  })
                  .exactOptional(),
                global_dial_in_countries: z
                  .array(z.string())
                  .meta({ description: 'List of global dial-in countries' })
                  .exactOptional(),
                global_dial_in_numbers: z
                  .array(
                    z.object({
                      city: z
                        .string()
                        .meta({ description: 'City of the number, if any. For example, Chicago.' })
                        .exactOptional(),
                      country: z
                        .string()
                        .meta({ description: 'Country code. For example, BR.' })
                        .exactOptional(),
                      country_name: z
                        .string()
                        .meta({ description: 'Full name of country. For example, Brazil.' })
                        .exactOptional(),
                      number: z
                        .string()
                        .meta({ description: 'Phone number. For example, +1 2332357613.' })
                        .exactOptional(),
                      type: z
                        .enum(['toll', 'tollfree'])
                        .meta({ description: 'Type of number. ' })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'Global Dial-in Countries/Regions' })
                  .exactOptional(),
                host_video: z
                  .boolean()
                  .meta({ description: 'Start video when the host joins the meeting.' })
                  .exactOptional(),
                in_meeting: z
                  .boolean()
                  .default(false)
                  .meta({ description: 'Host meeting in India.' })
                  .exactOptional(),
                jbh_time: z
                  .union([z.literal(0), z.literal(5), z.literal(10)])
                  .meta({
                    description:
                      'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
                  })
                  .exactOptional(),
                join_before_host: z
                  .boolean()
                  .default(false)
                  .meta({
                    description:
                      'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
                  })
                  .exactOptional(),
                language_interpretation: z
                  .object({
                    enable: z.boolean().exactOptional(),
                    interpreters: z
                      .array(
                        z.object({
                          email: z
                            .email()
                            .meta({ description: 'Email address of the interpreter.' })
                            .exactOptional(),
                          languages: z
                            .string()
                            .meta({
                              description:
                                'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                            })
                            .exactOptional(),
                        }),
                      )
                      .meta({ description: 'Information associated with the interpreter.' })
                      .exactOptional(),
                  })
                  .exactOptional(),
                meeting_authentication: z
                  .boolean()
                  .meta({ description: '`true`- Only authenticated users can join meetings.' })
                  .exactOptional(),
                mute_upon_entry: z
                  .boolean()
                  .default(false)
                  .meta({ description: 'Mute participants upon entry.' })
                  .exactOptional(),
                participant_video: z
                  .boolean()
                  .meta({ description: 'Start video when participants join the meeting.' })
                  .exactOptional(),
                registrants_confirmation_email: z
                  .boolean()
                  .meta({
                    description:
                      'Send confirmation email to registrants upon successful registration.',
                  })
                  .exactOptional(),
                registrants_email_notification: z
                  .boolean()
                  .meta({
                    description:
                      'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                  })
                  .exactOptional(),
                registration_type: z
                  .union([z.literal(1), z.literal(2), z.literal(3)])
                  .default(1)
                  .meta({
                    description:
                      'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
                  })
                  .exactOptional(),
                show_share_button: z
                  .boolean()
                  .meta({
                    description:
                      'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
                  })
                  .exactOptional(),
                use_pmi: z
                  .boolean()
                  .default(false)
                  .meta({
                    description:
                      'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
                  })
                  .exactOptional(),
                waiting_room: z
                  .boolean()
                  .default(false)
                  .meta({ description: 'Enable waiting room' })
                  .exactOptional(),
                watermark: z
                  .boolean()
                  .default(false)
                  .meta({ description: 'Add watermark when viewing a shared screen.' })
                  .exactOptional(),
              })
              .meta({ description: 'Meeting settings.' })
              .exactOptional(),
            start_time: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'Meeting start time in GMT/UTC. Start time will not be returned if the meeting is an **instant** meeting. \n',
              })
              .exactOptional(),
            start_url: z
              .string()
              .meta({
                description:
                  '<br><aside>The <code>start_url</code> of a Meeting is a URL using which a host or an alternative host can start the Meeting. \n\nThe expiration time for the <code>start_url</code> field listed in the response of [Create a Meeting API](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meetingcreate) is two hours for all regular users. \n\t\nFor users created using the <code>custCreate</code> option via the [Create Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usercreate) API, the expiration time of the <code>start_url</code> field is 90 days.\n\t\nFor security reasons, to retrieve the updated value for the <code>start_url</code> field programmatically (after the expiry time), you must call the [Retrieve a Meeting API](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meeting) and refer to the value of the <code>start_url</code> field in the response.</aside><br>This URL should only be used by the host of the meeting and **should not be shared with anyone other than the host** of the meeting as anyone with this URL will be able to login to the Zoom Client as the host of the meeting.',
              })
              .exactOptional(),
            status: z
              .enum(['waiting', 'started'])
              .meta({ description: 'Meeting status' })
              .exactOptional(),
            timezone: z
              .string()
              .meta({ description: 'Timezone to format the meeting start time on the .' })
              .exactOptional(),
            topic: z.string().meta({ description: 'Meeting topic.' }).exactOptional(),
            tracking_fields: z
              .array(
                z.object({
                  field: z
                    .string()
                    .meta({ description: 'Label of the tracking field.' })
                    .exactOptional(),
                  value: z.string().meta({ description: 'Value for the field.' }).exactOptional(),
                  visible: z
                    .boolean()
                    .meta({
                      description:
                        'Indicates whether the [tracking field](https://support.zoom.us/hc/en-us/articles/115000293426-Scheduling-Tracking-Fields) is visible in the meeting scheduling options in the Zoom Web Portal or not.\n\n`true`: Tracking field is visible. <br>\n\n`false`: Tracking field is not visible to the users when they look at the meeting details in the Zoom Web Portal but the field was used while scheduling this meeting via API. An invisible tracking field can be used by users while scheduling meetings via API only. ',
                    })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Tracking fields' })
              .exactOptional(),
            type: z
              .union([z.literal(1), z.literal(2), z.literal(3), z.literal(8)])
              .default(2)
              .meta({
                description:
                  'Meeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`4` - PMI Meeting<br>\n`8` - Recurring meeting with a fixed time.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Meeting object.' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMeetingsMeetingId: t.procedure
    .input(
      z.object({
        meetingId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        occurrence_id: z.string().exactOptional(),
        schedule_for_reminder: z.boolean().exactOptional(),
        cancel_meeting_reminder: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMeetingsMeetingId: t.procedure
    .input(
      z.object({
        meetingId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        occurrence_id: z.string().exactOptional(),
        body: z.intersection(
          z.object({
            schedule_for: z
              .string()
              .meta({
                description: 'Email or userId if you want to schedule meeting for another user.',
              })
              .exactOptional(),
          }),
          z
            .object({
              agenda: z
                .string()
                .max(2000)
                .meta({ description: 'Meeting description.' })
                .exactOptional(),
              duration: z
                .int()
                .meta({
                  description: 'Meeting duration (minutes). Used for scheduled meetings only.',
                })
                .exactOptional(),
              password: z
                .string()
                .max(10)
                .meta({
                  description:
                    'Meeting passcode. Passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ *] and can have a maximum of 10 characters.\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
                })
                .exactOptional(),
              recurrence: z
                .object({
                  end_date_time: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description:
                        'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
                    })
                    .exactOptional(),
                  end_times: z
                    .int()
                    .max(365)
                    .default(1)
                    .meta({
                      description:
                        'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
                    })
                    .exactOptional(),
                  monthly_day: z
                    .int()
                    .default(1)
                    .meta({
                      description:
                        "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
                    })
                    .exactOptional(),
                  monthly_week: z
                    .union([z.literal(-1), z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
                    .meta({
                      description:
                        "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
                    })
                    .exactOptional(),
                  monthly_week_day: z
                    .union([
                      z.literal(1),
                      z.literal(2),
                      z.literal(3),
                      z.literal(4),
                      z.literal(5),
                      z.literal(6),
                      z.literal(7),
                    ])
                    .meta({
                      description:
                        "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
                    })
                    .exactOptional(),
                  repeat_interval: z
                    .int()
                    .meta({
                      description:
                        'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
                    })
                    .exactOptional(),
                  type: z
                    .union([z.literal(1), z.literal(2), z.literal(3)])
                    .meta({
                      description:
                        'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
                    }),
                  weekly_days: z
                    .enum(['1', '2', '3', '4', '5', '6', '7'])
                    .default('1')
                    .meta({
                      description:
                        'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
                })
                .exactOptional(),
              settings: z
                .intersection(
                  z
                    .object({
                      allow_multiple_devices: z
                        .boolean()
                        .meta({
                          description:
                            'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
                        })
                        .exactOptional(),
                      alternative_hosts: z
                        .string()
                        .meta({
                          description:
                            "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
                        })
                        .exactOptional(),
                      alternative_hosts_email_notification: z
                        .boolean()
                        .default(true)
                        .meta({
                          description:
                            'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
                        })
                        .exactOptional(),
                      approval_type: z
                        .union([z.literal(0), z.literal(1), z.literal(2)])
                        .default(2)
                        .meta({
                          description:
                            'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                        })
                        .exactOptional(),
                      approved_or_denied_countries_or_regions: z
                        .object({
                          approved_list: z
                            .array(z.string())
                            .meta({
                              description:
                                'List of countries/regions from where participants can join this meeting. ',
                            })
                            .exactOptional(),
                          denied_list: z
                            .array(z.string())
                            .meta({
                              description:
                                'List of countries/regions from where participants can not join this meeting. ',
                            })
                            .exactOptional(),
                          enable: z
                            .boolean()
                            .meta({
                              description:
                                '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
                            })
                            .exactOptional(),
                          method: z
                            .enum(['approve', 'deny'])
                            .meta({
                              description:
                                'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description:
                            'Approve or block users from specific regions/countries from joining this meeting. \n',
                        })
                        .exactOptional(),
                      audio: z
                        .enum(['both', 'telephony', 'voip'])
                        .default('both')
                        .meta({
                          description:
                            'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
                        })
                        .exactOptional(),
                      authentication_domains: z
                        .string()
                        .meta({
                          description:
                            'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
                        })
                        .exactOptional(),
                      authentication_exception: z
                        .array(
                          z.object({
                            email: z
                              .email()
                              .meta({ description: 'Email address of the participant.' })
                              .exactOptional(),
                            name: z
                              .string()
                              .meta({ description: 'Name of the participant.' })
                              .exactOptional(),
                          }),
                        )
                        .meta({
                          description:
                            'The participants added here will receive unique meeting invite links and bypass authentication.',
                        })
                        .exactOptional(),
                      authentication_name: z
                        .string()
                        .meta({
                          description:
                            'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
                        })
                        .exactOptional(),
                      authentication_option: z
                        .string()
                        .meta({ description: 'Meeting authentication option id.' })
                        .exactOptional(),
                      auto_recording: z
                        .enum(['local', 'cloud', 'none'])
                        .default('none')
                        .meta({
                          description:
                            'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                        })
                        .exactOptional(),
                      breakout_room: z
                        .object({
                          enable: z
                            .boolean()
                            .meta({
                              description:
                                'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
                            })
                            .exactOptional(),
                          rooms: z
                            .array(
                              z.object({
                                name: z
                                  .string()
                                  .meta({ description: 'Name of the breakout room.' })
                                  .exactOptional(),
                                participants: z
                                  .array(z.string())
                                  .meta({
                                    description:
                                      'Email addresses of the participants who are to be assigned to the breakout room.',
                                  })
                                  .exactOptional(),
                              }),
                            )
                            .meta({ description: 'Create room(s).' })
                            .exactOptional(),
                        })
                        .meta({
                          description:
                            'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
                        })
                        .exactOptional(),
                      close_registration: z
                        .boolean()
                        .default(false)
                        .meta({ description: 'Close registration after event date' })
                        .exactOptional(),
                      cn_meeting: z
                        .boolean()
                        .default(false)
                        .meta({ description: 'Host meeting in China.' })
                        .exactOptional(),
                      contact_email: z
                        .string()
                        .meta({ description: 'Contact email for registration' })
                        .exactOptional(),
                      contact_name: z
                        .string()
                        .meta({ description: 'Contact name for registration' })
                        .exactOptional(),
                      custom_keys: z
                        .array(
                          z.object({
                            key: z
                              .string()
                              .max(64)
                              .meta({ description: 'Custom key associated with the user.' })
                              .exactOptional(),
                            value: z
                              .string()
                              .max(256)
                              .meta({
                                description: 'Value of the custom key associated with the user.',
                              })
                              .exactOptional(),
                          }),
                        )
                        .max(10)
                        .meta({ description: 'Custom keys and values assigned to the meeting.' })
                        .exactOptional(),
                      encryption_type: z
                        .enum(['enhanced_encryption', 'e2ee'])
                        .meta({
                          description:
                            'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                        })
                        .exactOptional(),
                      enforce_login: z
                        .boolean()
                        .meta({
                          description:
                            'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
                        })
                        .exactOptional(),
                      enforce_login_domains: z
                        .string()
                        .meta({
                          description:
                            'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
                        })
                        .exactOptional(),
                      global_dial_in_countries: z
                        .array(z.string())
                        .meta({ description: 'List of global dial-in countries' })
                        .exactOptional(),
                      global_dial_in_numbers: z
                        .array(
                          z.object({
                            city: z
                              .string()
                              .meta({
                                description: 'City of the number, if any. For example, Chicago.',
                              })
                              .exactOptional(),
                            country: z
                              .string()
                              .meta({ description: 'Country code. For example, BR.' })
                              .exactOptional(),
                            country_name: z
                              .string()
                              .meta({ description: 'Full name of country. For example, Brazil.' })
                              .exactOptional(),
                            number: z
                              .string()
                              .meta({ description: 'Phone number. For example, +1 2332357613.' })
                              .exactOptional(),
                            type: z
                              .enum(['toll', 'tollfree'])
                              .meta({ description: 'Type of number. ' })
                              .exactOptional(),
                          }),
                        )
                        .meta({ description: 'Global Dial-in Countries/Regions' })
                        .exactOptional(),
                      host_video: z
                        .boolean()
                        .meta({ description: 'Start video when the host joins the meeting.' })
                        .exactOptional(),
                      in_meeting: z
                        .boolean()
                        .default(false)
                        .meta({ description: 'Host meeting in India.' })
                        .exactOptional(),
                      jbh_time: z
                        .union([z.literal(0), z.literal(5), z.literal(10)])
                        .meta({
                          description:
                            'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
                        })
                        .exactOptional(),
                      join_before_host: z
                        .boolean()
                        .default(false)
                        .meta({
                          description:
                            'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
                        })
                        .exactOptional(),
                      language_interpretation: z
                        .object({
                          enable: z.boolean().exactOptional(),
                          interpreters: z
                            .array(
                              z.object({
                                email: z
                                  .email()
                                  .meta({ description: 'Email address of the interpreter.' })
                                  .exactOptional(),
                                languages: z
                                  .string()
                                  .meta({
                                    description:
                                      'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                                  })
                                  .exactOptional(),
                              }),
                            )
                            .meta({ description: 'Information associated with the interpreter.' })
                            .exactOptional(),
                        })
                        .exactOptional(),
                      meeting_authentication: z
                        .boolean()
                        .meta({
                          description: '`true`- Only authenticated users can join meetings.',
                        })
                        .exactOptional(),
                      mute_upon_entry: z
                        .boolean()
                        .default(false)
                        .meta({ description: 'Mute participants upon entry.' })
                        .exactOptional(),
                      participant_video: z
                        .boolean()
                        .meta({ description: 'Start video when participants join the meeting.' })
                        .exactOptional(),
                      registrants_confirmation_email: z
                        .boolean()
                        .meta({
                          description:
                            'Send confirmation email to registrants upon successful registration.',
                        })
                        .exactOptional(),
                      registrants_email_notification: z
                        .boolean()
                        .meta({
                          description:
                            'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                        })
                        .exactOptional(),
                      registration_type: z
                        .union([z.literal(1), z.literal(2), z.literal(3)])
                        .default(1)
                        .meta({
                          description:
                            'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
                        })
                        .exactOptional(),
                      show_share_button: z
                        .boolean()
                        .meta({
                          description:
                            'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
                        })
                        .exactOptional(),
                      use_pmi: z
                        .boolean()
                        .default(false)
                        .meta({
                          description:
                            'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
                        })
                        .exactOptional(),
                      waiting_room: z
                        .boolean()
                        .default(false)
                        .meta({ description: 'Enable waiting room' })
                        .exactOptional(),
                      watermark: z
                        .boolean()
                        .default(false)
                        .meta({ description: 'Add watermark when viewing a shared screen.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Meeting settings.' }),
                  z.object({
                    registrants_confirmation_email: z
                      .boolean()
                      .meta({ description: 'Send confirmation Email to Registrants' })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
              start_time: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    "Meeting start time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss'Z'\", always use GMT time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss\", you should use local time and  specify the time zone. Only used for scheduled meetings and recurring meetings with a fixed time.",
                })
                .exactOptional(),
              template_id: z
                .string()
                .meta({
                  description:
                    'Unique identifier of the meeting template. \n\nUse this field if you would like to [schedule the meeting from a meeting template](https://support.zoom.us/hc/en-us/articles/360036559151-Meeting-templates#h_86f06cff-0852-4998-81c5-c83663c176fb). You can retrieve the value of this field by calling the [List meeting templates]() API.',
                })
                .exactOptional(),
              timezone: z
                .string()
                .meta({
                  description:
                    'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](#timezones) list for supported time zones and their formats.',
                })
                .exactOptional(),
              topic: z.string().meta({ description: 'Meeting topic.' }).exactOptional(),
              tracking_fields: z
                .array(
                  z.object({
                    field: z.string().meta({ description: 'Tracking fields type' }).exactOptional(),
                    value: z
                      .string()
                      .meta({ description: 'Tracking fields value' })
                      .exactOptional(),
                  }),
                )
                .meta({ description: 'Tracking fields' })
                .exactOptional(),
              type: z
                .union([z.literal(1), z.literal(2), z.literal(3), z.literal(8)])
                .default(2)
                .meta({
                  description:
                    'Meeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with a fixed time.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Base object for sessions.' })
            .meta({ description: 'Meeting object' }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeetingsMeetingIdBatchPolls: t.procedure
    .input(
      z.object({
        meetingId: z.string(),
        questions: z
          .array(
            z.object({
              answers: z
                .array(z.string())
                .meta({ description: 'Possible answers for the question.' })
                .exactOptional(),
              name: z.string().meta({ description: 'Name of the question.' }).exactOptional(),
              type: z
                .enum(['single', 'multiple'])
                .meta({
                  description:
                    'Question type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        title: z.string().meta({ description: 'Meeting Poll Title.' }).exactOptional(),
      }),
    )
    .output(
      z.object({
        polls: z
          .array(
            z.object({
              id: z.string().meta({ description: 'Meeting Poll ID' }).exactOptional(),
              questions: z
                .array(
                  z.object({
                    answers: z
                      .array(z.string())
                      .meta({ description: 'Answers to questons' })
                      .exactOptional(),
                    name: z.string().meta({ description: 'Name of question.' }).exactOptional(),
                    type: z
                      .enum(['single', 'multiple'])
                      .meta({ description: 'Poll question and answer type.' })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
              status: z
                .enum(['notstart', 'started', 'ended', 'sharing'])
                .meta({
                  description:
                    'Status of the Meeting Poll:<br>`notstart` - Poll not started<br>`started` - Poll started<br>`ended` - Poll ended<br>`sharing` - Sharing poll results',
                })
                .exactOptional(),
              title: z.string().meta({ description: 'Title for the Poll' }).exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeetingsMeetingIdInvitation: t.procedure
    .input(
      z.object({
        meetingId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z
        .object({
          invitation: z.string().meta({ description: 'Meeting invitation.' }).exactOptional(),
        })
        .meta({ description: 'Meeting invitation details.' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeetingsMeetingIdLivestream: t.procedure
    .input(z.object({ meetingId: z.string() }))
    .output(
      z.object({
        page_url: z
          .string()
          .meta({
            description:
              'Live streaming page URL. This is the URL using which anyone can view the live stream of the meeting.',
          })
          .exactOptional(),
        stream_key: z.string().meta({ description: 'Stream Key.' }).exactOptional(),
        stream_url: z.string().meta({ description: 'Stream URL.' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMeetingsMeetingIdLivestream: t.procedure
    .input(
      z.object({
        meetingId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        page_url: z
          .url()
          .max(1024)
          .meta({ description: 'The livestream page URL.' })
          .exactOptional(),
        stream_key: z.string().max(512).meta({ description: 'Stream name and key.' }),
        stream_url: z.string().max(1024).meta({ description: 'Streaming URL.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMeetingsMeetingIdLivestreamStatus: t.procedure
    .input(
      z.object({
        meetingId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        action: z
          .enum(['start', 'stop'])
          .meta({
            description:
              'Update the status of a livestream.\n\nThe value can be one of the following:<br>\n`start`: Start a live stream. <br>\n`stop`: Stop an ongoing live stream.',
          })
          .exactOptional(),
        settings: z
          .object({
            active_speaker_name: z
              .boolean()
              .meta({ description: 'Display the name of the active speaker during a live stream.' })
              .exactOptional(),
            display_name: z
              .string()
              .min(1)
              .max(50)
              .meta({ description: 'Display name of the live stream.' })
              .exactOptional(),
          })
          .meta({
            description:
              'Update the settings of a live streaming session. The settings can only be updated for a live stream that has been stopped. You can not update the settings of an ongoing live stream.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeetingsMeetingIdPolls: t.procedure
    .input(
      z.object({
        meetingId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z
        .object({
          polls: z
            .array(
              z.intersection(
                z.object({
                  id: z.string().meta({ description: 'ID of Poll' }).exactOptional(),
                  status: z
                    .enum(['notstart', 'started', 'ended', 'sharing'])
                    .meta({
                      description:
                        'Status of Poll:<br>`notstart` - Poll not started<br>`started` - Poll started<br>`ended` - Poll ended<br>`sharing` - Sharing poll results',
                    })
                    .exactOptional(),
                }),
                z
                  .object({
                    questions: z
                      .array(
                        z.object({
                          answers: z
                            .array(z.string())
                            .meta({ description: 'Answers to the questions' })
                            .exactOptional(),
                          name: z
                            .string()
                            .meta({ description: 'Question to be asked to the attendees.' })
                            .exactOptional(),
                          type: z
                            .enum(['single', 'multiple'])
                            .meta({
                              description:
                                'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                            })
                            .exactOptional(),
                        }),
                      )
                      .meta({ description: 'Array of Polls' })
                      .exactOptional(),
                    title: z.string().meta({ description: 'Title for the poll.' }).exactOptional(),
                  })
                  .meta({ description: 'Poll' }),
              ),
            )
            .meta({ description: 'Array of Polls' })
            .exactOptional(),
          total_records: z
            .int()
            .meta({ description: 'The number of all records available across pages' })
            .exactOptional(),
        })
        .meta({ description: 'Poll List' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeetingsMeetingIdPolls: t.procedure
    .input(
      z.object({
        meetingId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        body: z
          .object({
            questions: z
              .array(
                z.object({
                  answers: z
                    .array(z.string())
                    .meta({ description: 'Answers to the questions' })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ description: 'Question to be asked to the attendees.' })
                    .exactOptional(),
                  type: z
                    .enum(['single', 'multiple'])
                    .meta({
                      description:
                        'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                    })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Array of Polls' })
              .exactOptional(),
            title: z.string().meta({ description: 'Title for the poll.' }).exactOptional(),
          })
          .meta({ description: 'Poll' }),
      }),
    )
    .output(
      z.intersection(
        z.object({
          id: z.string().meta({ description: 'Meeting Poll ID' }).exactOptional(),
          status: z
            .enum(['notstart', 'started', 'ended', 'sharing'])
            .meta({
              description:
                'Status of the Meeting Poll:<br>`notstart` - Poll not started<br>`started` - Poll started<br>`ended` - Poll ended<br>`sharing` - Sharing poll results',
            })
            .exactOptional(),
        }),
        z
          .object({
            questions: z
              .array(
                z.object({
                  answers: z
                    .array(z.string())
                    .meta({ description: 'Answers to the questions' })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ description: 'Question to be asked to the attendees.' })
                    .exactOptional(),
                  type: z
                    .enum(['single', 'multiple'])
                    .meta({
                      description:
                        'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                    })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Array of Polls' })
              .exactOptional(),
            title: z.string().meta({ description: 'Title for the poll.' }).exactOptional(),
          })
          .meta({ description: 'Poll' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeetingsMeetingIdPollsPollId: t.procedure
    .input(
      z.object({
        meetingId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        pollId: z.string(),
      }),
    )
    .output(
      z.intersection(
        z.object({
          id: z.string().meta({ description: 'Meeting Poll ID' }).exactOptional(),
          status: z
            .enum(['notstart', 'started', 'ended', 'sharing'])
            .meta({
              description:
                'Status of the Meeting Poll:<br>`notstart` - Poll not started<br>`started` - Poll started<br>`ended` - Poll ended<br>`sharing` - Sharing poll results',
            })
            .exactOptional(),
        }),
        z
          .object({
            questions: z
              .array(
                z.object({
                  answers: z
                    .array(z.string())
                    .meta({ description: 'Answers to the questions' })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ description: 'Question to be asked to the attendees.' })
                    .exactOptional(),
                  type: z
                    .enum(['single', 'multiple'])
                    .meta({
                      description:
                        'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                    })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Array of Polls' })
              .exactOptional(),
            title: z.string().meta({ description: 'Title for the poll.' }).exactOptional(),
          })
          .meta({ description: 'Poll' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMeetingsMeetingIdPollsPollId: t.procedure
    .input(
      z.object({
        meetingId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        pollId: z.string(),
        body: z
          .object({
            questions: z
              .array(
                z.object({
                  answers: z
                    .array(z.string())
                    .meta({ description: 'Answers to the questions' })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ description: 'Question to be asked to the attendees.' })
                    .exactOptional(),
                  type: z
                    .enum(['single', 'multiple'])
                    .meta({
                      description:
                        'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                    })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Array of Polls' })
              .exactOptional(),
            title: z.string().meta({ description: 'Title for the poll.' }).exactOptional(),
          })
          .meta({ description: 'Poll' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMeetingsMeetingIdPollsPollId: t.procedure
    .input(
      z.object({
        meetingId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        pollId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeetingsMeetingIdRecordings: t.procedure
    .input(
      z.object({
        meetingId: z.string(),
        include_fields: z.string().exactOptional(),
        ttl: z.int().min(0).max(604800).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z
          .intersection(
            z.object({
              account_id: z
                .string()
                .meta({ description: 'Unique Identifier of the user account.' })
                .exactOptional(),
              duration: z.int().meta({ description: 'Meeting duration.' }).exactOptional(),
              host_id: z
                .string()
                .meta({ description: 'ID of the user set as host of meeting.' })
                .exactOptional(),
              id: z
                .string()
                .meta({ description: 'Meeting ID - also known as the meeting number.' })
                .exactOptional(),
              recording_count: z
                .string()
                .meta({
                  description:
                    'Number of recording files returned in the response of this API call.',
                })
                .exactOptional(),
              start_time: z.iso
                .datetime({ offset: true })
                .meta({ description: 'The time at which the meeting started.' })
                .exactOptional(),
              topic: z.string().meta({ description: 'Meeting topic.' }).exactOptional(),
              total_size: z
                .string()
                .meta({ description: 'Total size of the recording.' })
                .exactOptional(),
              type: z
                .string()
                .meta({
                  description:
                    'Type of the meeting that was recorded.\n\nMeeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
                })
                .exactOptional(),
              uuid: z
                .string()
                .meta({
                  description:
                    'Unique Meeting Identifier. Each instance of the meeting will have its own UUID.',
                })
                .exactOptional(),
            }),
            z
              .object({
                recording_files: z
                  .array(
                    z
                      .object({
                        deleted_time: z
                          .string()
                          .meta({
                            description:
                              'The time at which recording was deleted. Returned in the response only for trash query.',
                          })
                          .exactOptional(),
                        download_url: z
                          .string()
                          .meta({
                            description:
                              "The URL using which the recording file can be downloaded. **To access a private or password protected cloud recording of a user in your account, you can use a [Zoom JWT App Type](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app). Use the generated JWT token as the value of the `access_token` query parameter and include this query parameter at the end of the URL as shown in the example.**  \n<br>\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ JWT Token }}`\n\n**Similarly, if the user has installed your OAuth app that contains recording scope(s), you can also use the user's [OAuth access token](https://marketplace.zoom.us/docs/guides/auth/oauth) to download the Cloud Recording.**<br>\n\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ OAuth Access Token }}`\n\n",
                          })
                          .exactOptional(),
                        file_size: z
                          .number()
                          .meta({ description: 'The recording file size.' })
                          .exactOptional(),
                        file_type: z
                          .string()
                          .meta({
                            description:
                              'The recording file type. The value of this field could be one of the following:<br>\n`MP4`: Video file of the recording.<br>`M4A` Audio-only file of the recording.<br>`TIMELINE`: Timestamp file of the recording in JSON file format. To get a timeline file, the "Add a timestamp to the recording" setting must be enabled in the [recording settings](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-recording#h_3f14c3a4-d16b-4a3c-bbe5-ef7d24500048). The time will display in the host\'s timezone, set on their Zoom profile.\n<br> `TRANSCRIPT`: Transcription file of the recording in VTT format.<br> `CHAT`: A TXT file containing in-meeting chat messages that were sent during the meeting.<br>`CC`: File containing closed captions of the recording in VTT file format.<br>`CSV`: File containing polling data in csv format.\n\n<br>\n\nA recording file object with file type of either `CC` or `TIMELINE` **does not have** the following properties:<br>\n\t`id`, `status`, `file_size`, `recording_type`, and `play_url`.',
                          })
                          .exactOptional(),
                        id: z
                          .string()
                          .meta({
                            description:
                              'The recording file ID. Included in the response of general query.',
                          })
                          .exactOptional(),
                        meeting_id: z
                          .string()
                          .meta({ description: 'The meeting ID. ' })
                          .exactOptional(),
                        play_url: z
                          .string()
                          .meta({
                            description: 'The URL using which a recording file can be played.',
                          })
                          .exactOptional(),
                        recording_end: z
                          .string()
                          .meta({
                            description: 'The recording end time. Response in general query.',
                          })
                          .exactOptional(),
                        recording_start: z
                          .string()
                          .meta({ description: 'The recording start time.' })
                          .exactOptional(),
                        recording_type: z
                          .string()
                          .meta({
                            description:
                              'The recording type. The value of this field can be one of the following:<br>`shared_screen_with_speaker_view(CC)`<br>`shared_screen_with_speaker_view`<br>`shared_screen_with_gallery_view`<br>`speaker_view`<br>`gallery_view`<br>`shared_screen`<br>`audio_only`<br>`audio_transcript`<br>`chat_file`<br>`active_speaker`<br>`poll`',
                          })
                          .exactOptional(),
                        status: z
                          .literal('completed')
                          .meta({ description: 'The recording status.' })
                          .exactOptional(),
                      })
                      .meta({ description: 'Recording file object.' }),
                  )
                  .meta({ description: 'List of recording file.' })
                  .exactOptional(),
              })
              .meta({ description: 'List of recording file.' }),
          )
          .meta({ description: 'The recording meeting object.' }),
        z.object({
          download_access_token: z
            .string()
            .meta({
              description:
                'JWT token for downloading the meeting recording.\n This is only returned if the `include_fields` query parameter contains `download_access_token`.',
            })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMeetingsMeetingIdRecordings: t.procedure
    .input(
      z.object({
        meetingId: z.string(),
        action: z.enum(['trash', 'delete']).default('trash').exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeetingsMeetingIdRecordingsRegistrants: t.procedure
    .input(
      z.object({
        meetingId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        status: z.enum(['pending', 'approved', 'denied']).default('approved').exactOptional(),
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
              page_number: z
                .int()
                .default(1)
                .meta({
                  description:
                    '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
                })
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
            registrants: z
              .array(
                z.intersection(
                  z.object({ id: z.string().exactOptional() }),
                  z
                    .object({
                      address: z
                        .string()
                        .meta({ description: "Registrant's address." })
                        .exactOptional(),
                      city: z.string().meta({ description: "Registrant's city." }).exactOptional(),
                      comments: z
                        .string()
                        .meta({
                          description:
                            'A field that allows registrants to provide any questions or comments that they might have.',
                        })
                        .exactOptional(),
                      country: z
                        .string()
                        .meta({
                          description:
                            "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
                        })
                        .exactOptional(),
                      custom_questions: z
                        .array(
                          z
                            .object({
                              title: z.string().exactOptional(),
                              value: z.string().exactOptional(),
                            })
                            .meta({ description: 'Custom Question.' }),
                        )
                        .meta({ description: 'Custom questions.' })
                        .exactOptional(),
                      email: z
                        .string()
                        .max(128)
                        .meta({ description: 'A valid email address of the registrant.' }),
                      first_name: z
                        .string()
                        .max(64)
                        .meta({ description: "Registrant's first name." }),
                      industry: z
                        .string()
                        .meta({ description: "Registrant's Industry." })
                        .exactOptional(),
                      job_title: z
                        .string()
                        .meta({ description: "Registrant's job title." })
                        .exactOptional(),
                      last_name: z
                        .string()
                        .max(64)
                        .meta({ description: "Registrant's last name." })
                        .exactOptional(),
                      no_of_employees: z
                        .string()
                        .meta({
                          description:
                            'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
                        })
                        .exactOptional(),
                      org: z
                        .string()
                        .meta({ description: "Registrant's Organization." })
                        .exactOptional(),
                      phone: z
                        .string()
                        .meta({ description: "Registrant's Phone number." })
                        .exactOptional(),
                      purchasing_time_frame: z
                        .string()
                        .meta({
                          description:
                            'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
                        })
                        .exactOptional(),
                      role_in_purchase_process: z
                        .string()
                        .meta({
                          description:
                            'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
                        })
                        .exactOptional(),
                      state: z
                        .string()
                        .meta({ description: "Registrant's State/Province." })
                        .exactOptional(),
                      zip: z
                        .string()
                        .meta({ description: "Registrant's Zip/Postal Code." })
                        .exactOptional(),
                    })
                    .meta({ description: 'Registrant base object.' })
                    .meta({ description: ' Registrant.' }),
                ),
              )
              .meta({ description: 'List of Registrant objects' })
              .exactOptional(),
          }),
        )
        .meta({ description: 'List of Recording Registration' })
        .meta({ description: 'List of meeting recording registrant' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeetingsMeetingIdRecordingsRegistrants: t.procedure
    .input(
      z.object({
        meetingId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        body: z
          .object({
            address: z.string().meta({ description: "Registrant's address." }).exactOptional(),
            city: z.string().meta({ description: "Registrant's city." }).exactOptional(),
            comments: z
              .string()
              .meta({
                description:
                  'A field that allows registrants to provide any questions or comments that they might have.',
              })
              .exactOptional(),
            country: z
              .string()
              .meta({
                description:
                  "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
              })
              .exactOptional(),
            custom_questions: z
              .array(
                z
                  .object({ title: z.string().exactOptional(), value: z.string().exactOptional() })
                  .meta({ description: 'Custom Question.' }),
              )
              .meta({ description: 'Custom questions.' })
              .exactOptional(),
            email: z
              .string()
              .max(128)
              .meta({ description: 'A valid email address of the registrant.' }),
            first_name: z.string().max(64).meta({ description: "Registrant's first name." }),
            industry: z.string().meta({ description: "Registrant's Industry." }).exactOptional(),
            job_title: z.string().meta({ description: "Registrant's job title." }).exactOptional(),
            last_name: z
              .string()
              .max(64)
              .meta({ description: "Registrant's last name." })
              .exactOptional(),
            no_of_employees: z
              .string()
              .meta({
                description:
                  'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
              })
              .exactOptional(),
            org: z.string().meta({ description: "Registrant's Organization." }).exactOptional(),
            phone: z.string().meta({ description: "Registrant's Phone number." }).exactOptional(),
            purchasing_time_frame: z
              .string()
              .meta({
                description:
                  'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
              })
              .exactOptional(),
            role_in_purchase_process: z
              .string()
              .meta({
                description:
                  'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
              })
              .exactOptional(),
            state: z.string().meta({ description: "Registrant's State/Province." }).exactOptional(),
            zip: z.string().meta({ description: "Registrant's Zip/Postal Code." }).exactOptional(),
          })
          .meta({ description: 'Registrant base object.' })
          .meta({ description: ' Registrant.' }),
      }),
    )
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
        registrant_id: z.string().meta({ description: 'Registrant ID' }).exactOptional(),
        share_url: z
          .string()
          .meta({
            description:
              'Share URL for the on-demand recording. This includes the “tk” token for the registrant. This is similar to the token that Zoom returns in the URL response to join a registered meeting, for example: `url?tk=xxxx`. Except while the meeting registration token can be used to join the meeting, this token can only be used to watch the recording.',
          })
          .exactOptional(),
        topic: z.string().meta({ description: 'Meeting Topic' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeetingsMeetingIdRecordingsRegistrantsQuestions: t.procedure
    .input(z.object({ meetingId: z.string() }))
    .output(
      z
        .object({
          custom_questions: z
            .array(
              z.object({
                answers: z
                  .array(z.string())
                  .meta({
                    description:
                      'Answer choices for the question. Can not be used with Short answer type.',
                  })
                  .exactOptional(),
                required: z
                  .boolean()
                  .meta({
                    description:
                      'State whether registrants are required to answer custom questions or not.',
                  })
                  .exactOptional(),
                title: z.string().meta({ description: 'Title of the question.' }).exactOptional(),
                type: z
                  .enum(['short', 'single', 'multiple'])
                  .meta({ description: 'The type of registration question and answers.' })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Array of Registrant Custom Questions' })
            .exactOptional(),
          questions: z
            .array(
              z.object({
                field_name: z
                  .enum([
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
                  ])
                  .meta({ description: 'Field name.' })
                  .exactOptional(),
                required: z
                  .boolean()
                  .meta({
                    description:
                      'State whether the field is required to be answered by the registrant or not.',
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Array of Registrant Questions' })
            .exactOptional(),
        })
        .meta({ description: 'Recording Registrant Questions' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMeetingsMeetingIdRecordingsRegistrantsQuestions: t.procedure
    .input(
      z.object({
        meetingId: z.string(),
        body: z
          .object({
            custom_questions: z
              .array(
                z.object({
                  answers: z
                    .array(z.string())
                    .meta({
                      description:
                        'Answer choices for the question. Can not be used with Short answer type.',
                    })
                    .exactOptional(),
                  required: z
                    .boolean()
                    .meta({
                      description:
                        'State whether registrants are required to answer custom questions or not.',
                    })
                    .exactOptional(),
                  title: z.string().meta({ description: 'Title of the question.' }).exactOptional(),
                  type: z
                    .enum(['short', 'single', 'multiple'])
                    .meta({ description: 'The type of registration question and answers.' })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Array of Registrant Custom Questions' })
              .exactOptional(),
            questions: z
              .array(
                z.object({
                  field_name: z
                    .enum([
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
                    ])
                    .meta({ description: 'Field name.' })
                    .exactOptional(),
                  required: z
                    .boolean()
                    .meta({
                      description:
                        'State whether the field is required to be answered by the registrant or not.',
                    })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Array of Registrant Questions' })
              .exactOptional(),
          })
          .meta({ description: 'Recording Registrant Questions' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMeetingsMeetingIdRecordingsRegistrantsStatus: t.procedure
    .input(
      z.object({
        meetingId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        action: z.enum(['approve', 'deny']),
        registrants: z
          .array(z.object({ id: z.string().exactOptional() }))
          .meta({ description: 'List of registrants' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeetingsMeetingIdRecordingsSettings: t.procedure
    .input(z.object({ meetingId: z.string() }))
    .output(
      z.object({
        approval_type: z
          .union([z.literal(0), z.literal(1), z.literal(2)])
          .meta({
            description:
              'Approval type for the registration.<br>\n`0`- Automatically approve the registration when a user registers.<br>\n`1` - Manually approve or deny the registration of a user.<br>\n`2` - No registration required to view the recording.',
          })
          .exactOptional(),
        authentication_domains: z
          .string()
          .meta({ description: 'Authentication domains.' })
          .exactOptional(),
        authentication_option: z
          .string()
          .meta({ description: 'Authentication Options.' })
          .exactOptional(),
        on_demand: z
          .boolean()
          .meta({
            description: 'Determine whether registration  isrequired to view the recording.',
          })
          .exactOptional(),
        password: z
          .string()
          .min(8)
          .max(10)
          .meta({
            description:
              'Enable password protection for the recording by setting a password. The password must have a minimum of **eight** characters with a mix of numbers, letters and special characters.<br><br>\n**Note:** If the account owner or the admin has set minimum password strength requirements for recordings via Account Settings, the password value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
          })
          .exactOptional(),
        recording_authentication: z
          .boolean()
          .meta({ description: 'Only authenticated users can view.' })
          .exactOptional(),
        send_email_to_host: z
          .boolean()
          .meta({
            description:
              'Send an email to host when someone registers to view the recording. This applies for On-demand recordings only.',
          })
          .exactOptional(),
        share_recording: z
          .enum(['publicly', 'internally', 'none'])
          .meta({ description: 'Determine how the meeting recording is shared.' })
          .exactOptional(),
        show_social_share_buttons: z
          .boolean()
          .meta({
            description:
              'Show social share buttons on registration page. This applies for On-demand recordings only.',
          })
          .exactOptional(),
        topic: z.string().meta({ description: 'Name of the recording.' }).exactOptional(),
        viewer_download: z
          .boolean()
          .meta({
            description: 'Determine whether a viewer can download the recording file or not.',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMeetingsMeetingIdRecordingsSettings: t.procedure
    .input(
      z.object({
        meetingId: z.string(),
        approval_type: z
          .union([z.literal(0), z.literal(1), z.literal(2)])
          .meta({
            description:
              'Approval type for the registration.<br>\n`0`- Automatically approve the registration when a user registers.<br>\n`1` - Manually approve or deny the registration of a user.<br>\n`2` - No registration required to view the recording.',
          })
          .exactOptional(),
        authentication_domains: z
          .string()
          .meta({ description: 'Authentication domains.' })
          .exactOptional(),
        authentication_option: z
          .string()
          .meta({ description: 'Authentication Options.' })
          .exactOptional(),
        on_demand: z
          .boolean()
          .meta({
            description: 'Determine whether registration  isrequired to view the recording.',
          })
          .exactOptional(),
        password: z
          .string()
          .min(8)
          .max(10)
          .meta({
            description:
              'Enable password protection for the recording by setting a password. The password must have a minimum of **eight** characters with a mix of numbers, letters and special characters.<br><br>\n**Note:** If the account owner or the admin has set minimum password strength requirements for recordings via Account Settings, the password value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
          })
          .exactOptional(),
        recording_authentication: z
          .boolean()
          .meta({ description: 'Only authenticated users can view.' })
          .exactOptional(),
        send_email_to_host: z
          .boolean()
          .meta({
            description:
              'Send an email to host when someone registers to view the recording. This applies for On-demand recordings only.',
          })
          .exactOptional(),
        share_recording: z
          .enum(['publicly', 'internally', 'none'])
          .meta({ description: 'Determine how the meeting recording is shared.' })
          .exactOptional(),
        show_social_share_buttons: z
          .boolean()
          .meta({
            description:
              'Show social share buttons on registration page. This applies for On-demand recordings only.',
          })
          .exactOptional(),
        topic: z.string().meta({ description: 'Name of the recording.' }).exactOptional(),
        viewer_download: z
          .boolean()
          .meta({
            description: 'Determine whether a viewer can download the recording file or not.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMeetingsMeetingIdRecordingsStatus: t.procedure
    .input(z.object({ meetingId: z.string(), action: z.literal('recover').exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMeetingsMeetingIdRecordingsRecordingId: t.procedure
    .input(
      z.object({
        meetingId: z.string(),
        recordingId: z.string(),
        action: z.enum(['trash', 'delete']).default('trash').exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMeetingsMeetingIdRecordingsRecordingIdStatus: t.procedure
    .input(
      z.object({
        meetingId: z.string(),
        recordingId: z.string(),
        action: z.literal('recover').exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeetingsMeetingIdRegistrants: t.procedure
    .input(
      z.object({
        meetingId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        occurrence_id: z.string().exactOptional(),
        status: z.enum(['pending', 'approved', 'denied']).default('approved').exactOptional(),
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
              page_number: z
                .int()
                .default(1)
                .meta({
                  description:
                    '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
                })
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
            registrants: z
              .array(
                z.intersection(
                  z.intersection(
                    z.object({
                      id: z.string().meta({ description: 'Registrant ID.' }).exactOptional(),
                    }),
                    z
                      .object({
                        address: z
                          .string()
                          .meta({ description: "Registrant's address." })
                          .exactOptional(),
                        city: z
                          .string()
                          .meta({ description: "Registrant's city." })
                          .exactOptional(),
                        comments: z
                          .string()
                          .meta({
                            description:
                              'A field that allows registrants to provide any questions or comments that they might have.',
                          })
                          .exactOptional(),
                        country: z
                          .string()
                          .meta({
                            description:
                              "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
                          })
                          .exactOptional(),
                        custom_questions: z
                          .array(
                            z
                              .object({
                                title: z.string().exactOptional(),
                                value: z.string().exactOptional(),
                              })
                              .meta({ description: 'Custom Question.' }),
                          )
                          .meta({ description: 'Custom questions.' })
                          .exactOptional(),
                        email: z
                          .string()
                          .max(128)
                          .meta({ description: 'A valid email address of the registrant.' }),
                        first_name: z
                          .string()
                          .max(64)
                          .meta({ description: "Registrant's first name." }),
                        industry: z
                          .string()
                          .meta({ description: "Registrant's Industry." })
                          .exactOptional(),
                        job_title: z
                          .string()
                          .meta({ description: "Registrant's job title." })
                          .exactOptional(),
                        last_name: z
                          .string()
                          .max(64)
                          .meta({ description: "Registrant's last name." })
                          .exactOptional(),
                        no_of_employees: z
                          .string()
                          .meta({
                            description:
                              'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
                          })
                          .exactOptional(),
                        org: z
                          .string()
                          .meta({ description: "Registrant's Organization." })
                          .exactOptional(),
                        phone: z
                          .string()
                          .meta({ description: "Registrant's Phone number." })
                          .exactOptional(),
                        purchasing_time_frame: z
                          .string()
                          .meta({
                            description:
                              'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
                          })
                          .exactOptional(),
                        role_in_purchase_process: z
                          .string()
                          .meta({
                            description:
                              'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
                          })
                          .exactOptional(),
                        state: z
                          .string()
                          .meta({ description: "Registrant's State/Province." })
                          .exactOptional(),
                        zip: z
                          .string()
                          .meta({ description: "Registrant's Zip/Postal Code." })
                          .exactOptional(),
                      })
                      .meta({ description: 'Registrant base object.' })
                      .meta({ description: ' Registrant.' }),
                  ),
                  z.object({
                    create_time: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'The time at which the registrant registered.' })
                      .exactOptional(),
                    join_url: z
                      .string()
                      .meta({
                        description:
                          'The URL using which an approved registrant can join the webinar.',
                      })
                      .exactOptional(),
                    status: z
                      .string()
                      .meta({
                        description:
                          "The status of the registrant's registration. <br> `approved`: User has been successfully approved for the webinar.<br> `pending`:  The registration is still pending.<br> `denied`: User has been denied from joining the webinar.",
                      })
                      .exactOptional(),
                  }),
                ),
              )
              .meta({ description: 'List of registrant objects.' })
              .exactOptional(),
          }),
        )
        .meta({ description: 'List of users.' })
        .meta({ description: 'List of users.' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeetingsMeetingIdRegistrants: t.procedure
    .input(
      z.object({
        meetingId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        occurrence_ids: z.string().exactOptional(),
        body: z
          .intersection(
            z.intersection(
              z
                .object({
                  address: z
                    .string()
                    .meta({ description: "Registrant's address." })
                    .exactOptional(),
                  city: z.string().meta({ description: "Registrant's city." }).exactOptional(),
                  comments: z
                    .string()
                    .meta({
                      description:
                        'A field that allows registrants to provide any questions or comments that they might have.',
                    })
                    .exactOptional(),
                  country: z
                    .string()
                    .meta({
                      description:
                        "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
                    })
                    .exactOptional(),
                  custom_questions: z
                    .array(
                      z
                        .object({
                          title: z.string().exactOptional(),
                          value: z.string().exactOptional(),
                        })
                        .meta({ description: 'Custom Question.' }),
                    )
                    .meta({ description: 'Custom questions.' })
                    .exactOptional(),
                  email: z
                    .string()
                    .max(128)
                    .meta({ description: 'A valid email address of the registrant.' }),
                  first_name: z.string().max(64).meta({ description: "Registrant's first name." }),
                  industry: z
                    .string()
                    .meta({ description: "Registrant's Industry." })
                    .exactOptional(),
                  job_title: z
                    .string()
                    .meta({ description: "Registrant's job title." })
                    .exactOptional(),
                  last_name: z
                    .string()
                    .max(64)
                    .meta({ description: "Registrant's last name." })
                    .exactOptional(),
                  no_of_employees: z
                    .string()
                    .meta({
                      description:
                        'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
                    })
                    .exactOptional(),
                  org: z
                    .string()
                    .meta({ description: "Registrant's Organization." })
                    .exactOptional(),
                  phone: z
                    .string()
                    .meta({ description: "Registrant's Phone number." })
                    .exactOptional(),
                  purchasing_time_frame: z
                    .string()
                    .meta({
                      description:
                        'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
                    })
                    .exactOptional(),
                  role_in_purchase_process: z
                    .string()
                    .meta({
                      description:
                        'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
                    })
                    .exactOptional(),
                  state: z
                    .string()
                    .meta({ description: "Registrant's State/Province." })
                    .exactOptional(),
                  zip: z
                    .string()
                    .meta({ description: "Registrant's Zip/Postal Code." })
                    .exactOptional(),
                })
                .meta({ description: 'Registrant base object.' }),
              z.object({
                language: z
                  .string()
                  .meta({
                    description:
                      "Registrant's language preference for confirmation  emails. The value can be one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.",
                  })
                  .exactOptional(),
              }),
            ),
            z.object({ auto_approve: z.boolean().exactOptional() }),
          )
          .meta({ description: ' Registrant.' }),
      }),
    )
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
        join_url: z
          .string()
          .meta({
            description:
              'Unique URL for this registrant to join the meeting. This URL should only be shared with the registrant for whom the API request was made.\nIf the meeting was [created](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meetingcreate) with manual approval type (`approval_type`: 1), the join URL will not be returned in the response.',
          })
          .exactOptional(),
        registrant_id: z
          .string()
          .meta({ description: 'Unique identifier of the registrant.' })
          .exactOptional(),
        start_time: z
          .string()
          .meta({ description: 'The start time for the meeting.' })
          .exactOptional(),
        topic: z.string().meta({ description: 'Topic of the meeting.' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeetingsMeetingIdRegistrantsQuestions: t.procedure
    .input(
      z.object({
        meetingId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z
        .object({
          custom_questions: z
            .array(
              z.object({
                answers: z
                  .array(z.string())
                  .meta({
                    description:
                      'Answer choices for the question. Can not be used for `short` question type as this type of question requires registrants to type out the answer.',
                  })
                  .exactOptional(),
                required: z
                  .boolean()
                  .meta({
                    description:
                      'Indicates whether or not the custom question is required to be answered by participants or not.',
                  })
                  .exactOptional(),
                title: z
                  .string()
                  .meta({ description: 'Title of the custom question.' })
                  .exactOptional(),
                type: z
                  .enum(['short', 'single'])
                  .meta({ description: 'Type of the question being asked.' })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Array of Registrant Custom Questions' })
            .exactOptional(),
          questions: z
            .array(
              z.object({
                field_name: z
                  .enum([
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
                  ])
                  .meta({ description: 'Field name of the question.' })
                  .exactOptional(),
                required: z
                  .boolean()
                  .meta({
                    description:
                      'Indicates whether or not the displayed fields are required to be filled out by registrants.',
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Array of Registrant Questions' })
            .exactOptional(),
        })
        .meta({ description: 'Meeting Registrant Questions' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMeetingsMeetingIdRegistrantsQuestions: t.procedure
    .input(
      z.object({
        meetingId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        body: z
          .object({
            custom_questions: z
              .array(
                z.object({
                  answers: z
                    .array(z.string())
                    .meta({
                      description:
                        'Answer choices for the question. Can not be used for `short` question type as this type of question requires registrants to type out the answer.',
                    })
                    .exactOptional(),
                  required: z
                    .boolean()
                    .meta({
                      description:
                        'Indicates whether or not the custom question is required to be answered by participants or not.',
                    })
                    .exactOptional(),
                  title: z
                    .string()
                    .meta({ description: 'Title of the custom question.' })
                    .exactOptional(),
                  type: z
                    .enum(['short', 'single'])
                    .meta({ description: 'Type of the question being asked.' })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Array of Registrant Custom Questions' })
              .exactOptional(),
            questions: z
              .array(
                z.object({
                  field_name: z
                    .enum([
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
                    ])
                    .meta({ description: 'Field name of the question.' })
                    .exactOptional(),
                  required: z
                    .boolean()
                    .meta({
                      description:
                        'Indicates whether or not the displayed fields are required to be filled out by registrants.',
                    })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Array of Registrant Questions' })
              .exactOptional(),
          })
          .meta({ description: 'Meeting Registrant Questions' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMeetingsMeetingIdRegistrantsStatus: t.procedure
    .input(
      z.object({
        meetingId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        occurrence_id: z.string().exactOptional(),
        action: z
          .enum(['approve', 'cancel', 'deny'])
          .meta({
            description:
              "Registrant Status:<br>`approve` - Approve registrant.<br>`cancel` - Cancel previously approved registrant's registration.<br>`deny` - Deny registrant.",
          }),
        registrants: z
          .array(z.object({ email: z.string().exactOptional(), id: z.string().exactOptional() }))
          .meta({ description: 'List of registrants.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMeetingsMeetingIdRegistrantsRegistrantId: t.procedure
    .input(
      z.object({
        occurrence_id: z.string().exactOptional(),
        meetingId: z.int(),
        registrantId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMeetingsMeetingIdStatus: t.procedure
    .input(
      z.object({
        meetingId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        action: z
          .enum(['end', 'recover'])
          .meta({
            description:
              '`end` - End a meeting.<br>\n`recover` - [Recover](https://support.zoom.us/hc/en-us/articles/360038297111-Recover-a-deleted-meeting) a deleted meeting.\n',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
