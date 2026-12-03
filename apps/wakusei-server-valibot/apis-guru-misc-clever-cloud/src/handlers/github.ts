import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.array(ApplicationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGithubCallback = os
  .route({
    method: 'GET',
    path: '/github/callback',
    tags: ['all', 'github'],
    successDescription: 'githubCallback',
  })
  .input(
    v.object({
      code: v.optional(v.string()),
      state: v.optional(v.string()),
      error: v.optional(v.string()),
      error_description: v.optional(v.string()),
      error_uri: v.optional(v.string()),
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
  .output(v.array(KeySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGithubLink = os
  .route({
    method: 'GET',
    path: '/github/link',
    tags: ['all', 'github'],
    successDescription: 'linkGithub',
  })
  .input(v.object({ transactionId: v.optional(v.string()), redirectUrl: v.optional(v.string()) }))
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
  .input(v.object({ redirectUrl: v.optional(v.string()), fromAuthorize: v.optional(v.string()) }))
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
  .input(v.object({ redirectUrl: v.optional(v.string()), fromAuthorize: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGithubSignup = os
  .route({
    method: 'POST',
    path: '/github/signup',
    tags: ['all', 'github'],
    successDescription: 'finsihGithubSignup',
  })
  .input(
    v.object({
      transactionId: v.optional(v.string()),
      name: v.optional(v.string()),
      otherId: v.optional(v.string()),
      otherEmail: v.optional(v.string()),
      password: v.optional(v.string()),
      autoLink: v.optional(v.string()),
      terms: v.optional(v.string()),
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
