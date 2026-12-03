import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(z.array(ApplicationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGithubCallback = os
  .route({
    method: 'GET',
    path: '/github/callback',
    tags: ['all', 'github'],
    successDescription: 'githubCallback',
  })
  .input(
    z.object({
      code: z.string().exactOptional(),
      state: z.string().exactOptional(),
      error: z.string().exactOptional(),
      error_description: z.string().exactOptional(),
      error_uri: z.string().exactOptional(),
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
  .output(z.array(KeySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGithubLink = os
  .route({
    method: 'GET',
    path: '/github/link',
    tags: ['all', 'github'],
    successDescription: 'linkGithub',
  })
  .input(
    z.object({
      transactionId: z.string().exactOptional(),
      redirectUrl: z.string().exactOptional(),
    }),
  )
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
  .input(
    z.object({
      redirectUrl: z.string().exactOptional(),
      fromAuthorize: z.string().exactOptional(),
    }),
  )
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
  .input(
    z.object({
      redirectUrl: z.string().exactOptional(),
      fromAuthorize: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGithubSignup = os
  .route({
    method: 'POST',
    path: '/github/signup',
    tags: ['all', 'github'],
    successDescription: 'finsihGithubSignup',
  })
  .input(
    z.object({
      transactionId: z.string().exactOptional(),
      name: z.string().exactOptional(),
      otherId: z.string().exactOptional(),
      otherEmail: z.string().exactOptional(),
      password: z.string().exactOptional(),
      autoLink: z.string().exactOptional(),
      terms: z.string().exactOptional(),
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
