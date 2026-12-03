import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DefaultSchema,
  ProjectSavedFilterSchema,
  ProjectSchema,
  URLRewritingRulesSerializerSchema,
  UrlsAggsQueriesSchema,
} from '../components'

const t = initTRPC.create()

export const projectsRouter = t.router({
  getProjectsUsername: t.procedure
    .input(
      z.object({
        username: z.string(),
        page: z.int().exactOptional(),
        size: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int().meta({ description: '', readOnly: true }).exactOptional(),
        next: z.string().meta({ description: '', readOnly: true }).exactOptional(),
        page: z.int().meta({ description: '', readOnly: true }).exactOptional(),
        previous: z.string().meta({ description: '', readOnly: true }).exactOptional(),
        results: z.array(ProjectSchema).meta({ description: '', readOnly: true }).exactOptional(),
        size: z.int().meta({ description: '', readOnly: true }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsUsernameProjectSlugFeaturesUrlRewritingRulesValidator: t.procedure
    .input(z.object({ username: z.string(), project_slug: z.string() }))
    .output(URLRewritingRulesSerializerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsUsernameProjectSlugFilters: t.procedure
    .input(
      z.object({
        username: z.string(),
        project_slug: z.string(),
        page: z.int().exactOptional(),
        size: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int().meta({ description: '', readOnly: true }).exactOptional(),
        next: z.string().meta({ description: '', readOnly: true }).exactOptional(),
        page: z.int().meta({ description: '', readOnly: true }).exactOptional(),
        previous: z.string().meta({ description: '', readOnly: true }).exactOptional(),
        results: z
          .array(ProjectSavedFilterSchema)
          .meta({ description: '', readOnly: true })
          .exactOptional(),
        size: z.int().meta({ description: '', readOnly: true }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsUsernameProjectSlugFiltersIdentifier: t.procedure
    .input(z.object({ username: z.string(), project_slug: z.string(), identifier: z.string() }))
    .output(ProjectSavedFilterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsUsernameProjectSlugUrlsAggs: t.procedure
    .input(
      z.object({
        username: z.string(),
        project_slug: z.string(),
        area: z.enum(['current', 'disappeared', 'new']).default('current').exactOptional(),
        last_analysis_slug: z.string().exactOptional(),
        nb_analyses: z.int32().min(1).max(20).default(20).exactOptional(),
        body: UrlsAggsQueriesSchema,
      }),
    )
    .output(DefaultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
