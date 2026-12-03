import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GitopsFileResponseSchema,
  GitopsRepositoryFilePreviewPayloadSchema,
  PortainerSourceSchema,
  SourcesConnectionTestResultSchema,
  SourcesGitAuthenticationUpdatePayloadSchema,
  SourcesGitSourceCreatePayloadSchema,
  SourcesSourceDetailSchema,
  SourcesSourceSchema,
  SourcesWorkflowSchema,
  WorkflowsStatusSummarySchema,
  WorkflowsWorkflowSchema,
} from '../components'

const t = initTRPC.create()

export const gitopsRouter = t.router({
  postGitopsRepoFilePreview: t.procedure
    .input(GitopsRepositoryFilePreviewPayloadSchema)
    .output(GitopsFileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGitopsSources: t.procedure
    .input(
      v.partial(
        v.object({
          search: v.string(),
          sort: v.string(),
          order: v.string(),
          start: v.pipe(v.number(), v.integer()),
          limit: v.pipe(v.number(), v.integer()),
          status: v.string(),
          type: v.picklist(['git', 'helm', 'oci']),
        }),
      ),
    )
    .output(v.array(SourcesSourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGitopsSourcesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(SourcesSourceDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGitopsSourcesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        authentication: v.optional(SourcesGitAuthenticationUpdatePayloadSchema),
        interval: v.optional(v.string()),
        name: v.optional(v.string()),
        tlsSkipVerify: v.optional(v.boolean()),
        url: v.optional(v.string()),
      }),
    )
    .output(PortainerSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGitopsSourcesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGitopsSourcesIdAccess: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        public: v.optional(v.boolean()),
        teams: v.optional(v.array(v.pipe(v.number(), v.integer()))),
        users: v.optional(v.array(v.pipe(v.number(), v.integer()))),
      }),
    )
    .output(PortainerSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGitopsSourcesIdTest: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        authentication: v.optional(SourcesGitAuthenticationUpdatePayloadSchema),
        interval: v.optional(v.string()),
        name: v.optional(v.string()),
        tlsSkipVerify: v.optional(v.boolean()),
        url: v.optional(v.string()),
      }),
    )
    .output(SourcesConnectionTestResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGitopsSourcesIdWorkflows: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(SourcesWorkflowSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGitopsSourcesGit: t.procedure
    .input(SourcesGitSourceCreatePayloadSchema)
    .output(PortainerSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGitopsSourcesSummary: t.procedure.output(WorkflowsStatusSummarySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postGitopsSourcesTest: t.procedure
    .input(SourcesGitSourceCreatePayloadSchema)
    .output(SourcesConnectionTestResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGitopsWorkflows: t.procedure
    .input(
      v.partial(
        v.object({
          search: v.string(),
          sort: v.picklist(['name', 'status', 'creationDate', 'lastSyncDate']),
          order: v.picklist(['asc', 'desc']),
          start: v.pipe(v.number(), v.integer()),
          limit: v.pipe(v.number(), v.integer()),
          endpointIds: v.array(v.pipe(v.number(), v.integer())),
          status: v.picklist(['healthy', 'syncing', 'error', 'paused', 'unknown']),
          type: v.literal('stack'),
          platform: v.picklist(['dockerStandalone', 'dockerSwarm', 'kubernetes']),
        }),
      ),
    )
    .output(v.array(WorkflowsWorkflowSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGitopsWorkflowsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(WorkflowsWorkflowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGitopsWorkflowsSummary: t.procedure.output(WorkflowsStatusSummarySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
