import { os } from '@orpc/server'
import {
  IdealAuthLinkRequestSchema,
  IdealAuthLinkResponseSchema,
  IdealAuthenticateRequestSchema,
  IdealAuthenticateResponseSchema,
  ProfileRegistrationRequestSchema,
  ProfileRegistrationResponseSchema,
} from '../components'

export const postIdealProfileAuthLink = os
  .route({
    method: 'POST',
    path: '/ideal/profile/auth-link',
    tags: ['iDEAL profiles'],
    summary: 'Manage an iDEAL profile',
    description:
      'Manage an already registered iDEAL profile. Generates a redirection URL to manage the iDEAL profile linked to the account holder from the request.',
    successDescription: 'OK - The request has succeeded.',
  })
  .input(IdealAuthLinkRequestSchema)
  .output(IdealAuthLinkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdealProfileAuthenticate = os
  .route({
    method: 'POST',
    path: '/ideal/profile/authenticate',
    tags: ['iDEAL profiles'],
    summary: 'Authenticate iDEAL profile',
    description:
      'Generates an redirection URL to finish the authentication flow when requested by iDEAL. Before calling this endpoint, make sure that your user has completed multi-factor authentication.',
    successDescription: 'OK - The request has succeeded.',
  })
  .input(IdealAuthenticateRequestSchema)
  .output(IdealAuthenticateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdealProfileRegister = os
  .route({
    method: 'POST',
    path: '/ideal/profile/register',
    tags: ['iDEAL profiles'],
    summary: 'Register an iDEAL profile',
    description:
      'Register a new iDEAL profile. The profile is linked to the account holder and payment instruments included in the request. The user must be redirected to the URL in the response to finish their IDEAL profile registration.',
    successDescription: 'OK - The request has succeeded.',
  })
  .input(ProfileRegistrationRequestSchema)
  .output(ProfileRegistrationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
