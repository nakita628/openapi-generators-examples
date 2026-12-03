import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          old_password: v.pipe(
            v.string(),
            v.description('The old (current) password'),
            v.metadata({ examples: ['hunter3'] }),
          ),
          password: v.pipe(
            v.string(),
            v.description('The new password'),
            v.metadata({ examples: ['hunter4'] }),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          email: v.pipe(v.string(), v.metadata({ examples: ['aijaz@example.org'] })),
          password: v.pipe(v.string(), v.metadata({ examples: ['hunter2'] })),
          source: v.picklist(['iOS', 'android', 'web']),
        }),
      ),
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
      v.partial(
        v.object({
          email: v.pipe(
            v.string(),
            v.description('The user whose password you want to reset'),
            v.metadata({ examples: ['user@example.com'] }),
          ),
        }),
      ),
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
      v.object({
        signinId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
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
      v.object({
        signinId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
        dt: v.optional(
          v.pipe(
            v.number(),
            v.description('The original scan time in number of seconds since 1/1/1970 (GMT)'),
            v.metadata({ examples: [1593409124.23] }),
          ),
        ),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description("The person's email"),
            v.metadata({ examples: ['jqp@example.com'] }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The record id'),
            v.metadata({ examples: [125] }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description("The person's name"),
          v.metadata({ examples: ['John Q. Public'] }),
        ),
        phone: v.pipe(
          v.string(),
          v.description("The person's phone number"),
          v.metadata({ examples: ['(111)222-3333'] }),
        ),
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
      v.object({
        signinId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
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
      v.object({
        less_than: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        return_count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
      }),
    )
    .output(v.array(SigninSchema)),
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
      v.partial(
        v.object({
          admin: v.pipe(
            v.boolean(),
            v.description(
              'If the user has admin privileges then the user will be able to create password reset requests on behalf of other users, and will also be able to view and edit  the data of other users.\n',
            ),
            v.metadata({ examples: [true] }),
          ),
          email: v.pipe(
            v.string(),
            v.description('The email address of the user record you want to create'),
            v.metadata({ examples: ['user@example.com'] }),
          ),
          name: v.pipe(
            v.string(),
            v.description('The name of the user record you want to create'),
            v.metadata({ examples: ['Jane Doe'] }),
          ),
          read_only: v.pipe(
            v.boolean(),
            v.description('Not used in this version of the API. For future use.'),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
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
      v.object({
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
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
      v.object({
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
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
    .output(v.array(UserRecordSchema)),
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
      v.partial(
        v.object({
          guid: v.pipe(
            v.string(),
            v.description('The password reset code'),
            v.metadata({ examples: ['d5e53b3a-ffc1-4436-b085-04aaed5ec861'] }),
          ),
          password: v.pipe(
            v.string(),
            v.description('The new password'),
            v.metadata({ examples: ['hunter3'] }),
          ),
        }),
      ),
    ),
}
