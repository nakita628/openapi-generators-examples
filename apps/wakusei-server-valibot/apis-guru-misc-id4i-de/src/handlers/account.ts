import { os } from '@orpc/server'
import {
  CompleteUserRegistrationRequestSchema,
  PasswordResetRequestSchema,
  PasswordResetVerificationRequestSchema,
  RegistrationVerificationTokenPresentationSchema,
  SimpleMessageResponseSchema,
  UserRegistrationRequestSchema,
  UserRegistrationResponseSchema,
} from '../components'

export const postAccountPassword = os
  .route({
    method: 'POST',
    path: '/account/password',
    tags: ['Accounts'],
    summary: 'Request password reset',
    description: 'Requesting a reset for a new password. ',
  })
  .input(PasswordResetRequestSchema)
  .output(SimpleMessageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountPassword = os
  .route({
    method: 'PUT',
    path: '/account/password',
    tags: ['Accounts'],
    summary: 'Verify password reset',
    description: 'Setting a new password and verifying the request to set the password.',
  })
  .input(PasswordResetVerificationRequestSchema)
  .output(SimpleMessageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountRegistration = os
  .route({
    method: 'POST',
    path: '/account/registration',
    tags: ['Accounts'],
    summary: 'Register user',
    description: 'Registering a new user.',
  })
  .input(UserRegistrationRequestSchema)
  .output(UserRegistrationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountRegistration = os
  .route({
    method: 'PUT',
    path: '/account/registration',
    tags: ['Accounts'],
    summary: 'Complete registration',
    description:
      'Completing a registration e.g. for invited users. Finish registration with a username and a password.',
  })
  .input(CompleteUserRegistrationRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountVerification = os
  .route({
    method: 'POST',
    path: '/account/verification',
    tags: ['Accounts'],
    summary: 'Verify registration',
    description: 'Verifies a new user registration.',
  })
  .input(RegistrationVerificationTokenPresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
