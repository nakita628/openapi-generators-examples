import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(VcsV1GetCommitRequestSchema))
    .output(Schema.toStandardSchemaV1(VcsV1GetCommitResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVcsV1VCSServiceGetCommits: t.procedure
    .input(Schema.toStandardSchemaV1(VcsV1GetCommitsRequestSchema))
    .output(Schema.toStandardSchemaV1(VcsV1GetCommitsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVcsV1VCSServiceGetFile: t.procedure
    .input(Schema.toStandardSchemaV1(VcsV1GetFileRequestSchema))
    .output(Schema.toStandardSchemaV1(VcsV1GetFileResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVcsV1VCSServiceGithubApp: t.procedure
    .input(Schema.toStandardSchemaV1(VcsV1GithubAppRequestSchema))
    .output(Schema.toStandardSchemaV1(VcsV1GithubAppResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVcsV1VCSServiceGithubLogin: t.procedure
    .input(Schema.toStandardSchemaV1(VcsV1GithubLoginRequestSchema))
    .output(Schema.toStandardSchemaV1(VcsV1GithubLoginResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVcsV1VCSServiceGithubRefresh: t.procedure
    .input(Schema.toStandardSchemaV1(VcsV1GithubRefreshRequestSchema))
    .output(Schema.toStandardSchemaV1(VcsV1GithubRefreshResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
