import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  CreateUserResponseSchema,
  LoginResponseSchema,
  RequestPasswordResetResponseSchema,
  SigninResponseSchema,
  SigninSchema,
  UserRecordSchema,
} from './components'

export const contract = {
  postChangePassword: oc
    .route({
      method: 'POST',
      path: '/changePassword',
      tags: ['Passwords'],
      summary: 'Used for changing your password',
      description: 'Pass in your old password and your new password',
      successDescription: 'Success',
    })
    .input(
      z.object({
        old_password: z
          .string()
          .meta({ description: 'The old (current) password', examples: ['hunter3'] })
          .exactOptional(),
        password: z
          .string()
          .meta({ description: 'The new password', examples: ['hunter4'] })
          .exactOptional(),
      }),
    ),
  postLogin: oc
    .route({
      method: 'POST',
      path: '/login',
      tags: ['Authentication'],
      summary: 'Log in to get an API token',
      description: 'Submit your email and password to get an API token',
      successDescription: 'Success',
    })
    .input(
      z.object({
        email: z
          .string()
          .meta({ examples: ['aijaz@example.org'] })
          .exactOptional(),
        password: z
          .string()
          .meta({ examples: ['hunter2'] })
          .exactOptional(),
        source: z.enum(['iOS', 'android', 'web']).exactOptional(),
      }),
    )
    .output(LoginResponseSchema),
  postLogout: oc.route({
    method: 'POST',
    path: '/logout',
    tags: ['Authentication'],
    summary: 'Log out',
    description: 'Log out by deleting your token off the server.',
    successDescription: 'Success',
  }),
  postRequestPasswordReset: oc
    .route({
      method: 'POST',
      path: '/requestPasswordReset',
      tags: ['Passwords'],
      summary: 'Used for requesting a password reset code',
      description:
        "The admin should run this on behalf of a user who forgot their password.  The API will generate a password reset code which the admin should then provide to the user. The user can use their client to reset their password. Normally the password reset code is mailed to the user, but I didn't want to do this in this case because I didn't want to  introduce the complicated dependency of having an SMTP server just for this purpose. Doing it this way makes it easy for people to adopt this  API.\n",
      successDescription: 'Success',
    })
    .input(
      z.object({
        email: z
          .string()
          .meta({
            description: 'The user whose password you want to reset',
            examples: ['user@example.com'],
          })
          .exactOptional(),
      }),
    )
    .output(RequestPasswordResetResponseSchema),
  postSignin: oc
    .route({
      method: 'POST',
      path: '/signin',
      tags: ['Attendees signins'],
      description: 'Create a new signin record',
      successDescription: 'Success',
    })
    .input(SigninSchema)
    .output(SigninResponseSchema),
  getSigninSigninId: oc
    .route({
      method: 'GET',
      path: '/signin/{signinId}',
      tags: ['Attendees signins'],
      summary: 'Retrieve the information associated with a signin record',
      description: 'Retrieve the information associated with a signin record\n',
      successDescription: 'Success',
    })
    .input(
      z.object({
        signinId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    )
    .output(SigninSchema),
  putSigninSigninId: oc
    .route({
      method: 'PUT',
      path: '/signin/{signinId}',
      tags: ['Attendees signins'],
      summary: 'Update a signin record',
      description: 'Update a signin record\n',
      successDescription: 'Success',
    })
    .input(
      z.object({
        signinId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
        dt: z
          .number()
          .meta({
            description: 'The original scan time in number of seconds since 1/1/1970 (GMT)',
            examples: [1593409124.23],
          })
          .exactOptional(),
        email: z
          .string()
          .meta({ description: "The person's email", examples: ['jqp@example.com'] })
          .exactOptional(),
        id: z
          .int()
          .meta({ description: 'The record id', examples: [125] })
          .exactOptional(),
        name: z.string().meta({ description: "The person's name", examples: ['John Q. Public'] }),
        phone: z
          .string()
          .meta({ description: "The person's phone number", examples: ['(111)222-3333'] }),
      }),
    )
    .output(UserRecordSchema),
  deleteSigninSigninId: oc
    .route({
      method: 'DELETE',
      path: '/signin/{signinId}',
      tags: ['Attendees signins'],
      summary: 'Delete a signin record',
      description: 'Delete a signin record      \n',
      successDescription: 'Success',
    })
    .input(
      z.object({
        signinId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
  getSignins: oc
    .route({
      method: 'GET',
      path: '/signins',
      tags: ['Attendees signins'],
      summary: 'Get signin info',
      description: 'Returns a list of signin objects sorted by signin ID descending.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        less_than: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        return_count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
      }),
    )
    .output(z.array(SigninSchema)),
  postUser: oc
    .route({
      method: 'POST',
      path: '/user',
      tags: ['Team Members'],
      summary: 'Create a user',
      description: 'Use this endpoint to create a team member (user) record',
      successDescription: 'Success',
    })
    .input(
      z.object({
        admin: z
          .boolean()
          .meta({
            description:
              'If the user has admin privileges then the user will be able to create password reset requests on behalf of other users, and will also be able to view and edit  the data of other users.\n',
            examples: [true],
          })
          .exactOptional(),
        email: z
          .string()
          .meta({
            description: 'The email address of the user record you want to create',
            examples: ['user@example.com'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'The name of the user record you want to create',
            examples: ['Jane Doe'],
          })
          .exactOptional(),
        read_only: z
          .boolean()
          .meta({
            description: 'Not used in this version of the API. For future use.',
            examples: [false],
          })
          .exactOptional(),
      }),
    )
    .output(CreateUserResponseSchema),
  getUserUserId: oc
    .route({
      method: 'GET',
      path: '/user/{userId}',
      tags: ['Team Members'],
      summary: "Retrieve the information associated with a team member's user record",
      description: "Retrieve the information associated with a user's account\n",
      successDescription: 'Success',
    })
    .input(
      z.object({
        userId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    )
    .output(UserRecordSchema),
  deleteUserUserId: oc
    .route({
      method: 'DELETE',
      path: '/user/{userId}',
      tags: ['Team Members'],
      summary: "Delete a team member's user record",
      description:
        'To preserve referential integrity in the database, the user account  will not be deleted from the database. Rather, the password will be set to the empty string, effectively preventing that user from logging in. Furthermore, all active sessions for that user will be deleted, as will any password reset tokens. \n',
      successDescription: 'Success',
    })
    .input(
      z.object({
        userId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
  getUsers: oc
    .route({
      method: 'GET',
      path: '/users',
      tags: ['Team Members'],
      summary: "Retrieve the information associated with all team members' user records",
      description: "Retrieve the information associated with all team members' user records\n",
      successDescription: 'Success',
    })
    .output(z.array(UserRecordSchema)),
  postVerifyPasswordChange: oc
    .route({
      method: 'POST',
      path: '/verifyPasswordChange',
      tags: ['Passwords'],
      summary: 'Used for resetting your password when you forgot it',
      description:
        'Another endpoint will generate a password reset code for you. You should  use the client app to submit the reset code along with the new password to change your password.\n',
      successDescription: 'Success',
    })
    .input(
      z.object({
        guid: z
          .string()
          .meta({
            description: 'The password reset code',
            examples: ['d5e53b3a-ffc1-4436-b085-04aaed5ec861'],
          })
          .exactOptional(),
        password: z
          .string()
          .meta({ description: 'The new password', examples: ['hunter3'] })
          .exactOptional(),
      }),
    ),
}
