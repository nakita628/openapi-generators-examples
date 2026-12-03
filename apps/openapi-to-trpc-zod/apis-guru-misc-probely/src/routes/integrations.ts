import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  IntegrationsSchema,
  JiraIssuePrioritySchema,
  JiraIssueStatusSchema,
  JiraIssueTypeSchema,
  JiraProjectSchema,
} from '../components'

const t = initTRPC.create()

export const integrationsRouter = t.router({
  getIntegrations: t.procedure.output(IntegrationsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIntegrationsJiraCloudProjects: t.procedure.output(z.array(JiraProjectSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIntegrationsJiraCloudProjectsProjectIdIssueTypes: t.procedure
    .input(z.object({ project_id: z.string().meta({ examples: ['10001'], readOnly: true }) }))
    .output(z.array(JiraIssueTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdPriorities: t.procedure
    .input(
      z.object({
        project_id: z.string().meta({ examples: ['10001'], readOnly: true }),
        issue_type_id: z.string().meta({ examples: ['10003'], readOnly: true }),
      }),
    )
    .output(z.array(JiraIssuePrioritySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdStatus: t.procedure
    .input(
      z.object({
        project_id: z.string().meta({ examples: ['10001'], readOnly: true }),
        issue_type_id: z.string().meta({ examples: ['10003'], readOnly: true }),
      }),
    )
    .output(z.array(JiraIssueStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsJiraServerProjects: t.procedure.output(z.array(JiraProjectSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIntegrationsJiraServerProjectsProjectIdIssueTypes: t.procedure
    .input(z.object({ project_id: z.string().meta({ examples: ['10001'], readOnly: true }) }))
    .output(z.array(JiraIssueTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdPriorities: t.procedure
    .input(
      z.object({
        project_id: z.string().meta({ examples: ['10001'], readOnly: true }),
        issue_type_id: z.string().meta({ examples: ['10003'], readOnly: true }),
      }),
    )
    .output(z.array(JiraIssuePrioritySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdStatus: t.procedure
    .input(
      z.object({
        project_id: z.string().meta({ examples: ['10001'], readOnly: true }),
        issue_type_id: z.string().meta({ examples: ['10003'], readOnly: true }),
      }),
    )
    .output(z.array(JiraIssueStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
