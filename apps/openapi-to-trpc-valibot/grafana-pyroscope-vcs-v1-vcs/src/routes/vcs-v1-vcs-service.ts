import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const vcsV1VCSServiceRouter = t.router({
  postVcsV1VCSServiceGetCommit: t.procedure
    .input(VcsV1GetCommitRequestSchema)
    .output(VcsV1GetCommitResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVcsV1VCSServiceGetCommits: t.procedure
    .input(VcsV1GetCommitsRequestSchema)
    .output(VcsV1GetCommitsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVcsV1VCSServiceGetFile: t.procedure
    .input(VcsV1GetFileRequestSchema)
    .output(VcsV1GetFileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVcsV1VCSServiceGithubApp: t.procedure
    .input(VcsV1GithubAppRequestSchema)
    .output(VcsV1GithubAppResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVcsV1VCSServiceGithubLogin: t.procedure
    .input(VcsV1GithubLoginRequestSchema)
    .output(VcsV1GithubLoginResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVcsV1VCSServiceGithubRefresh: t.procedure
    .input(VcsV1GithubRefreshRequestSchema)
    .output(VcsV1GithubRefreshResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
