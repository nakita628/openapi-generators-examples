import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        search: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        order: z.string().exactOptional(),
        start: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        status: z.string().exactOptional(),
        type: z.enum(['git', 'helm', 'oci']).exactOptional(),
      }),
    )
    .output(z.array(SourcesSourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGitopsSourcesId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(SourcesSourceDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGitopsSourcesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        authentication: SourcesGitAuthenticationUpdatePayloadSchema.exactOptional(),
        interval: z.string().exactOptional(),
        name: z.string().exactOptional(),
        tlsSkipVerify: z.boolean().exactOptional(),
        url: z.string().exactOptional(),
      }),
    )
    .output(PortainerSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGitopsSourcesId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putGitopsSourcesIdAccess: t.procedure
    .input(
      z.object({
        id: z.int(),
        public: z.boolean().exactOptional(),
        teams: z.array(z.int()).exactOptional(),
        users: z.array(z.int()).exactOptional(),
      }),
    )
    .output(PortainerSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGitopsSourcesIdTest: t.procedure
    .input(
      z.object({
        id: z.int(),
        authentication: SourcesGitAuthenticationUpdatePayloadSchema.exactOptional(),
        interval: z.string().exactOptional(),
        name: z.string().exactOptional(),
        tlsSkipVerify: z.boolean().exactOptional(),
        url: z.string().exactOptional(),
      }),
    )
    .output(SourcesConnectionTestResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGitopsSourcesIdWorkflows: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(SourcesWorkflowSchema))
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
      z.object({
        search: z.string().exactOptional(),
        sort: z.enum(['name', 'status', 'creationDate', 'lastSyncDate']).exactOptional(),
        order: z.enum(['asc', 'desc']).exactOptional(),
        start: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        endpointIds: z.array(z.int()).exactOptional(),
        status: z.enum(['healthy', 'syncing', 'error', 'paused', 'unknown']).exactOptional(),
        type: z.literal('stack').exactOptional(),
        platform: z.enum(['dockerStandalone', 'dockerSwarm', 'kubernetes']).exactOptional(),
      }),
    )
    .output(z.array(WorkflowsWorkflowSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGitopsWorkflowsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(WorkflowsWorkflowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGitopsWorkflowsSummary: t.procedure.output(WorkflowsStatusSummarySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
