import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        username: v.string(),
        project: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(100)), 30),
        offset: v.optional(v.pipe(v.number(), v.integer()), 0),
        filter: v.optional(v.picklist(['completed', 'successful', 'failed', 'running'])),
      }),
    )
    .output(BuildsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectUsernameProject: t.procedure
    .input(
      v.object({
        username: v.string(),
        project: v.string(),
        build_parameters: v.optional(BuildParametersSchema),
        parallel: v.optional(ParallelSchema),
        revision: v.optional(RevisionSchema),
        tag: v.optional(TagSchema),
      }),
    )
    .output(BuildSummarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectUsernameProjectBuildCache: t.procedure
    .input(v.object({ username: v.string(), project: v.string() }))
    .output(v.partial(v.object({ status: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectUsernameProjectCheckoutKey: t.procedure
    .input(v.object({ username: v.string(), project: v.string() }))
    .output(KeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectUsernameProjectCheckoutKey: t.procedure
    .input(
      v.object({
        username: v.string(),
        project: v.string(),
        body: v.picklist(['deploy-key', 'github-user-key']),
      }),
    )
    .output(KeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectUsernameProjectCheckoutKeyFingerprint: t.procedure
    .input(v.object({ username: v.string(), project: v.string(), fingerprint: v.string() }))
    .output(KeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectUsernameProjectCheckoutKeyFingerprint: t.procedure
    .input(v.object({ username: v.string(), project: v.string(), fingerprint: v.string() }))
    .output(v.partial(v.object({ message: v.literal('OK') })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectUsernameProjectEnvvar: t.procedure
    .input(v.object({ username: v.string(), project: v.string() }))
    .output(EnvvarsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectUsernameProjectEnvvar: t.procedure
    .input(v.object({ username: v.string(), project: v.string() }))
    .output(EnvvarSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectUsernameProjectEnvvarName: t.procedure
    .input(v.object({ username: v.string(), project: v.string(), name: v.string() }))
    .output(EnvvarSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectUsernameProjectEnvvarName: t.procedure
    .input(v.object({ username: v.string(), project: v.string(), name: v.string() }))
    .output(v.partial(v.object({ message: v.literal('OK') })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectUsernameProjectSshKey: t.procedure
    .input(
      v.object({
        username: v.string(),
        project: v.string(),
        hostname: v.optional(v.string()),
        private_key: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectUsernameProjectTreeBranch: t.procedure
    .input(
      v.object({
        username: v.string(),
        project: v.string(),
        branch: v.string(),
        build_parameters: v.optional(BuildParametersSchema),
        parallel: v.optional(ParallelSchema),
        revision: v.optional(RevisionSchema),
      }),
    )
    .output(BuildSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectUsernameProjectBuildNum: t.procedure
    .input(
      v.object({
        username: v.string(),
        project: v.string(),
        build_num: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(BuildDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectUsernameProjectBuildNumArtifacts: t.procedure
    .input(
      v.object({
        username: v.string(),
        project: v.string(),
        build_num: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(ArtifactsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectUsernameProjectBuildNumCancel: t.procedure
    .input(
      v.object({
        username: v.string(),
        project: v.string(),
        build_num: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(BuildSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectUsernameProjectBuildNumRetry: t.procedure
    .input(
      v.object({
        username: v.string(),
        project: v.string(),
        build_num: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(BuildSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectUsernameProjectBuildNumTests: t.procedure
    .input(
      v.object({
        username: v.string(),
        project: v.string(),
        build_num: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(TestsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
