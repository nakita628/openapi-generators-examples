import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  SocialFriendsBungieFriendListResponseSchema,
  SocialFriendsBungieFriendRequestListResponseSchema,
  SocialFriendsPlatformFriendResponseSchema,
} from '../components'

export const getSocialFriends = os
  .route({
    method: 'GET',
    path: '/Social/Friends/',
    tags: ['Social'],
    description: 'Returns your Bungie Friend list',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .output(
    v.partial(
      v.object({
        Response: SocialFriendsBungieFriendListResponseSchema,
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSocialFriendsRequests = os
  .route({
    method: 'GET',
    path: '/Social/Friends/Requests/',
    tags: ['Social'],
    description: 'Returns your friend request queue.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .output(
    v.partial(
      v.object({
        Response: SocialFriendsBungieFriendRequestListResponseSchema,
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSocialFriendsAddMembershipId = os
  .route({
    method: 'POST',
    path: '/Social/Friends/Add/{membershipId}/',
    tags: ['Social'],
    description:
      "Requests a friend relationship with the target user. Any of the target user's linked membership ids are valid inputs.",
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(v.object({ membershipId: v.string() }))
  .output(
    v.partial(
      v.object({
        Response: v.boolean(),
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSocialFriendsRequestsAcceptMembershipId = os
  .route({
    method: 'POST',
    path: '/Social/Friends/Requests/Accept/{membershipId}/',
    tags: ['Social'],
    description:
      'Accepts a friend relationship with the target user. The user must be on your incoming friend request list, though no error will occur if they are not.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(v.object({ membershipId: v.string() }))
  .output(
    v.partial(
      v.object({
        Response: v.boolean(),
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSocialFriendsRequestsDeclineMembershipId = os
  .route({
    method: 'POST',
    path: '/Social/Friends/Requests/Decline/{membershipId}/',
    tags: ['Social'],
    description:
      'Declines a friend relationship with the target user. The user must be on your incoming friend request list, though no error will occur if they are not.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(v.object({ membershipId: v.string() }))
  .output(
    v.partial(
      v.object({
        Response: v.boolean(),
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSocialFriendsRemoveMembershipId = os
  .route({
    method: 'POST',
    path: '/Social/Friends/Remove/{membershipId}/',
    tags: ['Social'],
    description:
      'Remove a friend relationship with the target user. The user must be on your friend list, though no error will occur if they are not.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(v.object({ membershipId: v.string() }))
  .output(
    v.partial(
      v.object({
        Response: v.boolean(),
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSocialFriendsRequestsRemoveMembershipId = os
  .route({
    method: 'POST',
    path: '/Social/Friends/Requests/Remove/{membershipId}/',
    tags: ['Social'],
    description:
      'Remove a friend relationship with the target user. The user must be on your outgoing request friend list, though no error will occur if they are not.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(v.object({ membershipId: v.string() }))
  .output(
    v.partial(
      v.object({
        Response: v.boolean(),
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSocialPlatformFriendsFriendPlatformPage = os
  .route({
    method: 'GET',
    path: '/Social/PlatformFriends/{friendPlatform}/{page}/',
    tags: ['Social'],
    description:
      'Gets the platform friend of the requested type, with additional information if they have Bungie accounts. Must have a recent login session with said platform.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    v.object({
      friendPlatform: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      page: v.string(),
    }),
  )
  .output(
    v.partial(
      v.object({
        Response: SocialFriendsPlatformFriendResponseSchema,
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
