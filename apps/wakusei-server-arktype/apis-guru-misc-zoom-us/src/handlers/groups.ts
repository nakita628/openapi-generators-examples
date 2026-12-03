import { os } from '@orpc/server'
import { type } from 'arktype'

export const getGroups = os
  .route({
    method: 'GET',
    path: '/groups',
    tags: ['Groups'],
    summary: 'List groups',
    description:
      'List [groups](https://support.zoom.us/hc/en-us/articles/204519819-Group-Management-) under an account.\n\n**Prerequisite**: Pro or higher account.<br>\n**Scopes**: `group:read:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
    successDescription:
      '**HTTP Status Code:** `200`<br>\nList of groups returned.<br>\n**Error Code:** `200`\nOnly available for paid accounts.',
  })
  .output(
    type({
      'groups?': type(
        type(type({ 'id?': type('string').describe('Group ID.') })).and(
          type({
            'name?': type('string').describe('Group name.'),
            'total_members?': type('number.integer').describe(
              'Total number of members in this group.',
            ),
          }).describe('Group object.'),
        ),
      )
        .array()
        .describe('List of Group objects.'),
      'total_records?': type('number.integer').describe('Total records.'),
    }).describe('List of Groups.'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroups = os
  .route({
    method: 'POST',
    path: '/groups',
    tags: ['Groups'],
    summary: 'Create a group',
    description:
      'Create a [group](https://support.zoom.us/hc/en-us/articles/204519819-Group-Management-) under an account. \n\nYou can add a maximum of 100 groups in one account per day. If you go over, you will get an error. You can add a maximum of 5000 groups in one account.\n\n**Prerequisite**: Pro or higher account.<br>\n**Scopes**: `group:write:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
    successDescription: '**Error Code:** `200`<br>\nOnly available for Paid account,{accountId}',
  })
  .input(type({ 'name?': type('string').describe('Group name.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupsGroupId = os
  .route({
    method: 'GET',
    path: '/groups/{groupId}',
    tags: ['Groups'],
    summary: 'Get a group',
    description:
      'Get a [group](https://support.zoom.us/hc/en-us/articles/204519819-Group-Management-) under an account.\n\n**Prerequisite**: Pro, Business, or Education account<br>\n**Scopes**: `group:read:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
    successDescription:
      '**HTTP Status Code:** `200`<br> Group returned.<br>\n**Error Code:** `200`<br>\nOnly available for Paid account,{accountId}.',
  })
  .input(type({ groupId: type('string') }))
  .output(
    type({
      'id?': type('string').describe('Group ID.'),
      'name?': type('string').describe('Group name.'),
      'total_members?': type('number.integer').describe('Total count of members in the group.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGroupsGroupId = os
  .route({
    method: 'DELETE',
    path: '/groups/{groupId}',
    tags: ['Groups'],
    summary: 'Delete a group',
    description:
      'Delete a [group](https://support.zoom.us/hc/en-us/articles/204519819-Group-Management-).\n\n**Prerequisite**: Pro, Business, or Education account<br>\n**Scopes**: `group:write:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
    successDescription: '**Error Code:** `200`<br>\nOnly available for Paid account,{accountId}.',
  })
  .input(type({ groupId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchGroupsGroupId = os
  .route({
    method: 'PATCH',
    path: '/groups/{groupId}',
    tags: ['Groups'],
    summary: 'Update a group',
    description:
      'Update a [group](https://support.zoom.us/hc/en-us/articles/204519819-Group-Management-) under your account.\n\n**Prerequisite**: Pro, Business, or Education account<br>\n**Scopes**: `group:write:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
    successDescription: 'The group does not belong to this account:{accountId}.',
  })
  .input(
    type({
      groupId: type('string'),
      'name?': type('string').describe(
        'Group name. It must be unique to one account and less than 128 characters.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupsGroupIdLockSettings = os
  .route({
    method: 'GET',
    path: '/groups/{groupId}/lock_settings',
    tags: ['Groups'],
    summary: 'Get locked settings',
    description:
      'Retrieve a [group\'s](https://support.zoom.us/hc/en-us/articles/204519819-Group-Management-) locked settings. If you lock a setting, the group members will not be able to modify it individually. <p style="background-color:#FEEFB3; color:#9F6000"><br>Note:</b> The `force_pmi_jbh_password` field under meeting settings is planned to be deprecated on September 22, 2019. This field will be replaced by another field that will provide the same functionality.</p>\n\n**Prerequisite**: Pro, Business, or Education account<br>\n**Scopes**: `group:read:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
    successDescription:
      '**Error Code:** `200`<br>\nOnly available for paid account.\n\n**Status Code:** `200`<br>\nLocked settings of group returned.\n',
  })
  .input(
    type({
      groupId: type('string'),
      'custom_query_fields?': type('string'),
      'option?': type('string'),
    }),
  )
  .output(
    type(
      type({
        'email_notification?': type({
          'alternative_host_reminder?': type('boolean').describe(
            'Notify the alternative host who is set or removed.',
          ),
          'cancel_meeting_reminder?': type('boolean').describe(
            'Notify host and participants when the meeting is cancelled.',
          ),
          'cloud_recording_available_reminder?': type('boolean').describe(
            'Notify host when cloud recording is available.',
          ),
          'jbh_reminder?': type('boolean').describe(
            'Notify host when participants join the meeting before them.',
          ),
          'schedule_for_host_reminder?': type('boolean').describe(
            'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
          ),
        }),
        'in_meeting?': type({
          'alert_guest_join?': type('boolean').describe(
            'Allow participants who belong to your account to see that a guest (someone who does not belong to your account) is participating in the meeting/webinar.',
          ),
          'allow_show_zoom_windows?': type('boolean').describe(
            'Show Zoom windows during screen share.',
          ),
          'annotation?': type('boolean').describe(
            'Allow participants to use annotation tools to add information to shared screens.',
          ),
          'attendee_on_hold?': type('boolean').describe(
            'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
          ),
          'auto_answer?': type('boolean').describe(
            "Enable users to see and add contacts to 'auto-answer group' in the contact list on chat. Any call from members of this group will be automatically answered.",
          ),
          'auto_saving_chat?': type('boolean').describe('Automatically save all in-meeting chats.'),
          'breakout_room?': type('boolean').describe(
            'Allow host to split meeting participants into separate, smaller rooms.',
          ),
          'chat?': type('boolean').describe(
            'Allow meeting participants to send chat message visible to all participants.',
          ),
          'closed_caption?': type('boolean').describe(
            'Allow host to type closed captions or assign a participant/third party device to add closed captions.',
          ),
          'co_host?': type('boolean').describe(
            'Allow the host to add co-hosts. Co-hosts have the same in-meeting controls as the host.',
          ),
          'custom_data_center_regions?': type('boolean').describe(
            'Displays whether or not custom [data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) have been selected for meetings/webinars hosted by this group.',
          ),
          'e2e_encryption?': type('boolean').describe(
            'Require that all meetings are encrypted using AES.',
          ),
          'entry_exit_chime?': type('string').describe(
            'Play sound when participants join or leave.',
          ),
          'far_end_camera_control?': type('boolean').describe(
            'Allow another user to take control of the camera during a meeting.',
          ),
          'feedback?': type('boolean').describe(
            'Enable users to provide feedback to Zoom at the end of the meeting.',
          ),
          'file_transfer?': type('boolean').describe(
            'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for the users in the group or not.',
          ),
          'group_hd?': type('boolean').describe(
            'Enable higher quality video for host and participants. This will require more bandwidth.',
          ),
          'non_verbal_feedback?': type('boolean').describe(
            'Allow participants in a meeting can provide nonverbal feedback and express opinions by clicking on icons in the Participants panel.',
          ),
          'original_audio?': type('boolean').describe(
            'Allow users to select original sound during a meeting.',
          ),
          'polling?': type('boolean').describe(
            "Add 'Polls' to the meeting controls. This allows the host to survey the attendees.",
          ),
          'post_meeting_feedback?': type('boolean').describe(
            'Display end-of-meeting experience feedback survey.',
          ),
          'private_chat?': type('boolean').describe(
            'Allow meeting participants to send a private 1:1 message to another participant.',
          ),
          'remote_control?': type('boolean').describe(
            'During screen sharing, allow the person who is sharing to let others control the shared content.',
          ),
          'remote_support?': type('boolean').describe(
            'Allow meeting host to provide 1:1 remote support to another participant.',
          ),
          'request_permission_to_unmute?': type('boolean').describe(
            'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled and locked for the group or not.',
          ),
          'screen_sharing?': type('boolean').describe(
            'Allow host and participants to share their screen or content during meetings.',
          ),
          'sending_default_email_invites?': type('boolean').describe(
            'Allow users to invite participants by email only by default.',
          ),
          'show_browser_join_link?': type('boolean').describe(
            'Allow participants to join a meeting directly from their browser.',
          ),
          'show_meeting_control_toolbar?': type('boolean').describe(
            'Always show meeting controls during a meeting.',
          ),
          'stereo_audio?': type('boolean').describe(
            'Allow users to select stereo audio during a meeting.',
          ),
          'use_html_format_email?': type('boolean').describe(
            'Allow  HTML formatting instead of plain text for meeting invitations scheduled with the Outlook plugin.',
          ),
          'virtual_background?': type('boolean').describe('Enable virtual background.'),
          'waiting_room?': type('boolean').describe(
            'Attendees cannot join a meeting until a host admits them individually from the waiting room.',
          ),
          'whiteboard?': type('boolean').describe(
            'Allow participants to share a whiteboard that includes annotation tools.',
          ),
        }),
        'recording?': type({
          'account_user_access_recording?': type('boolean').describe(
            'Make cloud recordings accessible to account members only.',
          ),
          'auto_delete_cmr?': type('boolean').describe(
            'Allow Zoom to automatically delete recordings permanently after a specified number of days.',
          ),
          'auto_recording?': type('string').describe(
            'Record meetings automatically as they start.',
          ),
          'cloud_recording?': type('boolean').describe(
            'Allow hosts to record and save the meeting / webinar in the cloud.',
          ),
          'cloud_recording_download?': type('boolean').describe(
            'Allow anyone with a link to the cloud recording to download.',
          ),
          'host_delete_cloud_recording?': type('boolean').describe(
            'Allow the host to delete the recordings. If this option is disabled, the recordings cannot be deleted by the host and only admin can delete them.',
          ),
          'ip_address_access_control?': type({
            'enable?': type('boolean').describe(
              'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
            ),
            'ip_addresses_or_ranges?': type('string').describe(
              'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
            ),
          }).describe(
            'Setting to allow cloud recording access only from specific IP address ranges.\n',
          ),
          'local_recording?': type('boolean').describe(
            'Allow hosts and participants to record the meeting to a local file.',
          ),
          'prevent_host_access_recording?': type('boolean').describe(
            'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n\n',
          ),
          'recording_authentication?': type('boolean').describe(
            'Only authenticated users can view cloud recordings',
          ),
        }),
        'schedule_meeting?': type({
          'audio_type?': type('boolean').describe(
            'Determine how participants can join the audio portion of the meeting.',
          ),
          'embed_password_in_join_link?': type('boolean').describe(
            'If the value is set to `true`, the meeting password will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the password.\n ',
          ),
          'force_pmi_jbh_password?': type('boolean').describe(
            'If join before host option is enabled for a personal meeting, then enforce password requirement.',
          ),
          'host_video?': type('boolean').describe('Start meetings with host video on.'),
          'join_before_host?': type('boolean').describe(
            'Allow participants to join the meeting before the host arrives',
          ),
          'meeting_authentication?': type('boolean').describe(
            'Only authenticated users can join meetings',
          ),
          'mute_upon_entry?': type('boolean').describe(
            'Automatically mute all participants when they join the meeting.',
          ),
          'participant_video?': type('boolean').describe(
            'Start meetings with participant video on.',
          ),
          'pstn_password_protected?': type('boolean').describe(
            'Generate and send new passwords for newly scheduled or edited meetings.',
          ),
          'require_password_for_instant_meetings?': type('boolean').describe(
            'Require password for instant meetings. If you use PMI for your instant meetings, this option will be disabled.',
          ),
          'require_password_for_pmi_meetings?': type('boolean').describe(
            'Require participants to enter password for PMI meetings.',
          ),
          'require_password_for_scheduling_new_meetings?': type('boolean').describe(
            'This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting.',
          ),
          'upcoming_meeting_reminder?': type('boolean').describe(
            'Receive desktop notification for upcoming meetings.',
          ),
        }),
        'telephony?': type({
          'telephony_regions?': 'boolean',
          'third_party_audio?': type('boolean').describe(
            'Allow users to join the meeting using the existing 3rd party audio configuration.',
          ),
        }),
      }),
    ).or(
      type({
        'meeting_security?': type({
          'auto_security?': type('boolean').describe(
            '`true`: Require that all meetings are secured with at least one security option.\n\nThis setting can only be disabled by Enterprise, ISV, Business (with more than 100 licenses), and Education accounts. [Learn more](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#meeting-security).',
          ),
          'embed_password_in_join_link?': type('boolean').describe(
            'If set to `true`, meeting passcode will be encrypted and included in the invite link to allow participants to join with just one click without having to enter the passcode.\n',
          ),
          'encryption_type?': type("'enhanced_encryption' | 'e2ee'").describe(
            'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
          ),
          'end_to_end_encrypted_meetings?': type('boolean').describe(
            'Allow use of end-to-end encryption for meetings. If set to `true`, you can specify the encryption type in `encryption_type` field.',
          ),
          'meeting_password?': type('boolean').describe(
            'If set to `true`, all instant, and scheduled meetings that users can join via client, or room systems will be passcode-protected. The Personal Meeting ID (PMI) meetings are not included in this setting.',
          ),
          'meeting_password_requirement?': type({
            'consecutive_characters_length?': '0 | 4 | 5 | 6 | 7 | 8',
            'have_letter?': type('boolean').describe(
              'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
            ),
            'have_number?': type('boolean').describe(
              'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
            ),
            'have_special_character?': type('boolean').describe(
              'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
            ),
            'have_upper_and_lower_characters?': type('boolean').describe(
              'If set to `true`, the passcode must include both uppercase and lowercase characters.',
            ),
            'length?': type('number.integer').describe(
              'The minimum length that the meeting/webinar passcode needs to have.',
            ),
            'only_allow_numeric?': type('boolean').describe(
              'If set to `true`, the passcode must only contain numbers and no other characters.',
            ),
            'weak_enhance_detection?': type('boolean').describe(
              'If set to `true`, users will be informed if the provided passcode is weak.',
            ),
          }).describe(
            'Meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
          ),
          'phone_password?': type('boolean').describe(
            'Require passcode for participants joining by phone. If set to `true`, a numeric passcode will be required for participants joining by phone if your meeting has a passcode. For meeting with an alphanumeric passcode, a numeric version will be generated.',
          ),
          'pmi_password?': type('boolean').describe(
            'If set to `true`, all Personal Meeting ID (PMI) meetings that users can join via client, or room systems will be passcode-protected.\n',
          ),
          'require_password_for_scheduled_meeting?': type('boolean').describe(
            'Require a passcode for meetings which have already been scheduled.\n',
          ),
          'require_password_for_scheduled_webinar?': type('boolean').describe(
            'Require a passcode for webinars which have already been scheduled.\n',
          ),
          'waiting_room?': type('boolean').describe(
            'When participants join a meeting, place them in a waiting room and require the host to admit them individually. Enabling the waiting room automatically disables the setting for allowing participants to join before host.\n',
          ),
          'waiting_room_settings?': type({
            'participants_to_place_in_waiting_room?': type('0 | 1 | 2').describe(
              '\n\nSpecify who should be admitted to the waiting room. The value of this field can be one of the following:<br>\n`0`: All attendees<br> `1`: Users who are not in your account<br> `2`: Users who are not in your account and are not part of your whitelisted domains that are specified in ',
            ),
            'users_who_can_admit_participants_from_waiting_room?': type('number.integer').describe(
              'Specify who can admit participants from the waiting room. The value of this field can be one of the following:<br>\n`0`: Host and co-hosts only<br> `1`: Host, co-hosts, and anyone who bypassed the waiting room (only if host and co-hosts are not present).\n\n\n',
            ),
            'whitelisted_domains_for_waiting_room?': type('string').describe(
              'If the value of the `participants_to_place_in_waiting_room` field is `2`, use this setting to specify the domains that can bypass the waiting room feature. Separate multiple domains with commas(example: "aaa.com,bbb.com").',
            ),
          }).describe('Specify the settings to be applied if waiting room is enabled.'),
          'webinar_password?': type('boolean').describe(
            'If set to `true`, a passcode will be generated when scheduling a Webinar and participants require the passcode to join the Webinar.\n',
          ),
        }),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchGroupsGroupIdLockSettings = os
  .route({
    method: 'PATCH',
    path: '/groups/{groupId}/lock_settings',
    tags: ['Groups'],
    summary: 'Update locked settings',
    description:
      'Update a [group\'s](https://support.zoom.us/hc/en-us/articles/204519819-Group-Management-) locked settings. If you lock a setting, the group members will not be able to modify it individually. <p style="background-color:#FEEFB3; color:#9F6000"><br>Note:</b> The `force_pmi_jbh_password` field under meeting settings is planned to be deprecated on September 22, 2019. This field will be replaced by another field that will provide the same functionality.</p>\n\n**Prerequisite**: Pro, Business, or Education account<br>\n**Scopes**: `group:write:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
    successStatus: 204,
    successDescription: "**Status Code:** `204`<br>\nGroup's locked settings updated.",
  })
  .input(
    type({
      groupId: type('string'),
      'custom_query_fields?': type('string'),
      'option?': type('string'),
    }),
  )
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupsGroupIdMembers = os
  .route({
    method: 'GET',
    path: '/groups/{groupId}/members',
    tags: ['Groups'],
    summary: 'List group members ',
    description:
      'List the members of a [group](https://support.zoom.us/hc/en-us/articles/204519819-Group-Management-) under your account.\n\n**Prerequisite**: Pro, Business, or Education account<br>\n**Scopes**: `group:read:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
    successDescription:
      '**HTTP Status Code:** `200`<br> Only available for paid account,{accountId}.',
  })
  .input(
    type({
      groupId: type('string'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 300'),
      'page_number?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_page_token?': type('string'),
    }),
  )
  .output(
    type({
      'members?': type(
        type({
          'email?': type('string').describe("User's email address."),
          'first_name?': type('string').describe('First name of the user.'),
          'id?': type('string').describe('Unique Identifier of the user. '),
          'last_name?': type('string').describe('Last name of the user.'),
          'type?': type('number.integer').describe(
            'User type: <br> `1` - Basic<br> `2` - Licensed<br> `3` - On-prem',
          ),
        }),
      ).array(),
      'next_page_token?': type('string').describe(
        'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
      ),
      'page_count?': type('number.integer').describe(
        'The number of pages returned from this request.',
      ),
      'page_number?': type('number.integer').describe('The page number of the current results.'),
      'page_size?': type('number.integer').describe(
        'The number of records returned from a single API call.',
      ),
      'total_records?': type('number.integer').describe(
        'The total number of records available across all pages.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupsGroupIdMembers = os
  .route({
    method: 'POST',
    path: '/groups/{groupId}/members',
    tags: ['Groups'],
    summary: 'Add group members',
    description:
      'Add members to a [group](https://support.zoom.us/hc/en-us/articles/204519819-Group-Management-) under your account.\n\n**Prerequisite**: Pro, Business, or Education account<br>\n**Scopes**: `group:write:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
    successDescription: 'Only available for paid account,{accountId}.',
  })
  .input(
    type({
      groupId: type('string'),
      'members?': type(
        type({
          'email?': type('string').describe(
            'User email. If the user ID is given then the user email should be ignored.',
          ),
          'id?': type('string').describe('User ID.'),
        }),
      )
        .array()
        .describe('List of Group members'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGroupsGroupIdMembersMemberId = os
  .route({
    method: 'DELETE',
    path: '/groups/{groupId}/members/{memberId}',
    tags: ['Groups'],
    summary: 'Delete a group member',
    description:
      'Delete a member from a [group](https://support.zoom.us/hc/en-us/articles/204519819-Group-Management-) in a Zoom account.\n\n**Prerequisite**: Pro, Business, or Education account<br>\n**Scopes**: `group:write:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light` ',
    successDescription: 'Only available for paid account,{accountId}.',
  })
  .input(type({ groupId: type('string'), memberId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchGroupsGroupIdMembersMemberId = os
  .route({
    method: 'PATCH',
    path: '/groups/{groupId}/members/{memberId}',
    tags: ['Groups'],
    summary: 'Update a group member',
    description:
      "If a user is a member in multiple groups, you can [set a primary group](https://support.zoom.us/hc/en-us/articles/204519819-Group-Management-#h_d07c7dcd-4fd8-485a-b5fe-a322e8d21c09) for the user. The group member will use the primary group's settings by default. However, if settings are locked in other groups, those settings will continue to be locked for that user. By default, the primary group is the first group that user is added to.<br><br>\nUse this API to perform either of the following tasks:\n* Simultaneously remove a member from one group and move the member to a different group.\n* Set a primary group for the user<br><br>\n**Prerequisites:** \n* Pro or higher account<br> **Scopes:** `group:write:admin`\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`",
    successStatus: 204,
    successDescription: '**HTTP Status Code:** `204` **No Content**<br>\nGroup member updated.',
  })
  .input(
    type({
      groupId: type('string'),
      memberId: type('string'),
      action: type("'move' | 'set_primary'").describe(
        'Specify the type of action to be performed:<br><br>\n`move`: Simultaneously remove a member from one group and move the member to a different group.<br>\n`set_primary`: Set a primary group for the user.\n',
      ),
      'target_group_id?': type('string').describe(
        'Can be retrieved by calling [GET /groups](https://marketplace.zoom.us/docs/api-reference/zoom-api/groups/groups) API.<br>\n\nTo move a user, use this field to specify the groupId of the group where the member is to be moved.<br>\n\nTo set a primary group for the user, provide the groupId of the group which is going to be the primary group.',
      ),
    }),
  )
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupsGroupIdSettings = os
  .route({
    method: 'GET',
    path: '/groups/{groupId}/settings',
    tags: ['Groups'],
    summary: "Get a group's settings",
    description:
      'Get settings for a [group](https://support.zoom.us/hc/en-us/articles/204519819-Group-Management-). \n**Prerequisite**: Pro, Business, or Education account<br>\n**Scopes**: `group:read:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
    successDescription:
      '**Error Code**: `200` <br>\nOnly available for paid account.\n\n**HTTP Status Code**: `200` <br>\nGroup Settings Returned.\n',
  })
  .input(
    type({
      groupId: type('string'),
      'custom_query_fields?': type('string'),
      'option?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to("'meeting_authentication' | 'recording_authentication'"),
    }),
  )
  .output(
    type(
      type(
        type({
          'email_notification?': type({
            'alternative_host_reminder?': type('boolean').describe(
              'Notify the alternative host who is set or removed.',
            ),
            'cancel_meeting_reminder?': type('boolean').describe(
              'Notify host and participants when the meeting is cancelled.',
            ),
            'cloud_recording_available_reminder?': type('boolean').describe(
              'Notify host when cloud recording is available.',
            ),
            'jbh_reminder?': type('boolean').describe(
              'Notify host when participants join the meeting before them.',
            ),
            'schedule_for_host_reminder?': type('boolean').describe(
              'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
            ),
          }),
          'in_meeting?': type({
            'alert_guest_join?': type('boolean').describe(
              'Allow participants who belong to your account to see that a guest (someone who does not belong to your account) is participating in the meeting/webinar.',
            ),
            'allow_show_zoom_windows?': type('boolean').describe(
              'Show Zoom windows during screen share.',
            ),
            'annotation?': type('boolean').describe(
              'Allow participants to use annotation tools to add information to shared screens.',
            ),
            'attendee_on_hold?': type('boolean').describe(
              'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
            ),
            'auto_answer?': type('boolean').describe(
              "Enable users to see and add contacts to 'auto-answer group' in the contact list on chat. Any call from members of this group will be automatically answered.",
            ),
            'auto_saving_chat?': type('boolean').describe(
              'Automatically save all in-meeting chats.',
            ),
            'breakout_room?': type('boolean').describe(
              'Allow host to split meeting participants into separate, smaller rooms.',
            ),
            'chat?': type('boolean').describe(
              'Allow meeting participants to send chat message visible to all participants.',
            ),
            'closed_caption?': type('boolean').describe(
              'Allow host to type closed captions or assign a participant/third party device to add closed captions.',
            ),
            'co_host?': type('boolean').describe(
              'Allow the host to add co-hosts. Co-hosts have the same in-meeting controls as the host.',
            ),
            'custom_data_center_regions?': type('boolean').describe(
              'If set to `true`, you can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to be used by this group for hosting their real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
            ),
            'data_center_regions?': type(
              "'EU' | 'HK' | 'AU' | 'IN' | 'TY' | 'CN' | 'US' | 'CA'",
            ).describe(
              'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["EU", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
            ),
            'e2e_encryption?': type('boolean').describe(
              'Require that all meetings are encrypted using AES.',
            ),
            'entry_exit_chime?': type('string').describe(
              'Play sound when participants join or leave.',
            ),
            'far_end_camera_control?': type('boolean').describe(
              'Allow another user to take control of the camera during a meeting.',
            ),
            'feedback?': type('boolean').describe(
              'Enable users to provide feedback to Zoom at the end of the meeting.',
            ),
            'file_transfer?': type('boolean').describe(
              'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for the users in the group or not.',
            ),
            'group_hd?': type('boolean').describe(
              'Enable higher quality video for host and participants. This will require more bandwidth.',
            ),
            'non_verbal_feedback?': type('boolean').describe(
              'Allow participants in a meeting can provide nonverbal feedback and express opinions by clicking on icons in the Participants panel.',
            ),
            'only_host_view_device_list?': type('boolean').describe(
              'Show the list of H.323/SIP devices only to the host.',
            ),
            'original_audio?': type('boolean').describe(
              'Allow users to select original sound during a meeting.',
            ),
            'polling?': type('boolean').describe(
              "Add 'Polls' to the meeting controls. This allows the host to survey the attendees.",
            ),
            'post_meeting_feedback?': type('boolean').describe(
              'Display end-of-meeting experience feedback survey.',
            ),
            'private_chat?': type('boolean').describe(
              'Allow meeting participants to send a private 1:1 message to another participant.',
            ),
            'record_play_own_voice?': type('boolean').describe(
              'When each participant joins by telephone, allow the option to record and play their own voice as entry and exit chimes.',
            ),
            'remote_control?': type('boolean').describe(
              'During screen sharing, allow the person who is sharing to let others control the shared content.',
            ),
            'remote_support?': type('boolean').describe(
              'Allow meeting host to provide 1:1 remote support to another participant.',
            ),
            'request_permission_to_unmute?': type('boolean').describe(
              'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the group or not.',
            ),
            'screen_sharing?': type('boolean').describe(
              'Allow host and participants to share their screen or content during meetings.',
            ),
            'sending_default_email_invites?': type('boolean').describe(
              'Allow users to invite participants by email only by default.',
            ),
            'show_browser_join_link?': type('boolean').describe(
              'Allow participants to join a meeting directly from their browser.',
            ),
            'show_device_list?': type('boolean').describe('Show the list of H.323/SIP devices.'),
            'show_meeting_control_toolbar?': type('boolean').describe(
              'Always show meeting controls during a meeting.',
            ),
            'stereo_audio?': type('boolean').describe(
              'Allow users to select stereo audio during a meeting.',
            ),
            'use_html_format_email?': type('boolean').describe(
              'Allow  HTML formatting instead of plain text for meeting invitations scheduled with the Outlook plugin.',
            ),
            'virtual_background?': type('boolean').describe('Enable virtual background.'),
            'virtual_background_settings?': type({
              'allow_upload_custom?': type('boolean').describe(
                'Allow users to upload custom backgrounds.',
              ),
              'allow_videos?': type('boolean').describe(
                'Allow use of videos for virtual backgrounds.',
              ),
              'enable?': type('boolean').describe('Enable virtual background.'),
              'files?': type(
                type({
                  'id?': type('string').describe('Unique identifier of the file.'),
                  'is_default?': type('boolean').describe(
                    'Indicates whether or not this file is the default virtual background file.',
                  ),
                  'name?': type('string').describe('File name.'),
                  'size?': type('string').describe('File size.'),
                  'type?': type('string').describe('File type.'),
                }),
              ).array(),
            }).describe('Settings to manage virtual background.'),
            'waiting_room?': type('boolean').describe(
              'Attendees cannot join a meeting until a host admits them individually from the waiting room.',
            ),
            'whiteboard?': type('boolean').describe(
              'Allow participants to share a whiteboard that includes annotation tools.',
            ),
            'who_can_share_screen?': type("'host' | 'all'").describe(
              'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
            ),
            'who_can_share_screen_when_someone_is_sharing?': type("'host' | 'all'").describe(
              'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
            ),
          }),
          'profile?': type({
            'recording_storage_location?': type({
              'allowed_values?': type('string[]').describe(
                'Users can choose the country to store their recorded content. Content can include meeting, webinar, and phone recordings, as well as voicemail, transcripts, and custom greeting prompts. See [Managing the Communications Content storage location](https://support.zoom.us/hc/en-us/articles/360050781131) for details.\n\nProvide abbreviated country codes as the value for this field. See the [Countries abbreviation list](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) for details.',
              ),
              'value?': type('string').describe('Abbreviated country code.'),
            }),
          }),
          'recording?': type({
            'account_user_access_recording?': type('boolean').describe(
              'Make cloud recordings accessible to account members only.',
            ),
            'archive?': type({
              'enable?': type('boolean').describe('Enable the archiving feature.'),
              'settings?': type({
                'audio_file?': type('boolean').describe(
                  'Include in-meeting and/or in-webinar audio in the archive.',
                ),
                'cc_transcript_file?': type('boolean').describe(
                  'Include closed caption or transcript in the archive.',
                ),
                'chat_file?': type('boolean').describe('Include in-meeting chat in the archive.'),
                'chat_with_sender_email?': type('boolean').describe(
                  'Include user email in in-meeting chat file.',
                ),
                'video_file?': type('boolean').describe(
                  'Include in-meeting and/or in-webinar video in the archive.',
                ),
              }),
              'type?': type('1 | 2 | 3').describe(
                'Archive types:\n\n* `1`: Only meetings are archived.<br>\n* `2`: Only webinars are archived.<br>\n* `3`: Both meetings and webinars are archived.',
              ),
            }).describe(
              '[Archiving solution](https://support.zoom.us/hc/en-us/articles/360050431572-Archiving-Meeting-and-Webinar-data) settings. This setting can only be used if you have been granted archiving solution access by the Zoom Support team.',
            ),
            'auto_recording?': type('string').describe(
              'Record meetings automatically as they start.',
            ),
            'cloud_recording?': type('boolean').describe(
              'Allow hosts to record and save the meeting / webinar in the cloud.',
            ),
            'cloud_recording_download?': type('boolean').describe(
              'Allow anyone with a link to the cloud recording to download.',
            ),
            'cloud_recording_download_host?': type('boolean').describe(
              'Allow only the host with a link to the cloud recording to download.',
            ),
            'host_delete_cloud_recording?': type('boolean').describe(
              'Allow the host to delete the recordings. If this option is disabled, the recordings cannot be deleted by the host and only admin can delete them.',
            ),
            'ip_address_access_control?': type({
              'enable?': type('boolean').describe(
                'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
              ),
              'ip_addresses_or_ranges?': type('string').describe(
                'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
              ),
            }).describe(
              'Setting to allow cloud recording access only from specific IP address ranges.\n',
            ),
            'local_recording?': type('boolean').describe(
              'Allow hosts and participants to record the meeting to a local file.',
            ),
            'prevent_host_access_recording?': type('boolean').describe(
              'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n\n',
            ),
            'record_audio_file?': type('boolean').describe('Record an audio only file.'),
            'record_gallery_view?': type('boolean').describe(
              'When someone is sharing their screen, active speaker will show on the top right corner of the shared screen.',
            ),
            'record_speaker_view?': type('boolean').describe(
              'Record active speaker with shared screen.',
            ),
            'recording_audio_transcript?': type('boolean').describe(
              'Automatically transcribe the audio of a meeting or webinar for cloud recordings.',
            ),
            'save_chat_text?': type('boolean').describe(
              'Save chat messages from the meeting / webinar.',
            ),
            'show_timestamp?': type('boolean').describe('Add a timestamp to the recording.'),
          }),
          'schedule_meeting?': type({
            'audio_type?': type('string').describe(
              'Determine how participants can join the audio portion of the meeting.',
            ),
            'embed_password_in_join_link?': type('boolean').describe(
              'If the value is set to `true`, the meeting password will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the password.\n ',
            ),
            'force_pmi_jbh_password?': type('boolean').describe(
              'If join before host option is enabled for a personal meeting, then enforce password requirement.\n\n\n**This field will be deprecated in near future.** If you would like to enable this setting, we highly encourage you to use the `require_password_for_pmi_meetings` field.\n\n',
            ),
            'host_video?': type('boolean').describe('Start meetings with host video on.'),
            'join_before_host?': type('boolean').describe(
              'Allow participants to join the meeting before the host arrives',
            ),
            'mute_upon_entry?': type('boolean').describe(
              'Automatically mute all participants when they join the meeting.',
            ),
            'participant_video?': type('boolean').describe(
              'Start meetings with participant video on.',
            ),
            'personal_meeting?': type('boolean').describe(
              'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
            ),
            'pstn_password_protected?': type('boolean').describe(
              'Generate and send new passwords for newly scheduled or edited meetings.',
            ),
            'require_password_for_instant_meetings?': type('boolean').describe(
              "If enabled, a random password will be generated on the user's end who starts the instant meeting. Other participants will have to enter the password to join the meeting. If you use PMI for your instant meetings, this option will be disabled.",
            ),
            'require_password_for_pmi_meetings?': type("'all' | 'jbh_only' | 'none'").describe(
              'Indicates whether a password is required for [PMI](https://support.zoom.us/hc/en-us/articles/203276937-Using-Personal-Meeting-ID-PMI-) meetings or not. The value can be one of the following:<br>\n`none`: Do not require password for PMI meetings.<br> \n`all`: Require participants to enter password for all PMI enabled meetings.<br> `jbh_only`: Require password only for meetings where the **"join before host"** setting is enabled.',
            ),
            'require_password_for_scheduled_meetings?': type('boolean').describe(
              'Require a password for meetings which have already been scheduled\n',
            ),
            'require_password_for_scheduling_new_meetings?': type('boolean').describe(
              'This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting.',
            ),
            'upcoming_meeting_reminder?': type('boolean').describe(
              'Receive desktop notification for upcoming meetings.',
            ),
            'use_pmi_for_instant_meetings?': type('boolean').describe(
              'Indicates whether PMI is enabled for all instant meetings or not.',
            ),
            'use_pmi_for_schedule_meetings?': type('boolean').describe(
              'Indicates whether PMI is enabled for all scheduled meetings or not.',
            ),
          }),
          'telephony?': type({
            'audio_conference_info?': type('string').describe(''),
            'telephony_regions?': type({
              'selection_values?': type('string[]').describe(
                'Telephony regions selected by the account to indicate where most of the participants call into or call from during a meeting.',
              ),
            }).describe(
              'Indicates where most of the participants call into or call from duriing a meeting.',
            ),
            'third_party_audio?': type('boolean').describe(
              'Allow users to join the meeting using the existing 3rd party audio configuration.',
            ),
          }),
        }),
      ).or(
        type(
          type({
            'authentication_options?': type(
              type({
                'default_option?': type('boolean').describe('Authentication default option'),
                'domains?': type('string').describe('Authentication domains'),
                'id?': type('string').describe('Authentication id'),
                'name?': type('string').describe('Authentication name'),
                'type?': type(
                  "'enforce_login' | 'enforce_login_with_same_account' | 'enforce_login_with_domains'",
                ).describe(
                  ' Authentication type. Specify one of the following authentication types for the authentication profile:<br>\n * `enforce_login`: This option allows any users to join the meeting or webinar, as long as they are signed into their Zoom account.\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can join the meeting or webinar. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.<br>\n * `enforce_login_with_same_account`: This option allows users to join the meeting or webinar with the same Zoom account.',
                ),
                'visible?': type('boolean').describe('Authentication visible'),
              }),
            )
              .array()
              .describe('Meeting Authentication Options'),
            'meeting_authentication?': type('boolean').describe(
              'Only authenticated users can join meetings',
            ),
          }),
        ).or(
          type({
            'authentication_options?': type(
              type({
                'default_option?': type('boolean').describe('Authentication default option'),
                'domains?': type('string').describe('Authentication domians'),
                'id?': type('string').describe('Authentication id'),
                'name?': type('string').describe('Authentication name'),
                'type?': type(
                  "'internally' | 'enforce_login' | 'enforce_login_with_domains'",
                ).describe('Authentication type'),
                'visible?': type('boolean').describe('Authentication visible'),
              }),
            )
              .array()
              .describe('Authentication Options'),
            'recording_authentication?': type('boolean').describe(
              'Only authenticated users can view cloud recordings',
            ),
          }),
        ),
      ),
    ).or(
      type({
        'meeting_security?': type({
          'auto_security?': type('boolean').describe(
            '`true`: Require that all meetings are secured with at least one security option.\n\nThis setting can only be disabled by Enterprise, ISV, Business (with more than 100 licenses), and Education accounts. [Learn more](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#meeting-security).',
          ),
          'embed_password_in_join_link?': type('boolean').describe(
            'If set to `true`, meeting passcode will be encrypted and included in the invite link to allow participants to join with just one click without having to enter the passcode.\n',
          ),
          'encryption_type?': type("'enhanced_encryption' | 'e2ee'").describe(
            'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
          ),
          'end_to_end_encrypted_meetings?': type('boolean').describe(
            'Allow use of end-to-end encryption for meetings. If set to `true`, you can specify the encryption type in `encryption_type` field.',
          ),
          'meeting_password?': type('boolean').describe(
            'If set to `true`, all instant, and scheduled meetings that users can join via client, or room systems will be passcode-protected. The Personal Meeting ID (PMI) meetings are not included in this setting.',
          ),
          'meeting_password_requirement?': type({
            'consecutive_characters_length?': '0 | 4 | 5 | 6 | 7 | 8',
            'have_letter?': type('boolean').describe(
              'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
            ),
            'have_number?': type('boolean').describe(
              'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
            ),
            'have_special_character?': type('boolean').describe(
              'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
            ),
            'have_upper_and_lower_characters?': type('boolean').describe(
              'If set to `true`, the passcode must include both uppercase and lowercase characters.',
            ),
            'length?': type('number.integer').describe(
              'The minimum length that the meeting/webinar passcode needs to have.',
            ),
            'only_allow_numeric?': type('boolean').describe(
              'If set to `true`, the passcode must only contain numbers and no other characters.',
            ),
            'weak_enhance_detection?': type('boolean').describe(
              'If set to `true`, users will be informed if the provided passcode is weak.',
            ),
          }).describe(
            'Meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
          ),
          'phone_password?': type('boolean').describe(
            'Require passcode for participants joining by phone. If set to `true`, a numeric passcode will be required for participants joining by phone if your meeting has a passcode. For meeting with an alphanumeric passcode, a numeric version will be generated.',
          ),
          'pmi_password?': type('boolean').describe(
            'If set to `true`, all Personal Meeting ID (PMI) meetings that users can join via client, or room systems will be passcode-protected.\n',
          ),
          'require_password_for_scheduled_meeting?': type('boolean').describe(
            'Require a passcode for meetings which have already been scheduled.\n',
          ),
          'require_password_for_scheduled_webinar?': type('boolean').describe(
            'Require a passcode for webinars which have already been scheduled.\n',
          ),
          'waiting_room?': type('boolean').describe(
            'When participants join a meeting, place them in a waiting room and require the host to admit them individually. Enabling the waiting room automatically disables the setting for allowing participants to join before host.\n',
          ),
          'waiting_room_settings?': type({
            'participants_to_place_in_waiting_room?': type('0 | 1 | 2').describe(
              '\n\nSpecify who should be admitted to the waiting room. The value of this field can be one of the following:<br>\n`0`: All attendees<br> `1`: Users who are not in your account<br> `2`: Users who are not in your account and are not part of your whitelisted domains that are specified in ',
            ),
            'users_who_can_admit_participants_from_waiting_room?': type('number.integer').describe(
              'Specify who can admit participants from the waiting room. The value of this field can be one of the following:<br>\n`0`: Host and co-hosts only<br> `1`: Host, co-hosts, and anyone who bypassed the waiting room (only if host and co-hosts are not present).\n\n\n',
            ),
            'whitelisted_domains_for_waiting_room?': type('string').describe(
              'If the value of the `participants_to_place_in_waiting_room` field is `2`, use this setting to specify the domains that can bypass the waiting room feature. Separate multiple domains with commas(example: "aaa.com,bbb.com").',
            ),
          }).describe('Specify the settings to be applied if waiting room is enabled.'),
          'webinar_password?': type('boolean').describe(
            'If set to `true`, a passcode will be generated when scheduling a Webinar and participants require the passcode to join the Webinar.\n',
          ),
        }),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchGroupsGroupIdSettings = os
  .route({
    method: 'PATCH',
    path: '/groups/{groupId}/settings',
    tags: ['Groups'],
    summary: "Update a group's settings",
    description:
      'Update settings for a [group](https://support.zoom.us/hc/en-us/articles/204519819-Group-Management-).<p style="background-color:#FEEFB3; color:#9F6000"><br>Note:</b> The `force_pmi_jbh_password` field under meeting settings is planned to be deprecated on September 22, 2019. This field will be replaced by another field that will provide the same functionality.</p>\n**Prerequisite**: Pro, Business, or Education account<br> \n**Scopes**: `group:write:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
    successDescription: '**Error code:** `200`<br>\nOnly available for Paid account, {accountId}',
  })
  .input(
    type({
      groupId: type('string'),
      'custom_query_fields?': type('string'),
      'option?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to("'meeting_authentication' | 'recording_authentication' | 'meeting_security'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupsGroupIdSettingsVirtualBackgrounds = os
  .route({
    method: 'POST',
    path: '/groups/{groupId}/settings/virtual_backgrounds',
    tags: ['Groups'],
    summary: 'Upload virtual background files',
    description:
      'Use this API to [upload virtual background files](https://support.zoom.us/hc/en-us/articles/210707503-Virtual-Background#h_01EJF3YFEWGT8YA0ZJ079JEDQE) for all users in a group to use. \n\n\n**Prerequisites:**<br>\n* Virtual background feature must be [enabled](https://support.zoom.us/hc/en-us/articles/210707503-Virtual-Background#h_2ef28080-fce9-4ac2-b567-dc958afab1b7) on the account.\n<br> **Scope:** `group:write:admin`<br><br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n\n\n`',
    successStatus: 201,
    successDescription: '**HTTP Status Code:** `201` **Created** <br>\n',
  })
  .input(type({ groupId: type('string'), 'file_ids?': type('string') }))
  .output(
    type({
      'id?': type('string').describe('Unique identifier of the file.'),
      'is_default?': type('boolean').describe(
        'Indicate whether or not this file is the default virtual background file.',
      ),
      'name?': type('string').describe('File name.'),
      'size?': type('string').describe('File size.'),
      'type?': type('string').describe('File type.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGroupsGroupIdSettingsVirtualBackgrounds = os
  .route({
    method: 'DELETE',
    path: '/groups/{groupId}/settings/virtual_backgrounds',
    tags: ['Groups'],
    summary: 'Delete virtual background files',
    description:
      'Delete existing virtual background file(s) from an account. \n\n**Prerequisites:**<br>\n* Virtual background feature must be [enabled](https://support.zoom.us/hc/en-us/articles/210707503-Virtual-Background#h_2ef28080-fce9-4ac2-b567-dc958afab1b7) on the account.\n<br> **Scope:** `group:write:admin`<br><br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n',
    successStatus: 204,
    successDescription: '**HTTP Status Code:** `204` **No Content** <br>\nDeleted.\n',
  })
  .input(type({ groupId: type('string'), 'file_ids?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
