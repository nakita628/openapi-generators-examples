import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ArtifactsSchema,
  BuildDetailSchema,
  BuildParametersSchema,
  BuildSchema,
  BuildSummarySchema,
  BuildsSchema,
  EnvvarSchema,
  EnvvarsSchema,
  KeySchema,
  KeysSchema,
  ParallelSchema,
  RevisionSchema,
  TagSchema,
  TestsSchema,
} from '../components'

const t = initTRPC.create()

export const projectRouter = t.router({
  getProjectUsernameProject: t.procedure
    .input(
      z.object({
        username: z.string(),
        project: z.string(),
        limit: z.int().max(100).default(30).exactOptional(),
        offset: z.int().default(0).exactOptional(),
        filter: z.enum(['completed', 'successful', 'failed', 'running']).exactOptional(),
      }),
    )
    .output(BuildsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectUsernameProject: t.procedure
    .input(
      z.object({
        username: z.string(),
        project: z.string(),
        build_parameters: BuildParametersSchema.exactOptional(),
        parallel: ParallelSchema.exactOptional(),
        revision: RevisionSchema.exactOptional(),
        tag: TagSchema.exactOptional(),
      }),
    )
    .output(BuildSummarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectUsernameProjectBuildCache: t.procedure
    .input(z.object({ username: z.string(), project: z.string() }))
    .output(z.object({ status: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectUsernameProjectCheckoutKey: t.procedure
    .input(z.object({ username: z.string(), project: z.string() }))
    .output(KeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectUsernameProjectCheckoutKey: t.procedure
    .input(
      z.object({
        username: z.string(),
        project: z.string(),
        body: z.enum(['deploy-key', 'github-user-key']),
      }),
    )
    .output(KeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectUsernameProjectCheckoutKeyFingerprint: t.procedure
    .input(z.object({ username: z.string(), project: z.string(), fingerprint: z.string() }))
    .output(KeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectUsernameProjectCheckoutKeyFingerprint: t.procedure
    .input(z.object({ username: z.string(), project: z.string(), fingerprint: z.string() }))
    .output(z.object({ message: z.literal('OK').exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectUsernameProjectEnvvar: t.procedure
    .input(z.object({ username: z.string(), project: z.string() }))
    .output(EnvvarsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectUsernameProjectEnvvar: t.procedure
    .input(z.object({ username: z.string(), project: z.string() }))
    .output(EnvvarSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectUsernameProjectEnvvarName: t.procedure
    .input(z.object({ username: z.string(), project: z.string(), name: z.string() }))
    .output(EnvvarSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectUsernameProjectEnvvarName: t.procedure
    .input(z.object({ username: z.string(), project: z.string(), name: z.string() }))
    .output(z.object({ message: z.literal('OK').exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectUsernameProjectSshKey: t.procedure
    .input(
      z.object({
        username: z.string(),
        project: z.string(),
        hostname: z.string().exactOptional(),
        private_key: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectUsernameProjectTreeBranch: t.procedure
    .input(
      z.object({
        username: z.string(),
        project: z.string(),
        branch: z.string(),
        build_parameters: BuildParametersSchema.exactOptional(),
        parallel: ParallelSchema.exactOptional(),
        revision: RevisionSchema.exactOptional(),
      }),
    )
    .output(BuildSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectUsernameProjectBuildNum: t.procedure
    .input(z.object({ username: z.string(), project: z.string(), build_num: z.int() }))
    .output(BuildDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectUsernameProjectBuildNumArtifacts: t.procedure
    .input(z.object({ username: z.string(), project: z.string(), build_num: z.int() }))
    .output(ArtifactsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectUsernameProjectBuildNumCancel: t.procedure
    .input(z.object({ username: z.string(), project: z.string(), build_num: z.int() }))
    .output(BuildSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectUsernameProjectBuildNumRetry: t.procedure
    .input(z.object({ username: z.string(), project: z.string(), build_num: z.int() }))
    .output(BuildSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectUsernameProjectBuildNumTests: t.procedure
    .input(z.object({ username: z.string(), project: z.string(), build_num: z.int() }))
    .output(TestsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
