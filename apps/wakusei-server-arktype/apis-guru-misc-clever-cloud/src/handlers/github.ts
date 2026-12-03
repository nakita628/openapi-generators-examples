import { os } from '@orpc/server'
import { type } from 'arktype'
import { ApplicationSchema, KeySchema, TransactionIdSchema } from '../components'

export const getGithub = os
  .route({
    method: 'GET',
    path: '/github',
    tags: ['all', 'github'],
    successDescription: 'startGithub',
  })
  .output(TransactionIdSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGithubApplications = os
  .route({
    method: 'GET',
    path: '/github/applications',
    tags: ['all', 'applications', 'github'],
    successDescription: 'getGithubApplications',
  })
  .output(type(ApplicationSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGithubCallback = os
  .route({
    method: 'GET',
    path: '/github/callback',
    tags: ['all', 'github'],
    successDescription: 'githubCallback',
  })
  .input(
    type({
      'code?': type('string'),
      'state?': type('string'),
      'error?': type('string'),
      'error_description?': type('string'),
      'error_uri?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGithubEmails = os
  .route({
    method: 'GET',
    path: '/github/emails',
    tags: ['all', 'github'],
    successDescription: 'getGithubEmails',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGithubKeys = os
  .route({
    method: 'GET',
    path: '/github/keys',
    tags: ['all', 'github'],
    successDescription: 'getGithubKeys',
  })
  .output(type(KeySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGithubLink = os
  .route({
    method: 'GET',
    path: '/github/link',
    tags: ['all', 'github'],
    successDescription: 'linkGithub',
  })
  .input(type({ 'transactionId?': type('string'), 'redirectUrl?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGithubLink = os
  .route({
    method: 'DELETE',
    path: '/github/link',
    tags: ['all', 'github'],
    successDescription: 'unlinkGithub',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGithubLogin = os
  .route({
    method: 'GET',
    path: '/github/login',
    tags: ['all', 'github'],
    successDescription: 'githubLogin',
  })
  .input(type({ 'redirectUrl?': type('string'), 'fromAuthorize?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGithubRedeploy = os
  .route({
    method: 'POST',
    path: '/github/redeploy',
    tags: ['all', 'github'],
    successDescription: 'redeployApp',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGithubSignup = os
  .route({
    method: 'GET',
    path: '/github/signup',
    tags: ['all', 'github'],
    successDescription: 'githubSignup',
  })
  .input(type({ 'redirectUrl?': type('string'), 'fromAuthorize?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGithubSignup = os
  .route({
    method: 'POST',
    path: '/github/signup',
    tags: ['all', 'github'],
    successDescription: 'finsihGithubSignup',
  })
  .input(
    type({
      'transactionId?': type('string'),
      'name?': type('string'),
      'otherId?': type('string'),
      'otherEmail?': type('string'),
      'password?': type('string'),
      'autoLink?': type('string'),
      'terms?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGithubUsername = os
  .route({
    method: 'GET',
    path: '/github/username',
    tags: ['all', 'github'],
    successDescription: 'getGithubUsername',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
