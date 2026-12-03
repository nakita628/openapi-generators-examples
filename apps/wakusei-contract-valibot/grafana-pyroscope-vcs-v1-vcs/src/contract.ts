import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  postVcsV1VCSServiceGetCommit: oc
    .route({
      method: 'POST',
      path: '/vcs.v1.VCSService/GetCommit',
      tags: ['vcs.v1.VCSService'],
      summary: 'GetCommit',
      successDescription: 'Success',
    })
    .input(VcsV1GetCommitRequestSchema)
    .output(VcsV1GetCommitResponseSchema),
  postVcsV1VCSServiceGetCommits: oc
    .route({
      method: 'POST',
      path: '/vcs.v1.VCSService/GetCommits',
      tags: ['vcs.v1.VCSService'],
      summary: 'GetCommits',
      successDescription: 'Success',
    })
    .input(VcsV1GetCommitsRequestSchema)
    .output(VcsV1GetCommitsResponseSchema),
  postVcsV1VCSServiceGetFile: oc
    .route({
      method: 'POST',
      path: '/vcs.v1.VCSService/GetFile',
      tags: ['vcs.v1.VCSService'],
      summary: 'GetFile',
      successDescription: 'Success',
    })
    .input(VcsV1GetFileRequestSchema)
    .output(VcsV1GetFileResponseSchema),
  postVcsV1VCSServiceGithubApp: oc
    .route({
      method: 'POST',
      path: '/vcs.v1.VCSService/GithubApp',
      tags: ['vcs.v1.VCSService'],
      summary: 'GithubApp',
      successDescription: 'Success',
    })
    .input(VcsV1GithubAppRequestSchema)
    .output(VcsV1GithubAppResponseSchema),
  postVcsV1VCSServiceGithubLogin: oc
    .route({
      method: 'POST',
      path: '/vcs.v1.VCSService/GithubLogin',
      tags: ['vcs.v1.VCSService'],
      summary: 'GithubLogin',
      successDescription: 'Success',
    })
    .input(VcsV1GithubLoginRequestSchema)
    .output(VcsV1GithubLoginResponseSchema),
  postVcsV1VCSServiceGithubRefresh: oc
    .route({
      method: 'POST',
      path: '/vcs.v1.VCSService/GithubRefresh',
      tags: ['vcs.v1.VCSService'],
      summary: 'GithubRefresh',
      successDescription: 'Success',
    })
    .input(VcsV1GithubRefreshRequestSchema)
    .output(VcsV1GithubRefreshResponseSchema),
}
