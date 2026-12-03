import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      $top: v.optional(v.optional(v.string(), '50')),
      $orderby: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        data: v.partial(v.object({ progress: v.array(LearnerResponseSchema) })),
        top: v.pipe(v.number(), v.integer()),
      }),
    ),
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
  .input(v.object({ userEmail: v.pipe(v.string(), v.email()) }))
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
    v.object({
      userEmail: v.pipe(v.string(), v.email()),
      email: v.optional(v.pipe(v.string(), v.email(), v.minCodePoints(1))),
      firstName: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      lastName: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      metadata: v.optional(UserMetadataSchema),
      personId: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      profile: v.optional(UserProfileRequestSchema),
      sendInvite: v.optional(v.optional(v.boolean(), true)),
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
  .input(v.object({ userEmail: v.pipe(v.string(), v.email()) }))
  .output(v.array(UserBadgeSchema))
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
  .input(v.object({ userEmail: v.pipe(v.string(), v.email()) }))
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
  .input(v.object({ userEmail: v.pipe(v.string(), v.email()) }))
  .output(v.array(OfferingMetadataResponseSchema))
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
  .input(v.object({ userEmail: v.pipe(v.string(), v.email()) }))
  .output(v.array(OfferingMetadataResponseSchema))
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
  .input(v.object({ userEmail: v.pipe(v.string(), v.email()), offeringId: v.string() }))
  .output(
    v.partial(
      v.object({
        completion: v.string(),
        email: v.string(),
        firstName: v.string(),
        id: v.string(),
        lastName: v.string(),
      }),
    ),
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
  .input(
    v.object({
      userEmail: v.pipe(v.string(), v.email()),
      permissionName: v.picklist(['builder', 'manager']),
    }),
  )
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
  .input(v.object({ userEmail: v.pipe(v.string(), v.email()) }))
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
  .input(v.object({ userEmail: v.pipe(v.string(), v.email()), suspended: v.optional(v.boolean()) }))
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
    v.object({
      userEmail: v.pipe(v.string(), v.email()),
      fromOfferingId: v.optional(v.string()),
      sendInvite: v.optional(v.boolean()),
      toOfferingId: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
