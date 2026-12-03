import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        'old_password?': type('string').describe('The old (current) password'),
        'password?': type('string').describe('The new password'),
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
      type({ 'email?': 'string', 'password?': 'string', 'source?': "'iOS' | 'android' | 'web'" }),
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
    .input(type({ 'email?': type('string').describe('The user whose password you want to reset') }))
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
      type({
        signinId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        signinId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dt?': type('number').describe(
          'The original scan time in number of seconds since 1/1/1970 (GMT)',
        ),
        'email?': type('string').describe("The person's email"),
        'id?': type('number.integer').describe('The record id'),
        name: type('string').describe("The person's name"),
        phone: type('string').describe("The person's phone number"),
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
      type({
        signinId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        'less_than?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'return_count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    )
    .output(type(SigninSchema).array()),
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
      type({
        'admin?': type('boolean').describe(
          'If the user has admin privileges then the user will be able to create password reset requests on behalf of other users, and will also be able to view and edit  the data of other users.\n',
        ),
        'email?': type('string').describe(
          'The email address of the user record you want to create',
        ),
        'name?': type('string').describe('The name of the user record you want to create'),
        'read_only?': type('boolean').describe(
          'Not used in this version of the API. For future use.',
        ),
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
      type({
        userId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        userId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
    .output(type(UserRecordSchema).array()),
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
      type({
        'guid?': type('string').describe('The password reset code'),
        'password?': type('string').describe('The new password'),
      }),
    ),
}
