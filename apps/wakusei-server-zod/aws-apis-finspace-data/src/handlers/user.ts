import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreateUserResponseSchema,
  DisableUserResponseSchema,
  EnableUserResponseSchema,
  GetUserResponseSchema,
  ListPermissionGroupsByUserResponseSchema,
  ResetUserPasswordResponseSchema,
  UpdateUserResponseSchema,
} from '../components'

export const postUser = os
  .route({
    method: 'POST',
    path: '/user',
    description: 'Creates a new user in FinSpace.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      emailAddress: z
        .string()
        .regex(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,4}/)
        .min(4)
        .max(320)
        .meta({
          description:
            "The email address of the user that you want to register. The email address serves as a uniquer identifier for each user and cannot be changed after it's created.",
        }),
      type: z
        .enum(['SUPER_USER', 'APP_USER'])
        .meta({
          description:
            '<p>The option to indicate the type of user. Use one of the following options to specify this parameter:</p> <ul> <li> <p> <code>SUPER_USER</code> – A user with permission to all the functionality and data in FinSpace.</p> </li> <li> <p> <code>APP_USER</code> – A user with specific permissions in FinSpace. The users are assigned permissions by adding them to a permission group.</p> </li> </ul>',
        }),
      firstName: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(50)
        .meta({ description: 'The first name of the user that you want to register.' })
        .exactOptional(),
      lastName: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(50)
        .meta({ description: 'The last name of the user that you want to register.' })
        .exactOptional(),
      ApiAccess: z
        .enum(['ENABLED', 'DISABLED'])
        .meta({
          description:
            '<p>The option to indicate whether the user can use the <code>GetProgrammaticAccessCredentials</code> API to obtain credentials that can then be used to access other FinSpace Data API operations.</p> <ul> <li> <p> <code>ENABLED</code> – The user has permissions to use the APIs.</p> </li> <li> <p> <code>DISABLED</code> – The user does not have permissions to use any APIs.</p> </li> </ul>',
        })
        .exactOptional(),
      apiAccessPrincipalArn: z
        .string()
        .regex(/^arn:aws[a-z\-]*:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+$/)
        .min(20)
        .max(2048)
        .meta({
          description:
            'The ARN identifier of an AWS user or role that is allowed to call the <code>GetProgrammaticAccessCredentials</code> API to obtain a credentials token for a specific FinSpace user. This must be an IAM role within your FinSpace account.',
        })
        .exactOptional(),
      clientToken: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(128)
        .meta({ description: 'Idempotence Token for API operations' })
        .exactOptional(),
    }),
  )
  .output(CreateUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIdDisable = os
  .route({
    method: 'POST',
    path: '/user/{userId}/disable',
    description: 'Denies access to the FinSpace web application and API for the specified user.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      userId: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(26),
      clientToken: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(128)
        .meta({ description: 'Idempotence Token for API operations' })
        .exactOptional(),
    }),
  )
  .output(DisableUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIdEnable = os
  .route({
    method: 'POST',
    path: '/user/{userId}/enable',
    description: ' Allows the specified user to access the FinSpace web application and API.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      userId: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(26),
      clientToken: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(128)
        .meta({ description: 'Idempotence Token for API operations' })
        .exactOptional(),
    }),
  )
  .output(EnableUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserId = os
  .route({
    method: 'GET',
    path: '/user/{userId}',
    description: 'Retrieves details for a specific user.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      userId: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(26),
    }),
  )
  .output(GetUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserId = os
  .route({
    method: 'PUT',
    path: '/user/{userId}',
    description:
      'Modifies the details of the specified user account. You cannot update the <code>userId</code> for a user.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      userId: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(26),
      type: z
        .enum(['SUPER_USER', 'APP_USER'])
        .meta({
          description:
            '<p>The option to indicate the type of user.</p> <ul> <li> <p> <code>SUPER_USER</code>– A user with permission to all the functionality and data in FinSpace.</p> </li> <li> <p> <code>APP_USER</code> – A user with specific permissions in FinSpace. The users are assigned permissions by adding them to a permission group.</p> </li> </ul>',
        })
        .exactOptional(),
      firstName: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(50)
        .meta({ description: 'The first name of the user.' })
        .exactOptional(),
      lastName: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(50)
        .meta({ description: 'The last name of the user.' })
        .exactOptional(),
      apiAccess: z
        .enum(['ENABLED', 'DISABLED'])
        .meta({
          description:
            '<p>The option to indicate whether the user can use the <code>GetProgrammaticAccessCredentials</code> API to obtain credentials that can then be used to access other FinSpace Data API operations.</p> <ul> <li> <p> <code>ENABLED</code> – The user has permissions to use the APIs.</p> </li> <li> <p> <code>DISABLED</code> – The user does not have permissions to use any APIs.</p> </li> </ul>',
        })
        .exactOptional(),
      apiAccessPrincipalArn: z
        .string()
        .regex(/^arn:aws[a-z\-]*:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+$/)
        .min(20)
        .max(2048)
        .meta({
          description:
            'The ARN identifier of an AWS user or role that is allowed to call the <code>GetProgrammaticAccessCredentials</code> API to obtain a credentials token for a specific FinSpace user. This must be an IAM role within your FinSpace account.',
        })
        .exactOptional(),
      clientToken: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(128)
        .meta({ description: 'Idempotence Token for API operations' })
        .exactOptional(),
    }),
  )
  .output(UpdateUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIdPermissionGroupsMaxResults = os
  .route({
    method: 'GET',
    path: '/user/{userId}/permission-groups#maxResults',
    description:
      'Lists all the permission groups that are associated with a specific user account.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      userId: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(26),
      nextToken: z.string().exactOptional(),
      maxResults: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      ),
    }),
  )
  .output(ListPermissionGroupsByUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIdPassword = os
  .route({
    method: 'POST',
    path: '/user/{userId}/password',
    description:
      'Resets the password for a specified user ID and generates a temporary one. Only a superuser can reset password for other users. Resetting the password immediately invalidates the previous password associated with the user.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      userId: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(26),
      clientToken: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(128)
        .meta({ description: 'Idempotence Token for API operations' })
        .exactOptional(),
    }),
  )
  .output(ResetUserPasswordResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
