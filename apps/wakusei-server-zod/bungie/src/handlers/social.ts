import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      Response: SocialFriendsBungieFriendListResponseSchema.exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
    }),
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
    z.object({
      Response: SocialFriendsBungieFriendRequestListResponseSchema.exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
    }),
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
  .input(z.object({ membershipId: z.string() }))
  .output(
    z.object({
      Response: z.boolean().exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
    }),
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
  .input(z.object({ membershipId: z.string() }))
  .output(
    z.object({
      Response: z.boolean().exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
    }),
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
  .input(z.object({ membershipId: z.string() }))
  .output(
    z.object({
      Response: z.boolean().exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
    }),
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
  .input(z.object({ membershipId: z.string() }))
  .output(
    z.object({
      Response: z.boolean().exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
    }),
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
  .input(z.object({ membershipId: z.string() }))
  .output(
    z.object({
      Response: z.boolean().exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
    }),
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
    z.object({
      friendPlatform: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      page: z.string(),
    }),
  )
  .output(
    z.object({
      Response: SocialFriendsPlatformFriendResponseSchema.exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
