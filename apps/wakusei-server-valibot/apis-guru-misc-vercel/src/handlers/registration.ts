import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      email: v.pipe(
        v.string(),
        v.description('The user email.'),
        v.metadata({ examples: ['user@mail.com'] }),
      ),
      tokenName: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The desired name for the token. It will be displayed on the user account details.',
          ),
          v.metadata({ examples: ['Your Client App Name'] }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      securityCode: v.pipe(
        v.string(),
        v.description(
          'The code the user is going to receive on the email. **Must** be displayed to the user so they can verify the request is the correct.',
        ),
        v.metadata({ examples: ['Practical Saola'] }),
      ),
      token: v.pipe(
        v.string(),
        v.description('The token used to verify the user accepted the login request'),
        v.metadata({ examples: ['T1dmvPu36nmyYisXAs7IRzcR'] }),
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
    v.object({
      email: v.optional(v.pipe(v.string(), v.description('Email to verify the login.'))),
      token: v.pipe(v.string(), v.description('The token returned when the login was requested.')),
      tokenName: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The desired name for the token. It will be displayed on the user account details.',
          ),
          v.metadata({ examples: ['Your Client App Name'] }),
        ),
      ),
      ssoUserId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The SAML Profile ID, when connecting a SAML Profile to a Team member for the first time.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      email: v.pipe(
        v.string(),
        v.description('Email address of the authenticated user.'),
        v.metadata({ examples: ['amy@example.com'] }),
      ),
      teamId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'When completing SAML Single Sign-On authentication, this will be the ID of the Team that was authenticated for.',
          ),
          v.metadata({ examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'] }),
        ),
      ),
      token: v.pipe(
        v.string(),
        v.description('The user authentication token that can be used to perform API requests.'),
        v.metadata({ examples: ['1ioXyz9Ue4xdCYGROet1dlKd'] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
