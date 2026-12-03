import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  postCallPhoneNumberAuth: oc
    .route({
      method: 'POST',
      path: '/call_phone_number_auth',
      summary: 'Call phone number auth.',
      successDescription: 'success',
    })
    .input(type({})),
  getCheckForUpdate: oc
    .route({
      method: 'GET',
      path: '/check_for_update',
      summary:
        'Clubhouse uses this to check for updates when app is not installed from App Store (eg TestFlight)',
      successDescription: 'successful response',
    })
    .input(
      type({
        'is_testflight?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  postCheckWaitlistStatus: oc.route({
    method: 'POST',
    path: '/check_waitlist_status',
    summary: 'checks waitlist status.',
    successDescription: 'got waitlist status',
  }),
  postCompletePhoneNumberAuth: oc
    .route({
      method: 'POST',
      path: '/complete_phone_number_auth',
      summary: 'Call phone number auth.',
      successDescription: 'success',
    })
    .input(type({})),
  postCreateChannel: oc
    .route({
      method: 'POST',
      path: '/create_channel',
      summary: 'creates a channel',
      successStatus: 201,
    })
    .input(type({})),
  postFollow: oc
    .route({ method: 'POST', path: '/follow', summary: 'follows a user', successStatus: 201 })
    .input(type({})),
  getGetActionableNotifications: oc.route({
    method: 'GET',
    path: '/get_actionable_notifications',
    summary: 'get actionable notifications (the bell again)',
    successDescription: 'Returns a list of actionable notifications.',
  }),
  getGetAllTopics: oc.route({
    method: 'GET',
    path: '/get_all_topics',
    summary: 'gets all topics.',
    successDescription: 'a list of topics',
  }),
  getGetChannels: oc.route({
    method: 'GET',
    path: '/get_channels',
    summary: 'get all channels',
    successDescription: 'list of channels',
  }),
  postGetClub: oc
    .route({
      method: 'POST',
      path: '/get_club',
      summary: 'gets club by id',
      successDescription: 'returns club object',
    })
    .input(type({})),
  postGetClubsForTopic: oc
    .route({
      method: 'POST',
      path: '/get_clubs_for_topic',
      summary: 'looks up clubs by topic.',
      successDescription: 'returns list of clubs with pagination',
    })
    .input(type({})),
  postGetCreateChannelTargets: oc
    .route({
      method: 'POST',
      path: '/get_create_channel_targets',
      summary: 'is fetched when you tap Create Room',
      successStatus: 201,
    })
    .input(type({})),
  getGetEvents: oc
    .route({
      method: 'GET',
      path: '/get_events',
      summary: 'the Upcoming for You page',
      successDescription: 'a list of events',
    })
    .input(
      type({
        'is_filtered?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  postGetFollowing: oc
    .route({
      method: 'POST',
      path: '/get_following',
      summary:
        'get a list of the users and clubs that this user is following. Returned users have bios truncated to ~80 characters.',
      successDescription: 'returns list of users and clubs',
    })
    .input(type({})),
  getGetNotifications: oc
    .route({
      method: 'GET',
      path: '/get_notifications',
      summary: 'get notifications (the bell icon)',
      successDescription: 'Returns a list of notifications.',
    })
    .input(
      type({
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  postGetOnlineFriends: oc
    .route({
      method: 'POST',
      path: '/get_online_friends',
      summary: 'gets online friends on the app homepage.',
      successDescription: 'a list of online clubs and users.',
    })
    .input(type({})),
  postGetProfile: oc
    .route({
      method: 'POST',
      path: '/get_profile',
      summary: 'looks up user profile by ID.',
      successDescription: 'returns user profile info',
    })
    .input(type({})),
  postGetReleaseNotes: oc.route({
    method: 'POST',
    path: '/get_release_notes',
    summary: 'gets release notes.',
    successDescription: 'the response',
  }),
  getGetSettings: oc.route({
    method: 'GET',
    path: '/get_settings',
    summary: 'get notification settings',
    successDescription: 'notification settings',
  }),
  postGetSuggestedClubInvites: oc
    .route({
      method: 'POST',
      path: '/get_suggested_club_invites',
      summary: 'find users to invite to clubs based on phone number',
      successDescription: 'returns list of suggested invites.',
    })
    .input(type({})),
  getGetSuggestedFollowsAll: oc
    .route({
      method: 'GET',
      path: '/get_suggested_follows_all',
      summary: 'gets suggested follows during signup',
      successDescription: 'a list of users to follow. bios truncated to 80 chars.',
    })
    .input(
      type({
        'in_onboarding?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  postGetSuggestedFollowsFriendsOnly: oc
    .route({
      method: 'POST',
      path: '/get_suggested_follows_friends_only',
      summary: 'find people to follow by uploading contacts during signup',
      successDescription: 'returns list of users and clubs',
    })
    .input(type({})),
  postGetSuggestedFollowsSimilar: oc
    .route({
      method: 'POST',
      path: '/get_suggested_follows_similar',
      summary: "find similar users. (The Sparkles button on Clubhouse's profile page)",
      successDescription: 'Returns a list of users. Bios truncated to 80 chars.',
    })
    .input(type({})),
  postGetSuggestedInvites: oc
    .route({
      method: 'POST',
      path: '/get_suggested_invites',
      summary: 'find users to invite based on phone number.',
      description:
        "(also see https://zerforschung.org/posts/clubhouse-telefonnummern-en/ for @zerforschung's analysis of the privacy implications of this API)",
      successDescription: 'returns list of users that can be invited.',
    })
    .input(type({})),
  postGetSuggestedSpeakers: oc
    .route({
      method: 'POST',
      path: '/get_suggested_speakers',
      summary: 'gets suggested users when you start a private room',
      successDescription: 'Returns a list of actionable notifications.',
    })
    .input(type({})),
  postGetTopic: oc
    .route({
      method: 'POST',
      path: '/get_topic',
      summary: 'looks up topic by ID.',
      successDescription: 'returns topic info',
    })
    .input(type({})),
  getGetUsersForTopic: oc
    .route({
      method: 'GET',
      path: '/get_users_for_topic',
      summary: 'looks up users by topic.',
      successDescription: 'returns list of users with pagination. Bios truncated to 80 chars.',
    })
    .input(
      type({
        'topic_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getGetWelcomeChannel: oc.route({
    method: 'GET',
    path: '/get_welcome_channel',
    summary: 'called during signup',
    successDescription: 'empty???',
  }),
  postInviteFromWaitlist: oc
    .route({
      method: 'POST',
      path: '/invite_from_waitlist',
      summary: 'wave to another user on the waitlist to give them access',
      successStatus: 201,
    })
    .input(type({})),
  postInviteToApp: oc
    .route({
      method: 'POST',
      path: '/invite_to_app',
      summary: 'invite a user to the app, using one of your invites',
      successStatus: 201,
    })
    .input(type({})),
  postJoinChannel: oc
    .route({
      method: 'POST',
      path: '/join_channel',
      summary: 'join a channel.',
      successDescription: 'stuff needed to actually join a channel',
    })
    .input(type({})),
  postLeaveChannel: oc
    .route({
      method: 'POST',
      path: '/leave_channel',
      summary: 'leave a channel.',
      successDescription: 'left the channel',
    })
    .input(type({})),
  postMe: oc
    .route({
      method: 'POST',
      path: '/me',
      summary: 'gets user',
      successDescription: 'the response',
    })
    .input(type({})),
  postRecordActionTrails: oc
    .route({
      method: 'POST',
      path: '/record_action_trails',
      summary: 'analytics',
      successDescription: 'always empty',
    })
    .input(type({})),
  postRefreshToken: oc
    .route({
      method: 'POST',
      path: '/refresh_token',
      summary: 'gets an access_token from a refresh_token.',
      successDescription: 'returns new access and refresh token',
    })
    .input(type({})),
  postResendPhoneNumberAuth: oc
    .route({
      method: 'POST',
      path: '/resend_phone_number_auth',
      summary: 'Resend phone number auth.',
      successDescription: 'success',
    })
    .input(type({})),
  postSearchClubs: oc
    .route({
      method: 'POST',
      path: '/search_clubs',
      summary: 'search clubs.',
      successDescription: 'Returns a list of clubs.',
    })
    .input(type({})),
  postSearchUsers: oc
    .route({
      method: 'POST',
      path: '/search_users',
      summary: 'search for users',
      successDescription: 'Returns a list of users.',
    })
    .input(type({})),
  postStartPhoneNumberAuth: oc
    .route({
      method: 'POST',
      path: '/start_phone_number_auth',
      summary: 'Starts phone number auth.',
      successDescription: 'success',
    })
    .input(type({})),
  postUpdateNotifications: oc
    .route({
      method: 'POST',
      path: '/update_notifications',
      summary: 'updates notification during signup.',
      successStatus: 201,
    })
    .input(type({})),
  postUpdateUsername: oc
    .route({
      method: 'POST',
      path: '/update_username',
      summary: 'edits username.',
      successDescription: 'username successfully set',
    })
    .input(type({})),
}
