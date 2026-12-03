import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        username: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        size: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(
      v.partial(
        v.object({
          count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(''),
            v.metadata({ readOnly: true }),
          ),
          next: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
          page: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(''),
            v.metadata({ readOnly: true }),
          ),
          previous: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
          results: v.pipe(
            v.array(ProjectSchema),
            v.description(''),
            v.metadata({ readOnly: true }),
          ),
          size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(''),
            v.metadata({ readOnly: true }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsUsernameProjectSlugFeaturesUrlRewritingRulesValidator: t.procedure
    .input(v.object({ username: v.string(), project_slug: v.string() }))
    .output(URLRewritingRulesSerializerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsUsernameProjectSlugFilters: t.procedure
    .input(
      v.object({
        username: v.string(),
        project_slug: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        size: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(
      v.partial(
        v.object({
          count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(''),
            v.metadata({ readOnly: true }),
          ),
          next: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
          page: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(''),
            v.metadata({ readOnly: true }),
          ),
          previous: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
          results: v.pipe(
            v.array(ProjectSavedFilterSchema),
            v.description(''),
            v.metadata({ readOnly: true }),
          ),
          size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(''),
            v.metadata({ readOnly: true }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsUsernameProjectSlugFiltersIdentifier: t.procedure
    .input(v.object({ username: v.string(), project_slug: v.string(), identifier: v.string() }))
    .output(ProjectSavedFilterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsUsernameProjectSlugUrlsAggs: t.procedure
    .input(
      v.object({
        username: v.string(),
        project_slug: v.string(),
        area: v.optional(v.picklist(['current', 'disappeared', 'new']), 'current'),
        last_analysis_slug: v.optional(v.string()),
        nb_analyses: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(20),
          ),
          20,
        ),
        body: UrlsAggsQueriesSchema,
      }),
    )
    .output(DefaultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
