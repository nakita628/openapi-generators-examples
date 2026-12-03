import { os } from '@orpc/server'
import * as z from 'zod'
import {
  LearnerResponseSchema,
  OfferingMetadataResponseSchema,
  UserBadgeSchema,
  UserMetadataSchema,
  UserProfileRequestSchema,
  UserResponseSchema,
  UserSchema,
} from '../components'

export const postUsers = os
  .route({
    method: 'POST',
    path: '/users',
    tags: ['Users in iQualify'],
    summary: 'Add new user',
    description: 'Creates a new user.',
    successStatus: 201,
    successDescription: 'user added',
  })
  .input(UserSchema)
  .output(UserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersAllProgress = os
  .route({
    method: 'GET',
    path: '/users/all/progress',
    tags: ['Learner activity'],
    summary: 'Find learner progress in all offerings',
    description: "Responds with all learners' progress in all offerings.",
    successDescription: 'Learners progress',
  })
  .input(
    z.object({
      $top: z.string().default('50').exactOptional(),
      $orderby: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.object({ progress: z.array(LearnerResponseSchema).exactOptional() }).exactOptional(),
      top: z.int().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserEmail = os
  .route({
    method: 'GET',
    path: '/users/{userEmail}',
    tags: ['Users in iQualify'],
    summary: 'Find user by email',
    description: 'Responds with a user matching the specified email.',
    successDescription: 'user data',
  })
  .input(z.object({ userEmail: z.email() }))
  .output(UserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersUserEmail = os
  .route({
    method: 'PATCH',
    path: '/users/{userEmail}',
    tags: ['Users in iQualify'],
    summary: 'Update user',
    description: 'Updates the specified user by email.',
    successDescription: 'user updated',
  })
  .input(
    z.object({
      userEmail: z.email(),
      email: z.email().min(1).exactOptional(),
      firstName: z.string().min(1).exactOptional(),
      lastName: z.string().min(1).exactOptional(),
      metadata: UserMetadataSchema.exactOptional(),
      personId: z.string().min(1).exactOptional(),
      profile: UserProfileRequestSchema.exactOptional(),
      sendInvite: z.boolean().default(true).exactOptional(),
    }),
  )
  .output(UserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserEmailBadges = os
  .route({
    method: 'GET',
    path: '/users/{userEmail}/badges',
    tags: ['Badges'],
    summary: "Find user's badges",
    description: 'Responds with all badges that the specified user has been awarded.',
    successDescription: "user's badges",
  })
  .input(z.object({ userEmail: z.email() }))
  .output(z.array(UserBadgeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserEmailInviteEmail = os
  .route({
    method: 'POST',
    path: '/users/{userEmail}/invite-email',
    tags: ['Users in iQualify'],
    summary: 'Resend invitation email',
    description: 'Re-sends an invitation e-mail to the specified user.',
    successStatus: 204,
    successDescription: 'successfully requested invitation e-mail sending',
  })
  .input(z.object({ userEmail: z.email() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserEmailOfferings = os
  .route({
    method: 'GET',
    path: '/users/{userEmail}/offerings',
    tags: ['Users in iQualify'],
    summary: "Find user's offerings",
    description: 'Responds with all offerings that the user in.',
    successDescription: "user's offerings",
  })
  .input(z.object({ userEmail: z.email() }))
  .output(z.array(OfferingMetadataResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserEmailOfferings = os
  .route({
    method: 'POST',
    path: '/users/{userEmail}/offerings',
    tags: ['Users in iQualify'],
    summary: 'Adds the user to the specified offerings as a learner',
    description: 'Adds a user to an array of offerings by offeringId.',
    successDescription: "user's offerings",
  })
  .input(z.object({ userEmail: z.email() }))
  .output(z.array(OfferingMetadataResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserEmailOfferingsOfferingIdProgress = os
  .route({
    method: 'GET',
    path: '/users/{userEmail}/offerings/{offeringId}/progress',
    tags: ['Learner activity'],
    summary: "Find learner's progress in a specified offering",
    description: "Responds with the learner's progress in a specified offering.",
    successDescription: "user's offerings",
  })
  .input(z.object({ userEmail: z.email(), offeringId: z.string() }))
  .output(
    z.object({
      completion: z.string().exactOptional(),
      email: z.string().exactOptional(),
      firstName: z.string().exactOptional(),
      id: z.string().exactOptional(),
      lastName: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserEmailPermissionsPermissionName = os
  .route({
    method: 'POST',
    path: '/users/{userEmail}/permissions/{permissionName}',
    tags: ['Users in iQualify'],
    summary: 'Add permission to user',
    description: 'Adds additional permissions to the specified user.',
    successDescription: 'permission successfully added to user',
  })
  .input(z.object({ userEmail: z.email(), permissionName: z.enum(['builder', 'manager']) }))
  .output(UserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserEmailProgress = os
  .route({
    method: 'GET',
    path: '/users/{userEmail}/progress',
    tags: ['Learner activity'],
    summary: "Find learner's progress in offerings",
    description: "Responds with the specified learner's progress in all offerings.",
    successDescription: 'Learner Progress',
  })
  .input(z.object({ userEmail: z.email() }))
  .output(LearnerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersUserEmailSuspend = os
  .route({
    method: 'PUT',
    path: '/users/{userEmail}/suspend',
    tags: ['Users in iQualify'],
    summary: 'Suspend user',
    description: "Suspends the specified user's account.",
    successStatus: 204,
    successDescription: 'User suspended.',
  })
  .input(z.object({ userEmail: z.email(), suspended: z.boolean().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersUserEmailTransfer = os
  .route({
    method: 'PATCH',
    path: '/users/{userEmail}/transfer',
    tags: ['Offering learners'],
    summary: 'Transfer a user between offerings',
    description: "Moves the user's access and progress from one offering to another.",
    successDescription: 'Updated user information',
  })
  .input(
    z.object({
      userEmail: z.email(),
      fromOfferingId: z.string().exactOptional(),
      sendInvite: z.boolean().exactOptional(),
      toOfferingId: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
