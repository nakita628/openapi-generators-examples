import { os } from '@orpc/server'
import * as z from 'zod'

export const getRooms = os
  .route({
    method: 'GET',
    path: '/rooms',
    tags: ['Rooms'],
    summary: 'List Zoom Rooms',
    description:
      'Zoom Rooms is a software-based room system that provides an integrated experience for audio conferencing, wireless screen sharing and video conferencing. Use this API to list all the existing [Zoom Rooms](https://support.zoom.us/hc/en-us/articles/207483343-Getting-Started-with-Zoom-Rooms) in a Zoom account.<br><br>\n**Prerequisites:**<br>\n* Pro or a higher plan with [Zoom Room](https://zoom.us/zoomrooms) license.<br>\n**Scopes**: `room:read:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
    successDescription:
      '**HTTP Status Code:** `200`<br>\nA list of Zoom Rooms returned successfully.',
  })
  .input(
    z.object({
      status: z.enum(['Offline', 'Available', 'InMeeting', 'UnderConstruction']).exactOptional(),
      type: z.enum(['ZoomRoom', 'SchedulingDisplayOnly', 'DigitalSignageOnly']).exactOptional(),
      unassigned_rooms: z.stringbool().default(false).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(300),
        )
        .default(30)
        .exactOptional(),
      next_page_token: z.string().exactOptional(),
      location_id: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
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
      rooms: z
        .array(
          z.object({
            activation_code: z
              .string()
              .meta({
                description:
                  'Activation Code is the code that is used to complete the setup of the Zoom Room.',
              })
              .exactOptional(),
            id: z
              .string()
              .meta({ description: 'Unique Identifier of the Zoom Room.' })
              .exactOptional(),
            location_id: z
              .string()
              .meta({
                description:
                  'Unique Identifier of the [location](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations) of the room.',
              })
              .exactOptional(),
            name: z.string().meta({ description: 'Name of the Zoom Room.' }).exactOptional(),
            room_id: z
              .string()
              .meta({
                description:
                  'Globally unique identifier of the Zoom Room. Use this ID for the **Dashboard Zoom Room APIs**.',
              })
              .exactOptional(),
            status: z
              .enum(['Offline', 'Available', 'InMeeting', 'UnderConstruction'])
              .meta({ description: 'Status of the Zoom Room.' })
              .exactOptional(),
          }),
        )
        .meta({ description: 'List of existing Zoom Rooms.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRooms = os
  .route({
    method: 'POST',
    path: '/rooms',
    tags: ['Rooms'],
    summary: 'Add a Zoom Room',
    description:
      'Use this API to [add a Zoom Room](https://support.zoom.us/hc/en-us/articles/202822279-Add-Zoom-Rooms-on-Web-Portal) to a Zoom account.<br><br>\n**Prerequisites:**<br>\n* Pro or a higher plan with [Zoom Room](https://zoom.us/zoomrooms) license.<br>\n**Scopes**: `room:write:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
    successStatus: 201,
    successDescription:
      '**HTTP Status Code:** `201` **Created**<br>\nZoom Room added successfully.',
  })
  .input(
    z.object({
      location_id: z
        .string()
        .meta({
          description:
            '**Optional**<br>Location ID of the lowest level location in the [location hierarchy](https://support.zoom.us/hc/en-us/articles/115000342983-Zoom-Rooms-Location-Hierarchy) where the Zoom Room is to be added. For instance if the structure of the location hierarchy is set up as “country, states, city, campus, building, floor”, a room can only be added under the floor level location. \n\nThis ID can be retrieved from the [List Zoom Room Locations](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations) API.',
        })
        .exactOptional(),
      name: z.string().meta({ description: 'Name of the Zoom Room.' }),
      type: z
        .enum(['ZoomRoom', 'SchedulingDisplayOnly', 'DigitalSignageOnly'])
        .meta({ description: 'Type of the Zoom Room. ' }),
    }),
  )
  .output(
    z.object({
      id: z.string().meta({ description: 'Unique Identifier of the Zoom Room.' }).exactOptional(),
      location_id: z
        .string()
        .meta({ description: 'Location ID of the location where the Zoom Room was added.' })
        .exactOptional(),
      name: z.string().meta({ description: 'Name of the Zoom Room.' }).exactOptional(),
      room_id: z
        .string()
        .meta({
          description:
            'Globally unique identifier of the Zoom Room. Use this ID for the **Dashboard Zoom Room APIs**.',
        })
        .exactOptional(),
      type: z
        .enum(['ZoomRoom', 'SchedulingDisplayOnly', 'DigitalSignageOnly'])
        .meta({ description: 'Type of the Zoom Room.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoomsAccountProfile = os
  .route({
    method: 'GET',
    path: '/rooms/account_profile',
    tags: ['Rooms Account'],
    summary: 'Get Zoom Room account profile',
    description:
      'Get details on the account profile of a Zoom Room. This information can only by accessed either by the Zoom Room Account Owner or a user with Zoom Rooms admin permission. To get information on an individual Room Profile, use [Get Zoom Room Profile API](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms/getzrprofile) instead.\n\n**Prerequisites:**<br>\n* Zoom account owner or Zoom Rooms admin permissions<br>\n\n**Scopes:** `room:read:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
    successDescription:
      '**HTTP Status Code:** `200`<br>\nZoom Room Account Profile returned successfully.',
  })
  .output(
    z.object({
      basic: z
        .object({
          required_code_to_ext: z
            .boolean()
            .meta({
              description:
                'Require code to exit out of the Zoom Rooms application to switch between other apps.\n',
            })
            .exactOptional(),
          room_passcode: z
            .string()
            .min(1)
            .max(16)
            .meta({
              description:
                '1-16 digit number or characters used to secure your Zoom Rooms application. This code must be entered on your Zoom Room Controller to change settings or to sign out.',
            })
            .exactOptional(),
          support_email: z
            .email()
            .meta({ description: 'The email address used for reporting Zoom Room issues.' })
            .exactOptional(),
          support_phone: z
            .string()
            .meta({ description: 'The phone number used for reporting Zoom room issues.' })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRoomsAccountProfile = os
  .route({
    method: 'PATCH',
    path: '/rooms/account_profile',
    tags: ['Rooms Account'],
    summary: 'Update Zoom Room account profile',
    description:
      'Update information on the account profile of a Zoom Room. This information can only by accessed either by the Zoom Room Account Owner or a user with Zoom Rooms admin permission. To update information on an individual Room Profile, use [Update Zoom Room Profile API](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms/updatezrprofile) instead.\n\n**Prerequisites:**<br>\n* Zoom account owner or Zoom Rooms admin permissions<br>\n\n**Scopes:** `room:write:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
    successStatus: 204,
    successDescription:
      '**HTTP Status Code:** `204` **No Content**<br>\nProfile updated successfully.',
  })
  .input(
    z.object({
      basic: z
        .object({
          required_code_to_ext: z
            .boolean()
            .meta({
              description:
                'Require code to exit out of the Zoom Rooms application to switch between other apps.\n',
            })
            .exactOptional(),
          room_passcode: z
            .string()
            .min(1)
            .max(16)
            .meta({
              description:
                '1-16 digit number or characters used to secure your Zoom Rooms application. This code must be entered on your Zoom Room Controller to change settings or to sign out.',
            })
            .exactOptional(),
          support_email: z
            .email()
            .meta({ description: 'The email address used for reporting Zoom Room issues.' })
            .exactOptional(),
          support_phone: z
            .string()
            .meta({ description: 'The phone number used for reporting Zoom room issues.' })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoomsAccountSettings = os
  .route({
    method: 'GET',
    path: '/rooms/account_settings',
    tags: ['Rooms Account'],
    summary: 'Get Zoom Room account settings',
    description:
      'Get details on Account Settings of a Zoom Room. With this API, you can view either the **Account Meeting Settings** or the **Alert Settings** (Client Alert Settings and Notfication Settings) of the Zoom Rooms account. By default, only **Account Meeting Settings** are returned. To view only **Alert Settings**, specify `alert` as the value of the `setting_type` query parameter.<br><br>\n**Prerequisites:**<br>\n* Zoom Room licenses\n* Owner or Admin privileges on the Zoom Account.<br>\n**Scopes:** `room:read:admin`<br><br> \n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
    successDescription:
      '**HTTP Status Code:** `200` **OK**<br>\nZR Account Settings returned successfully.\n',
  })
  .input(z.object({ setting_type: z.enum(['meeting', 'alert']).default('meeting') }))
  .output(
    z.xor([
      z.object({
        zoom_rooms: z
          .object({
            allow_multiple_content_sharing: z
              .boolean()
              .meta({
                description:
                  'Enable multiple participants to [share content simultaneously](https://support.zoom.us/hc/en-us/articles/360017767812-Sharing-Multiple-Screens-in-a-Zoom-Room) by default.',
              })
              .exactOptional(),
            audio_device_daily_auto_test: z
              .boolean()
              .meta({
                description:
                  'Enable [automated audio test](https://support.zoom.us/hc/en-us/articles/360000319683-Zoom-Rooms-Daily-Audio-Testing) to ensure high quality audio.',
              })
              .exactOptional(),
            auto_direct_sharing: z
              .boolean()
              .meta({
                description:
                  'Enable participants in a Zoom Room to share their laptop screen on the Zoom Room TV without entering a meeting ID or sharing code.',
              })
              .exactOptional(),
            auto_start_scheduled_meeting: z
              .boolean()
              .meta({
                description:
                  'Automatically start scheduled meetings according to the start time listed on the calendar associated with the room. A meeting alert will appear 10 minutes prior to the scheduled time on the TV.',
              })
              .exactOptional(),
            auto_stop_scheduled_meeting: z
              .boolean()
              .meta({
                description:
                  'Automatically stop the meeting at the end time as scheduled and listed in the calendar associated with the room. ',
              })
              .exactOptional(),
            count_attendees_number_in_room: z
              .boolean()
              .meta({
                description:
                  'Use facial detection technology to [determine and display the attendees count](https://support.zoom.us/hc/en-us/articles/360031027111-Count-Attendees-in-Zoom-Rooms) after meetings on Dashboard.\n',
              })
              .exactOptional(),
            display_feedback_survey: z
              .boolean()
              .meta({
                description:
                  'Display a [survey](https://support.zoom.us/hc/en-us/articles/214193146-End-of-Meeting-Attendee-Feedback) at the end of each meeting regarding the audio and video quality on the Zoom Rooms Controller.',
              })
              .exactOptional(),
            display_meeting_list: z
              .boolean()
              .meta({
                description:
                  ' Show the same information on the TV that is shown on the controller.',
              })
              .exactOptional(),
            display_top_banner: z
              .boolean()
              .meta({
                description:
                  'Allow to display room name, time and sharing key on the top portion of TV.',
              })
              .exactOptional(),
            email_address_prompt_before_recording: z
              .boolean()
              .meta({
                description:
                  'Allow in-room participants to input email address where they can recieve the recording before starting a recording if the meeting was created on the Scheduling Display or if it was started using the "Meet Now" option.',
              })
              .exactOptional(),
            encrypt_shared_screen_content: z
              .boolean()
              .meta({ description: 'Encrypt screen and content shared in meetings.' })
              .exactOptional(),
            hide_id_for_private_meeting: z
              .boolean()
              .meta({
                description:
                  'If enabled, the meeting host and meeting ID (in addition to the meeting topic) are hidden from the Zoom Rooms display for private meetings. This affects meetings that were originally scheduled as private, as well as public meetings that were transformed to private.',
              })
              .exactOptional(),
            make_room_alternative_host: z
              .boolean()
              .meta({
                description:
                  'Set [Zoom Rooms as the alternative host](https://support.zoom.us/hc/en-us/articles/203614149-Zoom-Rooms-as-Alternative-Host).\n',
              })
              .exactOptional(),
            secure_connection_channel: z
              .boolean()
              .meta({
                description: 'Enable secure connection between Zoom Rooms computer and controller.',
              })
              .exactOptional(),
            send_whiteboard_to_internal_contact_only: z
              .boolean()
              .meta({
                description:
                  'Restrict[ sending Whiteboard sessions](https://support.zoom.us/hc/en-us/articles/115004797286-Using-the-Whiteboard-in-Zoom-Rooms-for-Touch#h_781274b3-5237-4320-8826-be2120b00e21) to contacts or internal users only.',
              })
              .exactOptional(),
            show_alert_before_meeting: z
              .boolean()
              .meta({
                description:
                  'If enabled, the upcoming meeting alert message will be shown on the TV display. The value of the `upcoming_meeting_alert` field should be set to `true` to use this field. ',
              })
              .exactOptional(),
            show_call_history_in_room: z
              .boolean()
              .meta({
                description:
                  'Allow users to see call history of joined meetings and phone calls from the Zoom Rooms controller.\n',
              })
              .exactOptional(),
            show_contact_list_on_controller: z
              .boolean()
              .meta({
                description:
                  'If enabled, you can invite participants from the contact list during a meeting or when starting a meeting',
              })
              .exactOptional(),
            show_non_video_participants: z
              .boolean()
              .meta({
                description:
                  'When enabled, meeting participants that are audio only or have their video turned off will also be shown on the Zoom Rooms display by default.',
              })
              .exactOptional(),
            start_airplay_manually: z
              .boolean()
              .meta({
                description:
                  'Require the AirPlay service to be [started by an administrator](https://support.zoom.us/hc/en-us/articles/204726885-Screen-Share-Using-Airplay-Mirroring#h_a342ad38-4e46-47a8-a1d9-cded3b144b39) rather than always being available.',
              })
              .exactOptional(),
            start_airplay_mirroring: z
              .boolean()
              .meta({
                description:
                  'Allow users to share content via Apple Screen Mirroring (called Airplay on iOS 11 or earlier) in Zoom Rooms',
              })
              .exactOptional(),
            support_join_3rd_party_meeting: z
              .boolean()
              .meta({
                description:
                  'Integrate with Skype for Business, GoToMeeting, or WebEx and show the meeting dial-in button on the meeting list tab for Zoom Rooms Controllers.',
              })
              .exactOptional(),
            transform_meeting_to_private: z
              .boolean()
              .meta({
                description:
                  'If enabled, all meetings in this room will be treated as [private meetings](https://support.zoom.us/hc/en-us/articles/115001051063-Zoom-Rooms-Private-Meetings), and the Zoom Room will display "Your Name\'s Meeting" instead of the real meeting topic.',
              })
              .exactOptional(),
            upcoming_meeting_alert: z
              .boolean()
              .meta({
                description:
                  'If enabled, a reminder will display 10 minutes prior to the next scheduled meeting on the controller.',
              })
              .exactOptional(),
            weekly_system_restart: z
              .boolean()
              .meta({
                description:
                  '[Restart](https://support.zoom.us/hc/en-us/articles/205418949-Zoom-Rooms-Weekly-System-Restart) the Zoom Rooms computer and controller once a week.',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
      z.object({
        client_alert: z
          .object({
            detect_bluetooth_microphone_error_alert: z
              .boolean()
              .meta({
                description:
                  'Display an alert message when an issue is detected with a bluetooth microphone.',
              })
              .exactOptional(),
            detect_bluetooth_speaker_error_alert: z
              .boolean()
              .meta({
                description:
                  'Display an alert message when an issue is detected with a bluetooth speaker.',
              })
              .exactOptional(),
            detect_camera_error_alert: z
              .boolean()
              .meta({
                description: 'Display an alert message when an issue is detected with a camera.',
              })
              .exactOptional(),
            detect_microphone_error_alert: z
              .boolean()
              .meta({
                description: 'Display an alert message when an issue is detected with microphone.',
              })
              .exactOptional(),
            detect_speaker_error_alert: z
              .boolean()
              .meta({
                description: 'Display an alert message when an issue is detected with a speaker.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'The Client Alert Settings section includes alerts that display on the TV screen of the Zoom Room. Disable these settings if you have deliberately disconnected one or more peripheral devices or have never enabled them. ',
          })
          .exactOptional(),
        digital_signage: z
          .object({
            banner: z
              .object({
                banner_room_name: z
                  .boolean()
                  .meta({ description: 'Display or hide banner room name.' })
                  .exactOptional(),
                banner_sharing_key: z
                  .boolean()
                  .meta({ description: 'Display or hide banner sharing key.' })
                  .exactOptional(),
                banner_time: z
                  .boolean()
                  .meta({ description: 'Display or hide time in the banner.' })
                  .exactOptional(),
              })
              .meta({
                description: 'Specifies the elements that you want to display in the top banner.',
              })
              .exactOptional(),
            display_period: z
              .object({
                start_displaying_content: z
                  .int()
                  .meta({
                    description:
                      'Start displaying digital signage content after certain duration after the meeting ends. The value of this field indicates the duration in minutes.',
                  })
                  .exactOptional(),
                stop_displaying_content: z
                  .int()
                  .meta({
                    description:
                      'Stop displaying content {certain_duration} before a meeting is scheduled to begin. The value of this field indicates the duration in minutes.',
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'Display period object lets you define the number of minutes before or after the scheduled meeting time you would like the content to display.',
              })
              .exactOptional(),
            enable_digital_signage: z
              .boolean()
              .meta({
                description:
                  '[Indicates whether digital signage is on or off,](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_767fbb33-82a8-45a8-8392-a1bfa9687edd). <br>\n`true`: enable<br> `false`: disable',
              })
              .exactOptional(),
            layout: z
              .string()
              .meta({
                description:
                  'Set the [layout](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_4e25ddf3-8f97-4957-8f8b-99725f940fa7). The value of this field can be either `standard` or `video_content`.\n\n`standard`: Standard Center<br>\n`video_content`: Video + Content',
              })
              .exactOptional(),
            mute: z
              .boolean()
              .meta({
                description:
                  'Sound of all contents will be muted if the value of this field is set to `true`.',
              })
              .exactOptional(),
            play_list: z
              .array(
                z.object({
                  action: z
                    .enum(['add', 'update', 'delete'])
                    .meta({
                      description:
                        'Specify an action for the content list. The value can be one of the following:<br>\n`add`: Add another content list.<br>\n`update`: Update existing content list.<br>\n`delete`: Delete content list.\n',
                    })
                    .exactOptional(),
                  contents: z
                    .array(
                      z
                        .object({
                          content_id: z
                            .string()
                            .meta({ description: 'Content Id.' })
                            .exactOptional(),
                          duration: z
                            .int()
                            .meta({
                              description: 'Duration for how long the content will be displayed.',
                            })
                            .exactOptional(),
                          id: z.string().exactOptional(),
                          name: z
                            .string()
                            .meta({ description: 'Name of the content.' })
                            .exactOptional(),
                          order: z
                            .int()
                            .meta({ description: 'Order of the content in the display.' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Content list.' }),
                    )
                    .max(3)
                    .exactOptional(),
                  end_time: z
                    .string()
                    .meta({
                      description: 'Specify the display end time for the content list in GMT.',
                    })
                    .exactOptional(),
                  id: z
                    .string()
                    .meta({
                      description:
                        'Unique identifier of the content list. This field is only required if you would like to remove or update the content list.',
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ description: 'Name of the content list.' })
                    .exactOptional(),
                  start_time: z
                    .string()
                    .meta({
                      description: 'Specify the display start time for the content list in GMT.',
                    })
                    .exactOptional(),
                }),
              )
              .max(2)
              .meta({ description: 'Content list.' })
              .exactOptional(),
          })
          .exactOptional(),
        notification: z
          .object({
            audio_meet_usability_threshold: z
              .boolean()
              .meta({
                description:
                  'Send an alert when the audio echo test result meets usability threshold.',
              })
              .exactOptional(),
            audio_not_meet_usability_threshold: z
              .boolean()
              .meta({
                description:
                  'Send an alert when the audio echo test result does not meet usability threshold.',
              })
              .exactOptional(),
            battery_is_charging: z
              .boolean()
              .meta({ description: 'Send an alert when the battery starts charging.' })
              .exactOptional(),
            battery_low_and_not_charging: z
              .boolean()
              .meta({
                description:
                  'Send an alert when the battery of the controller or the scheduling display is low (at 20%) and is not being charged.',
              })
              .exactOptional(),
            battery_percentage: z
              .string()
              .meta({
                description:
                  'Specify a percentage so that an alert is sent when the battery is less than the {battery_percentage} that you specified.',
              })
              .exactOptional(),
            controller_scheduling_disconnected: z
              .boolean()
              .meta({
                description:
                  'Send an alert when the connection to the Controller or Scheduling Display cannot be detected.',
              })
              .exactOptional(),
            controller_scheduling_reconnected: z
              .boolean()
              .meta({
                description:
                  'Send an alert when the Controller or Scheduling Display can be detected again.',
              })
              .exactOptional(),
            cpu_usage_high_detected: z
              .boolean()
              .meta({ description: 'Send an alert when CPU usage is above 90%.' })
              .exactOptional(),
            mic_speaker_camera_disconnected: z
              .boolean()
              .meta({
                description:
                  'Send an alert when the mic, speaker or camera is disconnected in the Zoom Room.',
              })
              .exactOptional(),
            mic_speaker_camera_reconnected: z
              .boolean()
              .meta({
                description: 'Send an alert when the mic, speaker or camera is reconnected.',
              })
              .exactOptional(),
            network_unstable_detected: z
              .boolean()
              .meta({ description: 'Send an alert when low bandwidth network is detected' })
              .exactOptional(),
            sip_registration_failed: z
              .boolean()
              .meta({ description: 'Send an alert when SIP registration stops working. ' })
              .exactOptional(),
            sip_registration_re_enabled: z
              .boolean()
              .meta({ description: 'Send an alert after the SIP registration is re-enabled.' })
              .exactOptional(),
            zoom_room_come_back_online: z
              .boolean()
              .meta({
                description:
                  'Send an alert when the Zoom Room is online after previously being offline.',
              })
              .exactOptional(),
            zoom_room_display_disconnected: z
              .boolean()
              .meta({ description: 'Send an alert when the TV display is disconnected' })
              .exactOptional(),
            zoom_room_offline: z
              .boolean()
              .meta({
                description:
                  'Send an alert when the machine hosting the Zoom Room application has a network issue or cannot connect with the Controller.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              '[Notifications Settings](https://support.zoom.us/hc/en-us/articles/205394099-Zoom-Room-Alerts#h_b430b5f2-5150-4522-9c96-c77f22ab70bc) includes the circumstances in which the room sends an email alert to the support team to notify them of a potentially urgent issue. These issues can affect the operation of the room, but do not display on the TV screen. The email alert is sent to the email address specified in the Notification Email Recipients section. ',
          })
          .exactOptional(),
      }),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRoomsAccountSettings = os
  .route({
    method: 'PATCH',
    path: '/rooms/account_settings',
    tags: ['Rooms Account'],
    summary: 'Update Zoom Room account settings',
    description:
      'Update account settings applied for Zoom Rooms in a Zoom account. With this API, you can update either the **Account Meeting Settings** or the **Alert Settings** (Client Alert Settings and Notfication Settings) of the Zoom Rooms account by specifying the required setting type in the `setting_type` parameter. To update only **Alert Settings**, specify `alert` as the value of the `setting_type` query parameter and to update only **Account Meeting Settings**, specify `meeting` as the value of the `setting_type` query parameter.<br><br>\n**Prerequisites:**<br>\n* Zoom Room licenses\n* Owner or Admin privileges on the Zoom Account.<br>\n**Scopes:** `room:write:admin`<br> \n\n  **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
    successStatus: 204,
    successDescription:
      '**HTTP Status Code:** `204` **No Content**<br>\nSettings updated successfully.\n',
  })
  .input(z.object({ setting_type: z.string().default('meeting') }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoomsDigitalSignage = os
  .route({
    method: 'GET',
    path: '/rooms/digital_signage',
    tags: ['Rooms'],
    summary: 'List digital signage contents',
    description:
      'List information about existing [Zoom Rooms digital signage](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage) content in a Zoom account.<br> You can also access this information by logging into your Zoom account in the Zoom web portal and visiting the [Digital Signage Content](https://zoom.us/digitalsignage#/) page listed under **Room Management**.\n\n**Prerequisites:**\n* Pro or a higher account with Zoom Rooms.\n* Existing content files or folder in [Digital Signage Content](https://zoom.us/digitalsignage#/) page.\n\n\n',
    successDescription: '**HTTP Status Code:** `200` **OK**<br>\nList returned.',
  })
  .input(
    z.object({
      type: z.string().exactOptional(),
      folder_id: z.string().exactOptional(),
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
    z.object({
      contents: z
        .array(
          z.object({
            id: z
              .string()
              .meta({ description: 'Unique identifier of the content or the folder. ' })
              .exactOptional(),
            name: z
              .string()
              .meta({ description: 'Name of the content file or the folder.' })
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
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRoomsEvents = os
  .route({
    method: 'PATCH',
    path: '/rooms/events',
    tags: ['Rooms'],
    summary: 'Update E911 digital signage',
    description:
      'Display or hide E911 emergency alert text content from [Zoom Rooms digital signage](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage).\n\n**Scope:** `room:write:admin`\n\n**Prerequisites:**<br>\n* [Zoom Rooms](https://zoom.us/zoomrooms/software) 5.3.0 or higher\n* Zoom Rooms digital signage must be [enabled](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-Digital-Signage#h_767fbb33-82a8-45a8-8392-a1bfa9687edd)\n',
    successStatus: 202,
    successDescription: '**HTTP Status Code:** `202` <br>',
  })
  .input(
    z.xor([
      z
        .object({
          method: z
            .literal('zoomroom.emergency_alert_displayed')
            .meta({
              description:
                'To display the emergency content on the Zoom Rooms digital signage display, set the value of this field to be `zoomroom.emergency_alert_displayed`.',
            })
            .exactOptional(),
          params: z
            .object({
              content: z
                .string()
                .meta({ description: 'Provide the content to be displayed. ' })
                .exactOptional(),
              target_ids: z
                .array(z.string())
                .min(1)
                .max(10)
                .meta({
                  description:
                    "Provide one of the following IDs associated with the Zoom Room.<br>\n\n* `accountId`: Account ID of the Zoom account.<br> Provide account ID as the value of this field to display the alert content on all Zoom Rooms' displays in the account.<br><br>\n* `locationId`: Location ID. Get the value of this field by calling [List Zoom Rooms Locations API](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations).<br>Provide location ID as the value of this field to display the alert content on all Zoom Rooms' displays listed in the specified location.<br><br>\n* `roomId`: Unique identifier of the Zoom Room. Get the value of this field by calling [List Zoom Rooms API](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms/listzoomrooms). Provide room ID as the value of this field to display the alert content on a specific Zoom Rooms' display.",
                })
                .exactOptional(),
              target_type: z
                .enum(['account', 'location', 'room'])
                .meta({
                  description:
                    'Provide one of the following values for this field that is associated to the value you entered in the `target_ids` field. <br>\n* `account`\n* `location`\n* `room`',
                })
                .exactOptional(),
            })
            .exactOptional(),
        })
        .meta({
          description: 'Provide this request body to set and display the emergency alert content. ',
        }),
      z
        .object({
          method: z
            .literal('zoomroom.emergency_alert_removed')
            .meta({
              description:
                'To remove the emergency content from the Zoom Rooms digital signage display, set the value of this field to be `zoomroom.emergency_alert_removed`.',
            })
            .exactOptional(),
          params: z
            .object({
              event_id: z
                .string()
                .meta({ description: 'Unique identifier of the event. ' })
                .exactOptional(),
              target_ids: z
                .array(z.string())
                .min(1)
                .max(10)
                .meta({
                  description:
                    "Provide one of the following IDs associated with the Zoom Room.<br>\n\n* `accountId`: Account ID of the Zoom account.<br> Provide account ID as the value of this field to remove the alert content from all Zoom Rooms' displays in the account.<br><br>\n* `locationId`: Location ID. Get the value of this field by calling [List Zoom Rooms Locations API](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations).<br>Provide location ID as the value of this field to remove the alert content from all Zoom Rooms' displays listed in the specified location.<br><br>\n* `roomId`: Unique identifier of the Zoom Room. Get the value of this field by calling [List Zoom Rooms API](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms/listzoomrooms). Provide room ID as the value of this field to remove the alert content from a specific Zoom Rooms' display.",
                })
                .exactOptional(),
              target_type: z
                .enum(['account', 'location', 'room'])
                .meta({
                  description:
                    'Provide one of the following values for this field that is associated to the value you entered in the `target_ids` field. <br>\n* `account`\n* `location`\n* `room`',
                })
                .exactOptional(),
            })
            .exactOptional(),
        })
        .meta({
          description:
            "Provide this request body to remove the emergency alert content. Note that there won't be a response body for this request.",
        }),
    ]),
  )
  .output(
    z.object({
      event_id: z
        .string()
        .meta({
          description:
            'Unique identifier of the event related to the content being displayed. This field is only returned if you provided `zoomroom.emergency_alert_displayed` as the value of the `method` parameter.\n\nSave this response value and provide it as the value of the `event_id` request parameter when you need to remove the alert content using `zoomroom.emergency_alert_removed` method.',
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoomsLocations = os
  .route({
    method: 'GET',
    path: '/rooms/locations',
    tags: ['Rooms Location'],
    summary: 'List Zoom Room locations',
    description:
      'A Zoom account owner or a Zoom Room administrator can establish a [location hierarchy](https://support.zoom.us/hc/en-us/articles/115000342983-Zoom-Rooms-Location-Hierarchy) to help manage Zoom Rooms that are spread among a variety of locations. Use this API to list the different location types used for Zoom Rooms in an account.<br><br>\n**Prerequisites:**\n* Account owner or admin permissions.\n* Zoom Rooms Version 4.0 or higher<br><br>\n**Scopes:** `room:read:admin`<br> \n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
    successDescription:
      '**HTTP Status Code:** `200` **OK**<br>\nZoom Room locations listed successfully.\n',
  })
  .input(
    z.object({
      parent_location_id: z.string().exactOptional(),
      type: z.string().exactOptional(),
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
    z.object({
      locations: z
        .array(
          z.object({
            id: z
              .string()
              .meta({ description: 'Unique Identifier of the location.' })
              .exactOptional(),
            name: z.string().meta({ description: 'Name of the location.' }).exactOptional(),
            parent_location_id: z
              .string()
              .meta({
                description:
                  'ID (Unique Identifier) of the parent location. For instance, if a Zoom Room is located in Floor 1 of Building A, the location of Building A will be the parent location of Floor 1 and the parent_location_id of Floor 1 will be the ID of Building A.<br>\nThe value of parent_location_id of the top-level location (country) is the Account ID of the Zoom account.',
              })
              .exactOptional(),
            type: z
              .enum(['country', 'states', 'city', 'campus', 'building', 'floor'])
              .meta({
                description:
                  'The type of location. The value can be one of the following:\n`country`, `states`, `city`, `campus`, `building`, `floor`. ',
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
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRoomsLocations = os
  .route({
    method: 'POST',
    path: '/rooms/locations',
    tags: ['Rooms Location'],
    summary: 'Add a location',
    description:
      'Add a location to the [location hierarchial structure(s)](https://support.zoom.us/hc/en-us/articles/115000342983-Zoom-Rooms-Location-Hierarchy) of Zoom Rooms in an account.\n\n**Prerequisites:**\n* Account owner or admin permissions.\n* Zoom Rooms Version 4.0 or higher<br><br>\n**Scopes:** `room:write:admin`<br> \n\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
    successDescription: '**HTTP Status Code:** `200` **OK**<br>\nLocation added successfully.',
  })
  .input(
    z.object({
      name: z
        .string()
        .meta({
          description:
            "Name of the location. The name must be unique and shouldn't have already been used in the same account.",
        })
        .exactOptional(),
      parent_location_id: z
        .string()
        .meta({
          description:
            'The location ID of the location that is a level higher from the location that is being added.<br><br> For example, to add a City named "City 1" as the child location under a State named "State 1", you must provide the location ID of "State 1". This can be retrieved using the [List Zoom Room Locations](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations) API.',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      id: z
        .string()
        .meta({ description: 'Location ID: Unique Identifier of the location that was added.' })
        .exactOptional(),
      name: z.string().meta({ description: 'Name of the location.' }).exactOptional(),
      parent_location_id: z
        .string()
        .meta({ description: 'Unique Identifier of the parent location.' })
        .exactOptional(),
      type: z
        .enum(['country', 'states', 'city', 'campus', 'building', 'floor'])
        .meta({
          description:
            'Type of location. The value should be one of the following:<br>\n`country`, `states`, `city`, `campus`, `building`, `floor`.',
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoomsLocationsStructure = os
  .route({
    method: 'GET',
    path: '/rooms/locations/structure',
    tags: ['Rooms Location'],
    summary: 'Get Zoom Room location structure',
    description:
      'Get the [location hierarchial structure(s)](https://support.zoom.us/hc/en-us/articles/115000342983-Zoom-Rooms-Location-Hierarchy) applied on the Zoom Rooms in an account.<br><br>\n**Prerequisites:**<br>\n* Zoom Rooms version 4.0 or higher\n* Account owner or admin permissions<br>\n**Scopes:** `room:read:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
    successDescription:
      '**HTTP Status Code:** `200` **OK**<br>\nZoom Rooms location structure returned successfully.<br>\n',
  })
  .output(
    z.object({
      structures: z
        .array(z.string())
        .meta({ description: 'Hierarchial structure array of the Zoom Rooms location.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRoomsLocationsStructure = os
  .route({
    method: 'PATCH',
    path: '/rooms/locations/structure',
    tags: ['Rooms Location'],
    summary: 'Update Zoom Rooms location structure',
    description:
      'Update the [location hierarchial structure(s)](https://support.zoom.us/hc/en-us/articles/115000342983-Zoom-Rooms-Location-Hierarchy) applied on the Zoom Rooms in an account.<br><br>\n**Prerequisites:**<br>\n* Zoom Rooms version 4.0 or higher\n* Account owner or admin permissions<br>\n**Scopes:** `room:write:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
    successStatus: 204,
    successDescription:
      '**HTTP Status Code:** `204` **No Content**<br>\nLocation Structure updated successfully.',
  })
  .input(
    z.object({
      structures: z
        .array(z.string())
        .meta({
          description:
            'Location Structure. The value can be either one or a combination of the following strings separated by comma:\n`country`, `state`, `city`, `campus`, `building`, `floor`',
        })
        .exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoomsLocationsLocationId = os
  .route({
    method: 'GET',
    path: '/rooms/locations/{locationId}',
    tags: ['Rooms Location'],
    summary: 'Get Zoom Room location profile',
    description:
      'Each location type of the [Zoom Rooms location hierarchy](https://support.zoom.us/hc/en-us/articles/115000342983-Zoom-Rooms-Location-Hierarchy) has a profile page that includes information such as name of the location, address, support email, etc. Use this API to retrieve information about a specific Zoom Rooms location type such as information about the city where the Zoom Rooms is located.\n\n**Prerequisite:**<br>\n* Account owner or admin permission\n* Zoom Rooms version 4.0 or higher<br>\n**Scopes:** `room:read:admin`<br> \n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
    successDescription:
      '**HTTP Status Code:** `200` **OK**<br>\nZoom Rooms Location Profile returned successfully.',
  })
  .input(z.object({ locationId: z.string() }))
  .output(
    z.object({
      basic: z
        .object({
          address: z.string().meta({ description: 'Address' }).exactOptional(),
          'description ': z
            .string()
            .meta({ description: 'Description about the location.' })
            .exactOptional(),
          name: z.string().meta({ description: 'Name of the location type.' }).exactOptional(),
          required_code_to_ext: z
            .boolean()
            .meta({
              description:
                'Require code to exit out of your Zoom Rooms application to switch between other apps.\n',
            })
            .exactOptional(),
          room_passcode: z
            .string()
            .min(1)
            .max(16)
            .meta({
              description:
                '1-16 digit number or characters that is used to secure your Zoom Rooms application.',
            })
            .exactOptional(),
          support_email: z
            .email()
            .meta({ description: 'The email address to be used for reporting Zoom Room issues.\n' })
            .exactOptional(),
          support_phone: z
            .string()
            .meta({ description: 'The phone number to be used for reporting Zoom Room issues.\n' })
            .exactOptional(),
          timezone: z
            .string()
            .meta({ description: 'Timezone (only returned for location type - city).' })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRoomsLocationsLocationId = os
  .route({
    method: 'PATCH',
    path: '/rooms/locations/{locationId}',
    tags: ['Rooms Location'],
    summary: 'Update Zoom Room location profile',
    description:
      'Each location type of the [Zoom Rooms location hierarchy](https://support.zoom.us/hc/en-us/articles/115000342983-Zoom-Rooms-Location-Hierarchy) has a profile page that includes information such as name of the location, address, support email, etc. Use this API to update information about a specific Zoom Rooms location type such as information about the city where the Zoom Rooms is located.\n\n**Prerequisite:**<br>\n* Account owner or admin permission\n* Zoom Rooms version 4.0 or higher<br>\n**Scopes:** `room:write:admin`<br> \n\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
  })
  .input(
    z.object({
      locationId: z.string(),
      basic: z
        .object({
          address: z
            .string()
            .meta({ description: 'Address. Can only be updated for Campus and Building.' })
            .exactOptional(),
          'description ': z
            .string()
            .meta({ description: 'Description about the location.' })
            .exactOptional(),
          name: z.string().meta({ description: 'Name of the location type.' }).exactOptional(),
          required_code_to_ext: z
            .boolean()
            .meta({
              description:
                'Require code to exit out of your Zoom Rooms application to switch between other apps.\n',
            })
            .exactOptional(),
          room_passcode: z
            .string()
            .min(1)
            .max(16)
            .meta({
              description:
                '1-16 digit number or characters that is used to secure your Zoom Rooms application.',
            })
            .exactOptional(),
          support_email: z
            .email()
            .meta({ description: 'The email address to be used for reporting Zoom Room issues.\n' })
            .exactOptional(),
          support_phone: z
            .string()
            .meta({ description: 'The phone number to be used for reporting Zoom Room issues.\n' })
            .exactOptional(),
          timezone: z
            .string()
            .meta({ description: 'Timezone (can only be updated for location type - city).' })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRoomsLocationsLocationIdLocation = os
  .route({
    method: 'PUT',
    path: '/rooms/locations/{locationId}/location',
    tags: ['Rooms Location'],
    summary: 'Change the assigned parent location',
    description:
      'An account owner of a Zoom account can establish a [Zoom Rooms Location Hierarchy](https://support.zoom.us/hc/en-us/articles/115000342983-Zoom-Rooms-Location-Hierarchy) to better organize Zoom Rooms spread accross various location. The location can be structured in a hierarchy with Country being the top-level location, followed by city, campus, building, and floor. The location in the lower level in the hierarchy is considered as a child of the location that is a level above in the hierarchy. Use this API to change the parent location of a child location. <br><br> For instance, if the location hierarchy is structured in a way where there are two campuses (Campus 1, and Campus 2) in a City and Campus 1 consists of a building named Building 1 with a floor where Zoom Rooms are located, and you would like to rearrange the structure so that Building 1 along with its child locations (floor and Zoom Rooms) are relocated directly under Campus 2 instead of Campus 1, you must provide the location ID of Building 1 in the path parameter of this request and the location ID of Campus 2 as the value of `parent_location_id` in the  request body.<br><br>\n**Prerequisite:**<br>\n* Account owner or admin permission\n* Zoom Rooms version 4.0 or higher<br>\n**Scopes:** `room:write:admin`<br><br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
    successStatus: 204,
    successDescription:
      '**HTTP Status Code:** `204` **No Content**<br>\nLocation assigned successfully.',
  })
  .input(
    z.object({
      locationId: z.string(),
      parent_location_id: z
        .string()
        .meta({
          description:
            'Location ID of the new Parent Location under which you the child location will be positioned. This can be retrieved from the [List Zoom Room Locations](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations) API.',
        })
        .exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoomsLocationsLocationIdSettings = os
  .route({
    method: 'GET',
    path: '/rooms/locations/{locationId}/settings',
    tags: ['Rooms Location'],
    summary: 'Get location settings',
    description:
      'Get information on meeting or alert settings applied to Zoom Rooms located in a specific location. By default, only **Meeting Settings** are returned. To view only **Alert Settings**, specify `alert` as the value of the `setting_type` query parameter.<br><br>\n**Prerequisites:**<br>\n* Zoom Room licenses\n* Owner or Admin privileges on the Zoom Account.<br>\n**Scopes:** `room:read:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
    successDescription:
      '**HTTP Status Code:** `200` **OK**<br>\nZoom Room location settings returned successfully.',
  })
  .input(z.object({ locationId: z.string(), setting_type: z.string().default('meeting') }))
  .output(
    z.xor([
      z.object({
        meeting_security: z
          .object({
            encryption_type: z
              .enum(['enhanced_encryption', 'e2ee'])
              .meta({
                description:
                  'Specifies whether enhanced encryption or [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) is being used when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
              })
              .exactOptional(),
            end_to_end_encrypted_meetings: z
              .boolean()
              .meta({
                description:
                  'Allows use of end-to-end encryption for meetings. If set to `true`, the encryption type is specified in `encryption_type` field.',
              })
              .exactOptional(),
          })
          .exactOptional(),
        zoom_rooms: z
          .object({
            allow_multiple_content_sharing: z
              .boolean()
              .meta({
                description:
                  'Enable multiple participants to [share content simultaneously](https://support.zoom.us/hc/en-us/articles/360017767812-Sharing-Multiple-Screens-in-a-Zoom-Room) by default.',
              })
              .exactOptional(),
            audio_device_daily_auto_test: z
              .boolean()
              .meta({
                description:
                  'Enable [automated audio test](https://support.zoom.us/hc/en-us/articles/360000319683-Zoom-Rooms-Daily-Audio-Testing) to ensure high quality audio.',
              })
              .exactOptional(),
            auto_accept_incoming_call_and_fecc: z
              .boolean()
              .meta({
                description:
                  'Automatically accept incoming calls made from other Zoom Rooms or contacts in your account. Enabling this setting will also automatically allow far-end camera control.\n\nThis setting is returned only for location type - "country".',
              })
              .exactOptional(),
            auto_direct_sharing: z
              .boolean()
              .meta({
                description:
                  'Enable participants in a Zoom Room to share their laptop screen on the Zoom Room TV without entering a meeting ID or sharing code.',
              })
              .exactOptional(),
            auto_start_scheduled_meeting: z
              .boolean()
              .meta({
                description:
                  'Automatically start scheduled meetings according to the start time listed on the calendar associated with the room. A meeting alert will appear 10 minutes prior to the scheduled time on the TV.',
              })
              .exactOptional(),
            auto_stop_scheduled_meeting: z
              .boolean()
              .meta({
                description:
                  'Automatically stop the meeting at the end time as scheduled and listed in the calendar associated with the room. ',
              })
              .exactOptional(),
            count_attendees_number_in_room: z
              .boolean()
              .meta({
                description:
                  'Use facial detection technology to [determine and display the attendees count](https://support.zoom.us/hc/en-us/articles/360031027111-Count-Attendees-in-Zoom-Rooms) after meetings on Dashboard.\n',
              })
              .exactOptional(),
            display_feedback_survey: z
              .boolean()
              .meta({
                description:
                  'Display a [survey](https://support.zoom.us/hc/en-us/articles/214193146-End-of-Meeting-Attendee-Feedback) at the end of each meeting regarding the audio and video quality on the Zoom Rooms Controller.',
              })
              .exactOptional(),
            display_meeting_list: z
              .boolean()
              .meta({
                description:
                  ' Show the same information on the TV that is shown on the controller.',
              })
              .exactOptional(),
            display_top_banner: z
              .boolean()
              .meta({
                description:
                  'Allow to display room name, time and sharing key on the top portion of TV.',
              })
              .exactOptional(),
            encrypt_shared_screen_content: z
              .boolean()
              .meta({ description: 'Encrypt screen and content shared in meetings.' })
              .exactOptional(),
            hide_id_for_private_meeting: z
              .boolean()
              .meta({
                description:
                  'If enabled, the meeting host and meeting ID (in addition to the meeting topic) are hidden from the Zoom Rooms display for private meetings. This affects meetings that were originally scheduled as private, as well as public meetings that were transformed to private.',
              })
              .exactOptional(),
            hide_self_view: z
              .boolean()
              .meta({
                description:
                  'If enabled, you will not see your own video but other people in the meeting can still see your video.\n\nThis setting is returned only for location type - "country".',
              })
              .exactOptional(),
            lock_speaker_volume_control: z
              .boolean()
              .meta({
                description:
                  'Lock speaker volume control on controller.\n\nThis setting is returned only for location type - "country".',
              })
              .exactOptional(),
            send_whiteboard_to_internal_contact_only: z
              .boolean()
              .meta({
                description:
                  'Restrict[ sending Whiteboard sessions](https://support.zoom.us/hc/en-us/articles/115004797286-Using-the-Whiteboard-in-Zoom-Rooms-for-Touch#h_781274b3-5237-4320-8826-be2120b00e21) to contacts or internal users only.',
              })
              .exactOptional(),
            show_alert_before_meeting: z
              .boolean()
              .meta({
                description:
                  'If enabled, the upcoming meeting alert message will be shown on the TV display. The value of the `upcoming_meeting_alert` field should be set to `true` to use this field. ',
              })
              .exactOptional(),
            show_call_history_in_room: z
              .boolean()
              .meta({
                description:
                  'Allow users to see call history of joined meetings and phone calls from the Zoom Rooms controller.\n',
              })
              .exactOptional(),
            show_contact_list_on_controller: z
              .boolean()
              .meta({
                description:
                  'If enabled, you can invite participants from the contact list during a meeting or when starting a meeting',
              })
              .exactOptional(),
            show_non_video_participants: z
              .boolean()
              .meta({
                description:
                  'When enabled, meeting participants that are audio only or have their video turned off will also be shown on the Zoom Rooms display by default.',
              })
              .exactOptional(),
            start_airplay_manually: z
              .boolean()
              .meta({
                description:
                  'Require the AirPlay service to be [started by an administrator](https://support.zoom.us/hc/en-us/articles/204726885-Screen-Share-Using-Airplay-Mirroring#h_a342ad38-4e46-47a8-a1d9-cded3b144b39) rather than always being available.',
              })
              .exactOptional(),
            start_airplay_mirroring: z
              .boolean()
              .meta({
                description:
                  'Allow users to share content via Apple Screen Mirroring (called Airplay on iOS 11 or earlier) in Zoom Rooms',
              })
              .exactOptional(),
            start_hdmi_content_share_manualy: z
              .boolean()
              .meta({
                description:
                  'Disable automatic detection and enable manual content sharing from a device to a Zoom Room. Learn more [here](https://support.zoom.us/hc/en-us/articles/201504265-Wired-HDMI-Screen-Share-via-Capture-Device).\n\nThis setting is returned only for location type - "country".',
              })
              .exactOptional(),
            support_join_3rd_party_meeting: z
              .boolean()
              .meta({
                description:
                  'Integrate with Skype for Business, GoToMeeting, or WebEx and show the meeting dial-in button on the meeting list tab for Zoom Rooms Controllers.',
              })
              .exactOptional(),
            transform_meeting_to_private: z
              .boolean()
              .meta({
                description:
                  'If enabled, all meetings in this room will be treated as [private meetings](https://support.zoom.us/hc/en-us/articles/115001051063-Zoom-Rooms-Private-Meetings), and the Zoom Room will display "Your Name\'s Meeting" instead of the real meeting topic.',
              })
              .exactOptional(),
            upcoming_meeting_alert: z
              .boolean()
              .meta({
                description:
                  'If enabled, a reminder will display 10 minutes prior to the next scheduled meeting on the controller.',
              })
              .exactOptional(),
            voice_commands: z
              .boolean()
              .meta({
                description:
                  'Enable [voice commands](https://support.zoom.us/hc/en-us/articles/115000527983-Voice-Command-with-Zoom-Rooms) with Zoom Rooms.',
              })
              .exactOptional(),
            weekly_system_restart: z
              .boolean()
              .meta({
                description:
                  '[Restart](https://support.zoom.us/hc/en-us/articles/205418949-Zoom-Rooms-Weekly-System-Restart) the Zoom Rooms computer and controller once a week.',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
      z.object({
        client_alert: z
          .object({
            detect_bluetooth_microphone_error_alert: z
              .boolean()
              .meta({
                description:
                  'Display an alert message when an issue is detected with a bluetooth microphone.',
              })
              .exactOptional(),
            detect_bluetooth_speaker_error_alert: z
              .boolean()
              .meta({
                description:
                  'Display an alert message when an issue is detected with a bluetooth speaker.',
              })
              .exactOptional(),
            detect_camera_error_alert: z
              .boolean()
              .meta({
                description: 'Display an alert message when an issue is detected with a camera.',
              })
              .exactOptional(),
            detect_microphone_error_alert: z
              .boolean()
              .meta({
                description: 'Display an alert message when an issue is detected with microphone.',
              })
              .exactOptional(),
            detect_speaker_error_alert: z
              .boolean()
              .meta({
                description: 'Display an alert message when an issue is detected with a speaker.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'The Client Alert Settings section includes alerts that display on the TV screen of the Zoom Room. Disable these settings if you have deliberately disconnected one or more peripheral devices or have never enabled them. ',
          })
          .exactOptional(),
        digital_signage: z
          .object({
            banner: z
              .object({
                banner_room_name: z
                  .boolean()
                  .meta({ description: 'Display or hide banner room name.' })
                  .exactOptional(),
                banner_sharing_key: z
                  .boolean()
                  .meta({ description: 'Display or hide banner sharing key.' })
                  .exactOptional(),
                banner_time: z
                  .boolean()
                  .meta({ description: 'Display or hide time in the banner.' })
                  .exactOptional(),
              })
              .meta({
                description: 'Specifies the elements that you want to display in the top banner.',
              })
              .exactOptional(),
            display_period: z
              .object({
                start_displaying_content: z
                  .int()
                  .meta({
                    description:
                      'Start displaying digital signage content after certain duration after the meeting ends. The value of this field indicates the duration in minutes.',
                  })
                  .exactOptional(),
                stop_displaying_content: z
                  .int()
                  .meta({
                    description:
                      'Stop displaying content {certain_duration} before a meeting is scheduled to begin. The value of this field indicates the duration in minutes.',
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'Display period object lets you define the number of minutes before or after the scheduled meeting time you would like the content to display.',
              })
              .exactOptional(),
            enable_digital_signage: z
              .boolean()
              .meta({
                description:
                  '[Indicates whether digital signage is on or off,](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_767fbb33-82a8-45a8-8392-a1bfa9687edd). <br>\n`true`: enable<br> `false`: disable',
              })
              .exactOptional(),
            layout: z
              .string()
              .meta({
                description:
                  'Set the [layout](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_4e25ddf3-8f97-4957-8f8b-99725f940fa7). The value of this field can be either `standard` or `video_content`.\n\n`standard`: Standard Center<br>\n`video_content`: Video + Content',
              })
              .exactOptional(),
            mute: z
              .boolean()
              .meta({
                description:
                  'Sound of all contents will be muted if the value of this field is set to `true`.',
              })
              .exactOptional(),
            play_list: z
              .array(
                z.object({
                  action: z
                    .enum(['add', 'update', 'delete'])
                    .meta({
                      description:
                        'Specify an action for the content list. The value can be one of the following:<br>\n`add`: Add another content list.<br>\n`update`: Update existing content list.<br>\n`delete`: Delete content list.\n',
                    })
                    .exactOptional(),
                  contents: z
                    .array(
                      z
                        .object({
                          content_id: z
                            .string()
                            .meta({ description: 'Content Id.' })
                            .exactOptional(),
                          duration: z
                            .int()
                            .meta({
                              description: 'Duration for how long the content will be displayed.',
                            })
                            .exactOptional(),
                          id: z.string().exactOptional(),
                          name: z
                            .string()
                            .meta({ description: 'Name of the content.' })
                            .exactOptional(),
                          order: z
                            .int()
                            .meta({ description: 'Order of the content in the display.' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Content list.' }),
                    )
                    .max(3)
                    .exactOptional(),
                  end_time: z
                    .string()
                    .meta({
                      description: 'Specify the display end time for the content list in GMT.',
                    })
                    .exactOptional(),
                  id: z
                    .string()
                    .meta({
                      description:
                        'Unique identifier of the content list. This field is only required if you would like to remove or update the content list.',
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ description: 'Name of the content list.' })
                    .exactOptional(),
                  start_time: z
                    .string()
                    .meta({
                      description: 'Specify the display start time for the content list in GMT.',
                    })
                    .exactOptional(),
                }),
              )
              .max(2)
              .meta({ description: 'Content list.' })
              .exactOptional(),
          })
          .exactOptional(),
        notification: z
          .object({
            audio_meet_usability_threshold: z
              .boolean()
              .meta({
                description:
                  'Send an alert when the audio echo test result meets usability threshold.',
              })
              .exactOptional(),
            audio_not_meet_usability_threshold: z
              .boolean()
              .meta({
                description:
                  'Send an alert when the audio echo test result does not meet usability threshold.',
              })
              .exactOptional(),
            battery_is_charging: z
              .boolean()
              .meta({ description: 'Send an alert when the battery starts charging.' })
              .exactOptional(),
            battery_low_and_not_charging: z
              .boolean()
              .meta({
                description:
                  'Send an alert when the battery of the controller or the scheduling display is low (at 20%) and is not being charged.',
              })
              .exactOptional(),
            battery_percentage: z
              .string()
              .meta({
                description:
                  'Specify a percentage so that an alert is sent when the battery is less than the {battery_percentage} that you specified.',
              })
              .exactOptional(),
            controller_scheduling_disconnected: z
              .boolean()
              .meta({
                description:
                  'Send an alert when the connection to the Controller or Scheduling Display cannot be detected.',
              })
              .exactOptional(),
            controller_scheduling_reconnected: z
              .boolean()
              .meta({
                description:
                  'Send an alert when the Controller or Scheduling Display can be detected again.',
              })
              .exactOptional(),
            cpu_usage_high_detected: z
              .boolean()
              .meta({ description: 'Send an alert when CPU usage is above 90%.' })
              .exactOptional(),
            mic_speaker_camera_disconnected: z
              .boolean()
              .meta({
                description:
                  'Send an alert when the mic, speaker or camera is disconnected in the Zoom Room.',
              })
              .exactOptional(),
            mic_speaker_camera_reconnected: z
              .boolean()
              .meta({
                description: 'Send an alert when the mic, speaker or camera is reconnected.',
              })
              .exactOptional(),
            network_unstable_detected: z
              .boolean()
              .meta({ description: 'Send an alert when low bandwidth network is detected' })
              .exactOptional(),
            sip_registration_failed: z
              .boolean()
              .meta({ description: 'Send an alert when SIP registration stops working. ' })
              .exactOptional(),
            sip_registration_re_enabled: z
              .boolean()
              .meta({ description: 'Send an alert after the SIP registration is re-enabled.' })
              .exactOptional(),
            zoom_room_come_back_online: z
              .boolean()
              .meta({
                description:
                  'Send an alert when the Zoom Room is online after previously being offline.',
              })
              .exactOptional(),
            zoom_room_display_disconnected: z
              .boolean()
              .meta({ description: 'Send an alert when the TV display is disconnected' })
              .exactOptional(),
            zoom_room_offline: z
              .boolean()
              .meta({
                description:
                  'Send an alert when the machine hosting the Zoom Room application has a network issue or cannot connect with the Controller.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              '[Notifications Settings](https://support.zoom.us/hc/en-us/articles/205394099-Zoom-Room-Alerts#h_b430b5f2-5150-4522-9c96-c77f22ab70bc) includes the circumstances in which the room sends an email alert to the support team to notify them of a potentially urgent issue. These issues can affect the operation of the room, but do not display on the TV screen. The email alert is sent to the email address specified in the Notification Email Recipients section. ',
          })
          .exactOptional(),
      }),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRoomsLocationsLocationIdSettings = os
  .route({
    method: 'PATCH',
    path: '/rooms/locations/{locationId}/settings',
    tags: ['Rooms Location'],
    summary: 'Update location settings',
    description:
      'Update information on either meeting or alert settings applied to Zoom Rooms located in a specific location. To update **Alert Settings**, specify `alert` as the value of the `setting_type` query parameter. Similarly, to update **Meeting Settings**, specify `meeting` as the value of the `setting_type` query parameter.<br><br>\n**Prerequisites:**<br>\n* Zoom Room licenses\n* Owner or Admin privileges on the Zoom Account.<br>\n**Scopes:** `room:write:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
    successStatus: 204,
    successDescription:
      '**HTTP Status Code:** `204` **No Content**<br>\nLocation settings updated successfully.',
  })
  .input(z.object({ locationId: z.string(), setting_type: z.string().default('meeting') }))
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRoomsIdEvents = os
  .route({
    method: 'PATCH',
    path: '/rooms/{id}/events',
    tags: ['Rooms'],
    summary: 'Check-in or check-out of a Zoom Room',
    description:
      'The Zoom Rooms check-in feature helps maximize your room utilization. Use this API to either **check in** and confirm that you are utilizing the room reservation or to **check out** of the room so that the room gets released from the scheduled meeting and will be made available for others to use. Learn more from the [Using the Zoom Rooms check-in feature](https://support.zoom.us/hc/en-us/articles/360001147163-Using-the-Zoom-Rooms-check-in-feature) guide. \n\n**Prerequisites:**\n* [Zoom Rooms](https://support.zoom.us/hc/en-us/articles/207483343-Getting-started-with-Zoom-Rooms#:~:text=Zoom%20Rooms%20is%20a%20software,or%20from%20their%20mobile%20device) must have been set up for use for the account and must be online. \n* You must have access to the Calendar Integration APIs (either Microsoft Exchange or Google Calendar APIs) to get calendar information associated with the Room.\n\n**Scope:** `room:write:admin`',
    successStatus: 202,
    successDescription:
      '**HTTP Status Code:** `202` **Accepted**<br>\nRequest processed successfully.',
  })
  .input(
    z.object({
      id: z.string(),
      method: z
        .string()
        .meta({
          description:
            'The value of this field can be one of the following:<br>\n* zoomroom.check_in\n* zoomroom.check_out',
        })
        .exactOptional(),
      params: z
        .object({
          calendar_id: z
            .string()
            .meta({
              description:
                'This field is only required if Google Calendar is being used for the event associated with the Zoom Room. The value for this field can be retrieved by calling Google\'s [CalendarList:list API](https://developers.google.com/calendar/v3/reference/events/list) and referring to the "id" field included in the [calendarList resource](https://developers.google.com/calendar/v3/reference/calendarList#resource).\n\n ',
            })
            .exactOptional(),
          change_key: z
            .string()
            .meta({
              description:
                "This field is required only for Microsoft Exchange or Office 365  calendar. The change key represents the specific version of the calendar item and can be retrieved by using Microsoft's [FindItem Operation](https://docs.microsoft.com/en-us/exchange/client-developer/web-service-reference/finditem-operation) and referring to the ChangeKey field of the ItemId Element included in the operation response.<br>",
            })
            .exactOptional(),
          event_id: z
            .string()
            .meta({
              description:
                'Unique Identifier of the calendar event associated with the Zoom Room.<br><br>If the calendar integration being used is Microsoft Exchange, the value for this field can be retrieved by using Microsoft\'s [FindItem Operation](https://docs.microsoft.com/en-us/exchange/client-developer/web-service-reference/finditem-operation) and referring to the Id field of the ItemId Element included in the operation response.<br><br>If the Google calendar integration was used for this event, the event_id can be retrieved by calling Google\'s [Events:list API](https://developers.google.com/calendar/v3/reference/events/list) and referring to the "id" field included in the [events resource](https://developers.google.com/calendar/v3/reference/events#resource).\n\n',
            }),
          resource_email: z
            .email()
            .meta({
              description:
                'This field is only required for Microsoft Exchange / Office 365 Calendar. It is the [resource mailbox](https://support.microsoft.com/en-us/help/10063/creating-and-managing-resource-mailboxes-in-office-365) associated with the calendar.',
            })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoomsRoomId = os
  .route({
    method: 'GET',
    path: '/rooms/{roomId}',
    tags: ['Rooms'],
    summary: 'Get Zoom Room profile',
    description:
      '\nZoom Rooms is a software-based room system that provides an integrated experience for audio conferencing, wireless screen sharing and video conferencing. Use this API to get detailed information on a specific Zoom Room in a Zoom account.\n\n**Prerequisites:**<br>\n* Pro or a higher plan with [Zoom Room](https://zoom.us/zoomrooms) license.<br>\n**Scopes**: `room:read:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
    successDescription:
      '**HTTP Status Code:** `200` **OK**<br>\nZoom Room profile returned successfully.',
  })
  .input(z.object({ roomId: z.string() }))
  .output(
    z.object({
      basic: z
        .object({
          activation_code: z
            .string()
            .meta({
              description:
                'Activation Code is the code that is used to complete the setup of the Zoom Room.',
            })
            .exactOptional(),
          hide_room_in_contacts: z
            .boolean()
            .meta({ description: 'Hide this Zoom Room from your Contact List. ' })
            .exactOptional(),
          name: z.string().meta({ description: 'Name of the Zoom Room.' }).exactOptional(),
          required_code_to_ext: z
            .boolean()
            .meta({
              description:
                'Require code to exit out of Zoom Rooms application to switch between other apps.\n',
            })
            .exactOptional(),
          room_passcode: z
            .string()
            .min(1)
            .max(16)
            .meta({
              description:
                '1-16 digit number or characters that is used to secure your Zoom Rooms application. This code must be entered on your Zoom Room Controller to change settings or sign out.',
            })
            .exactOptional(),
          support_email: z
            .email()
            .meta({ description: 'The email address to be used for reporting Zoom Room issues.' })
            .exactOptional(),
          support_phone: z
            .string()
            .meta({ description: 'The phone number to be used for reporting Zoom Room issues.\n' })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRoomsRoomId = os
  .route({
    method: 'DELETE',
    path: '/rooms/{roomId}',
    tags: ['Rooms'],
    summary: 'Delete a Zoom Room',
    description:
      '[Remove](https://support.zoom.us/hc/en-us/articles/360033432032-Zoom-Room-Device-Profiles#h_e55b2092-c418-4b02-819f-44de51448900) a specific Zoom Room profile from a Zoom account.<br><br>\n**Prerequisites:**<br>\n* Pro or a higher plan with [Zoom Room](https://zoom.us/zoomrooms) license.<br>\n**Scopes**: `room:write:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
    successStatus: 204,
    successDescription:
      '**HTTP Status Code:** `204` **No Content** <br>\nZoom Room deleted successfully.\n',
  })
  .input(z.object({ roomId: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRoomsRoomId = os
  .route({
    method: 'PATCH',
    path: '/rooms/{roomId}',
    tags: ['Rooms'],
    summary: 'Update a Zoom Room profile',
    description:
      'Update basic information on a specific Zoom Room in a Zoom account.<br>\n\n**Prerequisites:**<br>\n* Pro or a higher plan with [Zoom Room](https://zoom.us/zoomrooms) license.<br>\n**Scopes**: `room:write:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
    successStatus: 204,
    successDescription:
      '**HTTP Status Code:** `204` **No Content**<br>\nRoom Profile information updated successfully.\n',
  })
  .input(
    z.object({
      roomId: z.string(),
      basic: z
        .object({
          hide_room_in_contacts: z
            .boolean()
            .meta({ description: 'Hide this Zoom Room from your Contact List. ' })
            .exactOptional(),
          name: z.string().meta({ description: 'Name of the Zoom Room.' }).exactOptional(),
          required_code_to_ext: z
            .boolean()
            .meta({
              description:
                'Require code to exit out of Zoom Rooms application to switch between other apps.\n',
            })
            .exactOptional(),
          room_passcode: z
            .string()
            .min(1)
            .max(16)
            .meta({
              description:
                '1-16 digit number or characters that is used to secure your Zoom Rooms application. This code must be entered on your Zoom Room Controller to change settings or sign out.',
            })
            .exactOptional(),
          support_email: z
            .email()
            .meta({ description: 'The email address to be used for reporting Zoom Room issues.' })
            .exactOptional(),
          support_phone: z
            .string()
            .meta({ description: 'The phone number to be used for reporting Zoom Room issues.\n' })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoomsRoomIdDevices = os
  .route({
    method: 'GET',
    path: '/rooms/{roomId}/devices',
    tags: ['Rooms'],
    summary: 'List Zoom Room devices',
    description:
      'List information about the devices that are being used for a specific [Zoom Room](https://support.zoom.us/hc/en-us/articles/207483343-Getting-Started-with-Zoom-Rooms) in an account.\n\n**Prerequisites:**<br>\n* Pro or a higher plan with [Zoom Room](https://zoom.us/zoomrooms) license.<br>\n* Account owner or admin permissions.\n**Scopes**: `room:read:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
    successDescription: '**HTTP Status Code:** `200` **OK**\nDevices listed successfully.',
  })
  .input(z.object({ roomId: z.string() }))
  .output(
    z.object({
      devices: z
        .array(
          z.object({
            app_version: z
              .string()
              .meta({ description: 'App version of Zoom Rooms.' })
              .exactOptional(),
            device_system: z
              .string()
              .meta({ description: 'Operating system of the device.' })
              .exactOptional(),
            device_type: z
              .enum([
                'Zoom Rooms Computer',
                'Controller',
                'Scheduling Display',
                'Zoom Rooms Control System',
                'Companion Whiteboard',
              ])
              .meta({
                description:
                  'Type of the device. The value of this field can be one of the following:<br>`Zoom Rooms Computer`,<br> `Controller`, `Scheduling Display`, `Zoom Rooms Control System`, `Companion Whiteboard`',
              })
              .exactOptional(),
            id: z
              .string()
              .meta({ description: 'Unique identifier of the device.' })
              .exactOptional(),
            room_name: z.string().meta({ description: 'Name of the Zoom Room.' }).exactOptional(),
            status: z
              .enum(['Online', 'Offline'])
              .meta({
                description: 'Status of the device. The value can be either `Online` or `Offline`.',
              })
              .exactOptional(),
          }),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRoomsRoomIdDevicesDeviceIdAppVersion = os
  .route({
    method: 'PUT',
    path: '/rooms/{roomId}/devices/{deviceId}/app_version',
    tags: ['Rooms Devices'],
    summary: "Change Zoom Rooms' app version",
    description:
      '[Upgrade](https://support.zoom.us/hc/en-us/articles/204675449-Upgrade-or-Downgrade-Zoom-Rooms-Software#h_1751c48a-644e-4a60-b96a-31ec77c616e6) or [downgrade](https://support.zoom.us/hc/en-us/articles/204675449-Upgrade-or-Downgrade-Zoom-Rooms-Software#h_d97349d6-9253-484c-af80-350475026524) the version of Zoom Rooms App installed in your Mac or Windows device.\n\n**Prerequisites:**<br>\n* Pro or a higher account with Zoom Rooms.\n* Zoom Rooms software must be installed either on a Mac or a Windows device. This API does not support other devices.',
    successStatus: 204,
    successDescription:
      '**HTTP Status Code:** `204` **No Content** <br>\nRequest processed successfully.',
  })
  .input(
    z.object({
      roomId: z.string(),
      deviceId: z.string(),
      action: z
        .enum(['upgrade', 'downgrade', 'cancel'])
        .meta({
          description:
            'Specify one of the following values for this field:\n\n`upgrade`: Upgrade to the latest Zoom Rooms App Version.<br>\n`downgrade`: Downgrade the Zoom Rooms App Version.<br>\n`cancel`: Cancel an ongoing upgrade or downgrade process.',
        })
        .exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRoomsRoomIdLocation = os
  .route({
    method: 'PUT',
    path: '/rooms/{roomId}/location',
    tags: ['Rooms'],
    summary: "Change a Zoom Room's location",
    description:
      'An account owner of a Zoom account can establish a [Zoom Rooms Location Hierarchy](https://support.zoom.us/hc/en-us/articles/115000342983-Zoom-Rooms-Location-Hierarchy) to better organize Zoom Rooms spread accress various location. The location can be structured in a hierarchy with Country being the top-level location, followed by city, campus, building, and floor. Use this API to assign a new location for a Zoom Room. Note that the Zoom Room can be assigned only to the lowest level location available in the hierarchy.\n**Prerequisite:**<br>\n* Account owner or admin permission\n* Zoom Rooms version 4.0 or higher<br>\n**Scopes:** `room:write:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
    successStatus: 204,
    successDescription:
      '**HTTP Status Code:** `204` **No Content**<br>\nLocation of the Zoom Room changed successfully.',
  })
  .input(
    z.object({
      roomId: z.string(),
      location_id: z
        .string()
        .meta({
          description:
            'Location ID of the location where Zoom Room is to be assigned. This can be retrieved from the `id` property in the response of [List Zoom Rooms Locations](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations) API.',
        })
        .exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoomsRoomIdSettings = os
  .route({
    method: 'GET',
    path: '/rooms/{roomId}/settings',
    tags: ['Rooms'],
    summary: 'Get Zoom Room settings',
    description:
      'Get information on meeting or alert settings applied to a specific Zoom Room. By default, only **Meeting Settings** are returned. To view only **Alert Settings**, specify `alert` as the value of the `setting_type` query parameter.<br>\n**Prerequisites:**<br>\n* Zoom Room licenses\n* Owner or Admin privileges on the Zoom Account.<br>\n**Scopes:** `room:read:admin`\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br> ',
    successDescription:
      '**HTTP Status Code:** `200` **OK**<br>\nZoom Room settings returned successfully.',
  })
  .input(z.object({ roomId: z.string(), setting_type: z.string().default('meeting') }))
  .output(
    z.xor([
      z.object({
        meeting_security: z
          .object({
            encryption_type: z
              .enum(['enhanced_encryption', 'e2ee'])
              .meta({
                description:
                  'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
              })
              .exactOptional(),
            end_to_end_encrypted_meetings: z
              .boolean()
              .meta({
                description:
                  'Allow use of end-to-end encryption for meetings. If set to `true`, you can specify the encryption type in `encryption_type` field.',
              })
              .exactOptional(),
          })
          .exactOptional(),
        zoom_rooms: z
          .object({
            allow_multiple_content_sharing: z
              .boolean()
              .meta({
                description:
                  'Enable multiple participants to [share content simultaneously](https://support.zoom.us/hc/en-us/articles/360017767812-Sharing-Multiple-Screens-in-a-Zoom-Room) by default.',
              })
              .exactOptional(),
            audio_device_daily_auto_test: z
              .boolean()
              .meta({
                description:
                  'Enable [automated audio test](https://support.zoom.us/hc/en-us/articles/360000319683-Zoom-Rooms-Daily-Audio-Testing) to ensure high quality audio.',
              })
              .exactOptional(),
            auto_direct_sharing: z
              .boolean()
              .meta({
                description:
                  'Enable participants in a Zoom Room to share their laptop screen on the Zoom Room TV without entering a meeting ID or sharing code.',
              })
              .exactOptional(),
            auto_start_scheduled_meeting: z
              .boolean()
              .meta({
                description:
                  'Automatically start scheduled meetings according to the start time listed on the calendar associated with the room. A meeting alert will appear 10 minutes prior to the scheduled time on the TV.',
              })
              .exactOptional(),
            auto_stop_scheduled_meeting: z
              .boolean()
              .meta({
                description:
                  'Automatically stop the meeting at the end time as scheduled and listed in the calendar associated with the room. ',
              })
              .exactOptional(),
            count_attendees_number_in_room: z
              .boolean()
              .meta({
                description:
                  'Use facial detection technology to [determine and display the attendees count](https://support.zoom.us/hc/en-us/articles/360031027111-Count-Attendees-in-Zoom-Rooms) after meetings on Dashboard.\n',
              })
              .exactOptional(),
            display_feedback_survey: z
              .boolean()
              .meta({
                description:
                  'Display a [survey](https://support.zoom.us/hc/en-us/articles/214193146-End-of-Meeting-Attendee-Feedback) at the end of each meeting regarding the audio and video quality on the Zoom Rooms Controller.',
              })
              .exactOptional(),
            display_meeting_list: z
              .boolean()
              .meta({
                description:
                  ' Show the same information on the TV that is shown on the controller.',
              })
              .exactOptional(),
            display_top_banner: z
              .boolean()
              .meta({
                description:
                  'Allow to display room name, time and sharing key on the top portion of TV.',
              })
              .exactOptional(),
            encrypt_shared_screen_content: z
              .boolean()
              .meta({ description: 'Encrypt screen and content shared in meetings.' })
              .exactOptional(),
            hide_id_for_private_meeting: z
              .boolean()
              .meta({
                description:
                  'If enabled, the meeting host and meeting ID (in addition to the meeting topic) are hidden from the Zoom Rooms display for private meetings. This affects meetings that were originally scheduled as private, as well as public meetings that were transformed to private.',
              })
              .exactOptional(),
            hide_share_instruction: z
              .boolean()
              .meta({ description: 'Hide share instructions from TV.' })
              .exactOptional(),
            send_whiteboard_to_internal_contact_only: z
              .boolean()
              .meta({
                description:
                  'Restrict[ sending Whiteboard sessions](https://support.zoom.us/hc/en-us/articles/115004797286-Using-the-Whiteboard-in-Zoom-Rooms-for-Touch#h_781274b3-5237-4320-8826-be2120b00e21) to contacts or internal users only.',
              })
              .exactOptional(),
            show_alert_before_meeting: z
              .boolean()
              .meta({
                description:
                  'If enabled, the upcoming meeting alert message will be shown on the TV display. The value of the `upcoming_meeting_alert` field should be set to `true` to use this field. ',
              })
              .exactOptional(),
            show_call_history_in_room: z
              .boolean()
              .meta({
                description:
                  'Allow users to see call history of joined meetings and phone calls from the Zoom Rooms controller.\n',
              })
              .exactOptional(),
            show_contact_list_on_controller: z
              .boolean()
              .meta({
                description:
                  'If enabled, you can invite participants from the contact list during a meeting or when starting a meeting',
              })
              .exactOptional(),
            show_non_video_participants: z
              .boolean()
              .meta({
                description:
                  'When enabled, meeting participants that are audio only or have their video turned off will also be shown on the Zoom Rooms display by default.',
              })
              .exactOptional(),
            start_airplay_manually: z
              .boolean()
              .meta({
                description:
                  'Require the AirPlay service to be [started by an administrator](https://support.zoom.us/hc/en-us/articles/204726885-Screen-Share-Using-Airplay-Mirroring#h_a342ad38-4e46-47a8-a1d9-cded3b144b39) rather than always being available.',
              })
              .exactOptional(),
            start_airplay_mirroring: z
              .boolean()
              .meta({
                description:
                  'Allow users to share content via Apple Screen Mirroring (called Airplay on iOS 11 or earlier) in Zoom Rooms',
              })
              .exactOptional(),
            support_join_3rd_party_meeting: z
              .boolean()
              .meta({
                description:
                  'Integrate with Skype for Business, GoToMeeting, or WebEx and show the meeting dial-in button on the meeting list tab for Zoom Rooms Controllers.',
              })
              .exactOptional(),
            transform_meeting_to_private: z
              .boolean()
              .meta({
                description:
                  'If enabled, all meetings in this room will be treated as [private meetings](https://support.zoom.us/hc/en-us/articles/115001051063-Zoom-Rooms-Private-Meetings), and the Zoom Room will display "Your Name\'s Meeting" instead of the real meeting topic.',
              })
              .exactOptional(),
            upcoming_meeting_alert: z
              .boolean()
              .meta({
                description:
                  'If enabled, a reminder will display 10 minutes prior to the next scheduled meeting on the controller.',
              })
              .exactOptional(),
            weekly_system_restart: z
              .boolean()
              .meta({
                description:
                  '[Restart](https://support.zoom.us/hc/en-us/articles/205418949-Zoom-Rooms-Weekly-System-Restart) the Zoom Rooms computer and controller once a week.',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
      z.object({
        client_alert: z
          .object({
            detect_bluetooth_microphone_error_alert: z
              .boolean()
              .meta({
                description:
                  'Display an alert message when an issue is detected with a bluetooth microphone.',
              })
              .exactOptional(),
            detect_bluetooth_speaker_error_alert: z
              .boolean()
              .meta({
                description:
                  'Display an alert message when an issue is detected with a bluetooth speaker.',
              })
              .exactOptional(),
            detect_camera_error_alert: z
              .boolean()
              .meta({
                description: 'Display an alert message when an issue is detected with a camera.',
              })
              .exactOptional(),
            detect_microphone_error_alert: z
              .boolean()
              .meta({
                description: 'Display an alert message when an issue is detected with microphone.',
              })
              .exactOptional(),
            detect_speaker_error_alert: z
              .boolean()
              .meta({
                description: 'Display an alert message when an issue is detected with a speaker.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'The Client Alert Settings section includes alerts that display on the TV screen of the Zoom Room. Disable these settings if you have deliberately disconnected one or more peripheral devices or have never enabled them. ',
          })
          .exactOptional(),
        digital_signage: z
          .object({
            banner: z
              .object({
                banner_room_name: z
                  .boolean()
                  .meta({ description: 'Display or hide banner room name.' })
                  .exactOptional(),
                banner_sharing_key: z
                  .boolean()
                  .meta({ description: 'Display or hide banner sharing key.' })
                  .exactOptional(),
                banner_time: z
                  .boolean()
                  .meta({ description: 'Display or hide time in the banner.' })
                  .exactOptional(),
              })
              .meta({
                description: 'Specifies the elements that you want to display in the top banner.',
              })
              .exactOptional(),
            display_period: z
              .object({
                start_displaying_content: z
                  .int()
                  .meta({
                    description:
                      'Start displaying digital signage content after certain duration after the meeting ends. The value of this field indicates the duration in minutes.',
                  })
                  .exactOptional(),
                stop_displaying_content: z
                  .int()
                  .meta({
                    description:
                      'Stop displaying content {certain_duration} before a meeting is scheduled to begin. The value of this field indicates the duration in minutes.',
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'Display period object lets you define the number of minutes before or after the scheduled meeting time you would like the content to display.',
              })
              .exactOptional(),
            enable_digital_signage: z
              .boolean()
              .meta({
                description:
                  '[Indicates whether digital signage is on or off,](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_767fbb33-82a8-45a8-8392-a1bfa9687edd). <br>\n`true`: enable<br> `false`: disable',
              })
              .exactOptional(),
            layout: z
              .string()
              .meta({
                description:
                  'Set the [layout](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_4e25ddf3-8f97-4957-8f8b-99725f940fa7). The value of this field can be either `standard` or `video_content`.\n\n`standard`: Standard Center<br>\n`video_content`: Video + Content',
              })
              .exactOptional(),
            mute: z
              .boolean()
              .meta({
                description:
                  'Sound of all contents will be muted if the value of this field is set to `true`.',
              })
              .exactOptional(),
            play_list: z
              .array(
                z.object({
                  action: z
                    .enum(['add', 'update', 'delete'])
                    .meta({
                      description:
                        'Specify an action for the content list. The value can be one of the following:<br>\n`add`: Add another content list.<br>\n`update`: Update existing content list.<br>\n`delete`: Delete content list.\n',
                    })
                    .exactOptional(),
                  contents: z
                    .array(
                      z
                        .object({
                          content_id: z
                            .string()
                            .meta({ description: 'Content Id.' })
                            .exactOptional(),
                          duration: z
                            .int()
                            .meta({
                              description: 'Duration for how long the content will be displayed.',
                            })
                            .exactOptional(),
                          id: z.string().exactOptional(),
                          name: z
                            .string()
                            .meta({ description: 'Name of the content.' })
                            .exactOptional(),
                          order: z
                            .int()
                            .meta({ description: 'Order of the content in the display.' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Content list.' }),
                    )
                    .max(3)
                    .exactOptional(),
                  end_time: z
                    .string()
                    .meta({
                      description: 'Specify the display end time for the content list in GMT.',
                    })
                    .exactOptional(),
                  id: z
                    .string()
                    .meta({
                      description:
                        'Unique identifier of the content list. This field is only required if you would like to remove or update the content list.',
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ description: 'Name of the content list.' })
                    .exactOptional(),
                  start_time: z
                    .string()
                    .meta({
                      description: 'Specify the display start time for the content list in GMT.',
                    })
                    .exactOptional(),
                }),
              )
              .max(2)
              .meta({ description: 'Content list.' })
              .exactOptional(),
          })
          .exactOptional(),
        notification: z
          .object({
            audio_meet_usability_threshold: z
              .boolean()
              .meta({
                description:
                  'Send an alert when the audio echo test result meets usability threshold.',
              })
              .exactOptional(),
            audio_not_meet_usability_threshold: z
              .boolean()
              .meta({
                description:
                  'Send an alert when the audio echo test result does not meet usability threshold.',
              })
              .exactOptional(),
            battery_is_charging: z
              .boolean()
              .meta({ description: 'Send an alert when the battery starts charging.' })
              .exactOptional(),
            battery_low_and_not_charging: z
              .boolean()
              .meta({
                description:
                  'Send an alert when the battery of the controller or the scheduling display is low (at 20%) and is not being charged.',
              })
              .exactOptional(),
            battery_percentage: z
              .string()
              .meta({
                description:
                  'Specify a percentage so that an alert is sent when the battery is less than the {battery_percentage} that you specified.',
              })
              .exactOptional(),
            controller_scheduling_disconnected: z
              .boolean()
              .meta({
                description:
                  'Send an alert when the connection to the Controller or Scheduling Display cannot be detected.',
              })
              .exactOptional(),
            controller_scheduling_reconnected: z
              .boolean()
              .meta({
                description:
                  'Send an alert when the Controller or Scheduling Display can be detected again.',
              })
              .exactOptional(),
            cpu_usage_high_detected: z
              .boolean()
              .meta({ description: 'Send an alert when CPU usage is above 90%.' })
              .exactOptional(),
            mic_speaker_camera_disconnected: z
              .boolean()
              .meta({
                description:
                  'Send an alert when the mic, speaker or camera is disconnected in the Zoom Room.',
              })
              .exactOptional(),
            mic_speaker_camera_reconnected: z
              .boolean()
              .meta({
                description: 'Send an alert when the mic, speaker or camera is reconnected.',
              })
              .exactOptional(),
            network_unstable_detected: z
              .boolean()
              .meta({ description: 'Send an alert when low bandwidth network is detected' })
              .exactOptional(),
            sip_registration_failed: z
              .boolean()
              .meta({ description: 'Send an alert when SIP registration stops working. ' })
              .exactOptional(),
            sip_registration_re_enabled: z
              .boolean()
              .meta({ description: 'Send an alert after the SIP registration is re-enabled.' })
              .exactOptional(),
            zoom_room_come_back_online: z
              .boolean()
              .meta({
                description:
                  'Send an alert when the Zoom Room is online after previously being offline.',
              })
              .exactOptional(),
            zoom_room_display_disconnected: z
              .boolean()
              .meta({ description: 'Send an alert when the TV display is disconnected' })
              .exactOptional(),
            zoom_room_offline: z
              .boolean()
              .meta({
                description:
                  'Send an alert when the machine hosting the Zoom Room application has a network issue or cannot connect with the Controller.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              '[Notifications Settings](https://support.zoom.us/hc/en-us/articles/205394099-Zoom-Room-Alerts#h_b430b5f2-5150-4522-9c96-c77f22ab70bc) includes the circumstances in which the room sends an email alert to the support team to notify them of a potentially urgent issue. These issues can affect the operation of the room, but do not display on the TV screen. The email alert is sent to the email address specified in the Notification Email Recipients section. ',
          })
          .exactOptional(),
      }),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRoomsRoomIdSettings = os
  .route({
    method: 'PATCH',
    path: '/rooms/{roomId}/settings',
    tags: ['Rooms'],
    summary: 'Update Zoom Room settings',
    description:
      'Update either meeting or alert settings applied to a specific Zoom Room. To update **Alert Settings**, specify `alert` as the value of the `setting_type` query parameter. To update **Meeting Settings**, specify `meeting` as the value of the `setting_type` query parameter.<br>\n**Prerequisites:**<br>\n* Zoom Room licenses\n* Owner or Admin privileges on the Zoom Account.<br>\n**Scopes:** `room:write:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
    successStatus: 204,
    successDescription:
      '**HTTP Status Code:** `204` **No Content**<br>\nSettings updated successfully. ',
  })
  .input(z.object({ roomId: z.string(), setting_type: z.string().exactOptional() }))
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
