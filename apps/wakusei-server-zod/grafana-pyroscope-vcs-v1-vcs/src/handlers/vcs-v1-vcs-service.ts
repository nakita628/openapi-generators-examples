import { os } from '@orpc/server'
import {
  VcsV1GetCommitRequestSchema,
  VcsV1GetCommitResponseSchema,
  VcsV1GetCommitsRequestSchema,
  VcsV1GetCommitsResponseSchema,
  VcsV1GetFileRequestSchema,
  VcsV1GetFileResponseSchema,
  VcsV1GithubAppRequestSchema,
  VcsV1GithubAppResponseSchema,
  VcsV1GithubLoginRequestSchema,
  VcsV1GithubLoginResponseSchema,
  VcsV1GithubRefreshRequestSchema,
  VcsV1GithubRefreshResponseSchema,
} from '../components'

export const postVcsV1VCSServiceGetCommit = os
  .route({
    method: 'POST',
    path: '/vcs.v1.VCSService/GetCommit',
    tags: ['vcs.v1.VCSService'],
    summary: 'GetCommit',
    successDescription: 'Success',
  })
  .input(VcsV1GetCommitRequestSchema)
  .output(VcsV1GetCommitResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVcsV1VCSServiceGetCommits = os
  .route({
    method: 'POST',
    path: '/vcs.v1.VCSService/GetCommits',
    tags: ['vcs.v1.VCSService'],
    summary: 'GetCommits',
    successDescription: 'Success',
  })
  .input(VcsV1GetCommitsRequestSchema)
  .output(VcsV1GetCommitsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVcsV1VCSServiceGetFile = os
  .route({
    method: 'POST',
    path: '/vcs.v1.VCSService/GetFile',
    tags: ['vcs.v1.VCSService'],
    summary: 'GetFile',
    successDescription: 'Success',
  })
  .input(VcsV1GetFileRequestSchema)
  .output(VcsV1GetFileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVcsV1VCSServiceGithubApp = os
  .route({
    method: 'POST',
    path: '/vcs.v1.VCSService/GithubApp',
    tags: ['vcs.v1.VCSService'],
    summary: 'GithubApp',
    successDescription: 'Success',
  })
  .input(VcsV1GithubAppRequestSchema)
  .output(VcsV1GithubAppResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVcsV1VCSServiceGithubLogin = os
  .route({
    method: 'POST',
    path: '/vcs.v1.VCSService/GithubLogin',
    tags: ['vcs.v1.VCSService'],
    summary: 'GithubLogin',
    successDescription: 'Success',
  })
  .input(VcsV1GithubLoginRequestSchema)
  .output(VcsV1GithubLoginResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVcsV1VCSServiceGithubRefresh = os
  .route({
    method: 'POST',
    path: '/vcs.v1.VCSService/GithubRefresh',
    tags: ['vcs.v1.VCSService'],
    summary: 'GithubRefresh',
    successDescription: 'Success',
  })
  .input(VcsV1GithubRefreshRequestSchema)
  .output(VcsV1GithubRefreshResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
