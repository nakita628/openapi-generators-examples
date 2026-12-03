import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  PaginatedPipelineVariablesSchema,
  PipelineVariableSchema,
  SearchResultPageSchema,
} from '../components'

const t = initTRPC.create()

export const teamsRouter = t.router({
  getTeamsUsernamePipelinesConfigVariables: t.procedure
    .input(v.object({ username: v.string() }))
    .output(PaginatedPipelineVariablesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsUsernamePipelinesConfigVariables: t.procedure
    .input(v.object({ username: v.string(), body: PipelineVariableSchema }))
    .output(PipelineVariableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsUsernamePipelinesConfigVariablesVariableUuid: t.procedure
    .input(v.object({ username: v.string(), variable_uuid: v.string() }))
    .output(PipelineVariableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTeamsUsernamePipelinesConfigVariablesVariableUuid: t.procedure
    .input(
      v.object({ username: v.string(), variable_uuid: v.string(), body: PipelineVariableSchema }),
    )
    .output(PipelineVariableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsUsernamePipelinesConfigVariablesVariableUuid: t.procedure
    .input(v.object({ username: v.string(), variable_uuid: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsUsernameSearchCode: t.procedure
    .input(
      v.object({
        username: v.string(),
        search_query: v.string(),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        pagelen: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
      }),
    )
    .output(SearchResultPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
