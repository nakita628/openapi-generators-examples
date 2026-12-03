import { os } from '@orpc/server'
import { type } from 'arktype'

export const postRegistration = os
  .route({
    method: 'POST',
    path: '/registration',
    tags: ['authentication'],
    summary: 'Login with email',
    description:
      'Request a new login for a user to get a token. This will respond with a verification token and send an email to confirm the request. Once confirmed you can use the verification token to get an authentication token.',
    successDescription: 'The request was successful and an email was sent',
  })
  .input(
    type({
      email: type('string').describe('The user email.'),
      'tokenName?': type('string').describe(
        'The desired name for the token. It will be displayed on the user account details.',
      ),
    }),
  )
  .output(
    type({
      securityCode: type('string').describe(
        'The code the user is going to receive on the email. **Must** be displayed to the user so they can verify the request is the correct.',
      ),
      token: type('string').describe(
        'The token used to verify the user accepted the login request',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRegistrationVerify = os
  .route({
    method: 'GET',
    path: '/registration/verify',
    tags: ['authentication'],
    summary: 'Verify a login request to get an authentication token',
    description:
      'Verify the user accepted the login request and get a authentication token. The user email address and the token received after requesting the login must be added to the URL as a query string with the names `email` and `token`.',
    successDescription: 'The verification was successful.',
  })
  .input(
    type({
      'email?': type('string').describe('Email to verify the login.'),
      token: type('string').describe('The token returned when the login was requested.'),
      'tokenName?': type('string').describe(
        'The desired name for the token. It will be displayed on the user account details.',
      ),
      'ssoUserId?': type('string').describe(
        'The SAML Profile ID, when connecting a SAML Profile to a Team member for the first time.',
      ),
    }),
  )
  .output(
    type({
      email: type('string').describe('Email address of the authenticated user.'),
      'teamId?': type('string').describe(
        'When completing SAML Single Sign-On authentication, this will be the ID of the Team that was authenticated for.',
      ),
      token: type('string').describe(
        'The user authentication token that can be used to perform API requests.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
