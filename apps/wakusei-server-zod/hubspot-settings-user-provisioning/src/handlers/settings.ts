import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CollectionResponsePublicPermissionSetNoPagingSchema,
  CollectionResponsePublicSeatNoPagingSchema,
  CollectionResponsePublicTeamNoPagingSchema,
  CollectionResponsePublicUserForwardPagingSchema,
  PublicUserSchema,
  UserProvisionRequestSchema,
} from '../components'

export const getSettingsUsers202609 = os
  .route({
    method: 'GET',
    path: '/settings/users/2026-09',
    tags: ['Basic'],
    summary: 'Retrieves users',
    description:
      'Retrieve a paginated list of users in your HubSpot account. This endpoint allows you to specify the maximum number of results per page and to use a paging cursor for navigating through the list of users.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      after: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .output(CollectionResponsePublicUserForwardPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsUsers202609 = os
  .route({
    method: 'POST',
    path: '/settings/users/2026-09',
    tags: ['Basic'],
    summary: 'Create a user',
    description:
      'Create a new user in your HubSpot account using the specified details. This endpoint requires a JSON request body with user information such as email, first name, last name, role, and seats. A welcome email can be optionally sent to the new user. ',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(UserProvisionRequestSchema)
  .output(PublicUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsUsers202609Roles = os
  .route({
    method: 'GET',
    path: '/settings/users/2026-09/roles',
    tags: ['Roles'],
    summary: 'Retrieves the roles on an account',
    description:
      'Retrieve a list of user roles available in your HubSpot account. This endpoint provides information about the different permission sets that can be assigned to users, which is useful for managing user access and permissions within the account.',
    successDescription: 'successful operation',
  })
  .output(CollectionResponsePublicPermissionSetNoPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsUsers202609Seats = os
  .route({
    method: 'GET',
    path: '/settings/users/2026-09/seats',
    tags: ['Seats'],
    summary: 'Retrieves the seats on this account',
    description:
      'Retrieve the list of seats available in the account. This endpoint provides details about each seat, including its name, description, and the number of remaining seats. It is useful for managing and reviewing seat allocations within your organization.',
    successDescription: 'successful operation',
  })
  .output(CollectionResponsePublicSeatNoPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsUsers202609Teams = os
  .route({
    method: 'GET',
    path: '/settings/users/2026-09/teams',
    tags: ['Teams'],
    summary: "See details about this account's teams",
    description: 'View teams for this account',
    successDescription: 'successful operation',
  })
  .output(CollectionResponsePublicTeamNoPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsUsers202609UserId = os
  .route({
    method: 'GET',
    path: '/settings/users/2026-09/{userId}',
    tags: ['Users'],
    summary: 'Retrieves a user',
    description:
      "Retrieves a user identified by `userId`. `userId` refers to the user's ID by default, or optionally email as specified by the `IdProperty` query param.",
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      userId: z.string().meta({ examples: [null] }),
      idProperty: z
        .enum(['EMAIL', 'USER_ID'])
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .output(PublicUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSettingsUsers202609UserId = os
  .route({
    method: 'PUT',
    path: '/settings/users/2026-09/{userId}',
    tags: ['Users'],
    summary: 'Modifies a user',
    description:
      "Modifies a user identified by `userId`. `userId` refers to the user's ID by default, or optionally email as specified by the `IdProperty` query param.",
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      userId: z.string().meta({ examples: [null] }),
      idProperty: z
        .enum(['EMAIL', 'USER_ID'])
        .meta({ examples: [null] })
        .exactOptional(),
      firstName: z
        .string()
        .meta({
          description: 'The first name of the user. It is a string value.',
          examples: [null],
        })
        .exactOptional(),
      lastName: z
        .string()
        .meta({ description: 'The last name of the user. It is a string value.', examples: [null] })
        .exactOptional(),
      primaryTeamId: z
        .string()
        .meta({
          description: "The identifier for the user's primary team. It is a string value.",
          examples: [null],
        })
        .exactOptional(),
      roleId: z
        .string()
        .meta({
          description: "The identifier for the user's role. It is a string value.",
          examples: [null],
        })
        .exactOptional(),
      seatNames: z
        .array(z.string().meta({ examples: [null] }))
        .meta({
          description:
            'An array of seat names associated with the user. Each item in the array is a string.',
          examples: [null],
        })
        .exactOptional(),
      secondaryTeamIds: z
        .array(z.string().meta({ examples: [null] }))
        .meta({
          description:
            "An array of identifiers for the user's secondary teams. Each item in the array is a string.",
          examples: [null],
        })
        .exactOptional(),
    }),
  )
  .output(PublicUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSettingsUsers202609UserId = os
  .route({
    method: 'DELETE',
    path: '/settings/users/2026-09/{userId}',
    tags: ['Users'],
    summary: 'Removes a user',
    description:
      "Removes a user identified by `userId`. `userId` refers to the user's ID by default, or optionally email as specified by the `IdProperty` query param.",
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    z.object({
      userId: z.string().meta({ examples: [null] }),
      idProperty: z
        .enum(['EMAIL', 'USER_ID'])
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
