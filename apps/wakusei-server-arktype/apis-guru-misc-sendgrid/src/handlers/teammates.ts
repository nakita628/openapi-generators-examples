import { os } from '@orpc/server'
import { type } from 'arktype'

export const getTeammates = os
  .route({
    method: 'GET',
    path: '/teammates',
    tags: ['Teammates'],
    summary: 'Retrieve all teammates',
    description:
      '**This endpoint allows you to retrieve a list of all current Teammates.**\n\nYou can limit the number of results returned using the `limit` query paramater. To return results from a specific Teammate, use the `offset` paramter. The Response Headers will include pagination info.',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 500'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    }),
  )
  .output(
    type({
      'result?': type(
        type({
          'address?': type('string').describe("(optional) Teammate's address"),
          'address2?': type('string').describe("(optional) Teammate's address"),
          'city?': type('string').describe("(optional) Teammate's city"),
          'country?': type('string').describe("(optional) Teammate's country"),
          'email?': type('string').describe("Teammate's email"),
          'first_name?': type('string').describe("Teammate's first name"),
          'is_admin?': type('boolean').describe('Set to true if teammate has admin privileges'),
          'last_name?': type('string').describe("Teammate's last name"),
          'phone?': type('string').describe("(optional) Teammate's phone number"),
          'state?': type('string').describe("(optional) Teammate's state"),
          'user_type?': type("'admin' | 'owner' | 'teammate'").describe(
            'Indicate the type of user: owner user, teammate admin user, or normal teammate',
          ),
          'username?': type('string').describe("Teammate's username"),
          'website?': type('string').describe("(optional) Teammate's website"),
          'zip?': type('string').describe("(optional) Teammate's zip"),
        }),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeammates = os
  .route({
    method: 'POST',
    path: '/teammates',
    tags: ['Teammates'],
    summary: 'Invite teammate',
    description:
      "**This endpoint allows you to invite a Teammate to your account via email.**\n\nYou can set a Teammate's initial permissions using the `scopes` array in the request body. Teammate's will receive a minimum set of scopes from Twilio SendGrid that are necessary for the Teammate to function.\n\n**Note:** A teammate invite will expire after 7 days, but you may resend the invitation at any time to reset the expiration date.",
    successStatus: 201,
  })
  .input(
    type({
      email: type('string')
        .and(/^.*@.*\..*/)
        .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe("New teammate's email"),
      is_admin: type('boolean').describe('Set to true if teammate should be an admin user'),
      scopes: type('string[]').describe(
        'Set to specify list of scopes that teammate should have. Should be empty if teammate is an admin.',
      ),
    }),
  )
  .output(
    type({
      'email?': type('string').describe("Teammate's email address"),
      'is_admin?': type('boolean').describe('Set to true if teammate should have admin privileges'),
      'scopes?': type('unknown[]').describe(
        'Initial set of permissions to give to teammate if they accept the invite',
      ),
      'token?': type('string').describe('Token to identify invite'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeammatesPending = os
  .route({
    method: 'GET',
    path: '/teammates/pending',
    tags: ['Teammates'],
    summary: 'Retrieve all pending teammates',
    description:
      '**This endpoint allows you to retrieve a list of all pending Teammate invitations.**\n\nEach teammate invitation is valid for 7 days. Users may resend the invitation to refresh the expiration date.',
  })
  .output(
    type({
      'result?': type(
        type({
          'email?': type('string').describe('Email address teammate invite will be sent to'),
          'expiration_date?': type('number.integer').describe(
            'timestamp indicates when invite will expire. Expiration is 7 days after invite creation',
          ),
          'is_admin?': type('boolean').describe(
            'Set to true to indicate teammate should have the same set of permissions as parent user',
          ),
          'scopes?': type('string[]').describe(
            'List of permissions to give teammate if they accept',
          ),
          'token?': type('string').describe('Invitation token used to identify user'),
        }),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTeammatesPendingToken = os
  .route({
    method: 'DELETE',
    path: '/teammates/pending/{token}',
    tags: ['Teammates'],
    summary: 'Delete pending teammate',
    description: '**This endpoint allows you to delete a pending teammate invite.**',
    successStatus: 204,
  })
  .input(type({ token: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeammatesPendingTokenResend = os
  .route({
    method: 'POST',
    path: '/teammates/pending/{token}/resend',
    tags: ['Teammates'],
    summary: 'Resend teammate invite',
    description:
      '**This endpoint allows you to resend a Teammate invitation.**\n\nTeammate invitations will expire after 7 days. Resending an invitation will reset the expiration date.',
  })
  .input(type({ token: type('string') }))
  .output(
    type({
      'email?': type('string').describe("Teammate's email address"),
      'is_admin?': type('boolean').describe('Set to true if teammate should have admin privileges'),
      'scopes?': type('string[]').describe(
        'Initial set of permissions to give to teammate if they accept the invite',
      ),
      'token?': type('string').describe('ID to identify invite'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeammatesUsername = os
  .route({
    method: 'GET',
    path: '/teammates/{username}',
    tags: ['Teammates'],
    summary: 'Retrieve specific teammate',
    description:
      '**This endpoint allows you to retrieve a specific Teammate by username.**\n\nYou can retrieve the username\'s for each of your Teammates using the "Retrieve all Teammates" endpoint.',
  })
  .input(type({ username: type('string') }))
  .output(
    type({
      'address?': type('string').describe("(optional) Teammate's address"),
      'address2?': type('string').describe("(optional) Teammate's address"),
      'city?': type('string').describe("(optional) Teammate's city"),
      'country?': type('string').describe("(optional) Teammate's country"),
      'email?': type('string').describe("Teammate's email"),
      'first_name?': type('string').describe("Teammate's first name"),
      'is_admin?': type('boolean').describe('Set to true if teammate has admin privileges'),
      'last_name?': type('string').describe("Teammate's last name"),
      'phone?': type('string').describe("(optional) Teammate's phone number"),
      'scopes?': type('unknown[]').describe('Scopes associated to teammate'),
      'state?': type('string').describe("(optional) Teammate's state"),
      'user_type?': type("'admin' | 'owner' | 'teammate'").describe(
        'Indicate the type of user: account owner, teammate admin user, or normal teammate',
      ),
      'username?': type('string').describe("Teammate's username"),
      'website?': type('string').describe("(optional) Teammate's website"),
      'zip?': type('string').describe("(optional) Teammate's zip"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTeammatesUsername = os
  .route({
    method: 'DELETE',
    path: '/teammates/{username}',
    tags: ['Teammates'],
    summary: 'Delete teammate',
    description:
      '**This endpoint allows you to delete a teammate.**\n\n**Only the parent user or an admin teammate can delete another teammate.**',
    successStatus: 204,
  })
  .input(type({ username: type('string') }))
  .output(type({ 'errors?': type(type({ 'field?': 'string', 'message?': 'string' })).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTeammatesUsername = os
  .route({
    method: 'PATCH',
    path: '/teammates/{username}',
    tags: ['Teammates'],
    summary: "Update teammate's permissions",
    description:
      '**This endpoint allows you to update a teammate’s permissions.**\n\nTo turn a teammate into an admin, the request body should contain an `is_admin` set to `true`. Otherwise, set `is_admin` to `false` and pass in all the scopes that a teammate should have.\n\n**Only the parent user or other admin teammates can update another teammate’s permissions.**\n\n**Admin users can only update permissions.**',
  })
  .input(
    type({
      username: type('string'),
      is_admin: type('boolean').describe(
        'Set to True if this teammate should be promoted to an admin user. If True, scopes should be an empty array.',
      ),
      scopes: type('string[]').describe(
        'Provide list of scopes that should be given to teammate. If specifying list of scopes, is_admin should be set to False.',
      ),
    }),
  )
  .output(
    type({
      'address?': type('string').describe("(optional) Teammate's address"),
      'address2?': type('string').describe("(optional) Teammate's address"),
      'city?': type('string').describe("(optional) Teammate's city"),
      'country?': type('string').describe("(optional) Teammate's country"),
      'email?': type('string').describe("Teammate's email address"),
      'first_name?': type('string').describe("Teammate's first name"),
      'is_admin?': type('boolean').describe('Set to true if teammate has admin priveleges'),
      'last_name?': type('string').describe("Teammate's last name"),
      'phone?': type('string').describe("(optional) Teammate's phone number"),
      'scopes?': type('string[]').describe('Scopes given to teammate'),
      'state?': type('string').describe("(optional) Teammate's state"),
      'user_type?': type("'admin' | 'owner' | 'teammate'").describe(
        'Indicate the type of user: owner user, teammate admin user, or normal teammate',
      ),
      'username?': type('string').describe("Teammate's username"),
      'website?': type('string').describe("(optional) Teammate's website"),
      'zip?': type('string').describe("(optional) Teammate's zip"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
