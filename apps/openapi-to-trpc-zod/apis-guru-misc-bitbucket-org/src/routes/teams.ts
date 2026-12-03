import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  PaginatedPipelineVariablesSchema,
  PipelineVariableSchema,
  SearchResultPageSchema,
} from '../components'

const t = initTRPC.create()

export const teamsRouter = t.router({
  getTeamsUsernamePipelinesConfigVariables: t.procedure
    .input(z.object({ username: z.string() }))
    .output(PaginatedPipelineVariablesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsUsernamePipelinesConfigVariables: t.procedure
    .input(z.object({ username: z.string(), body: PipelineVariableSchema }))
    .output(PipelineVariableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsUsernamePipelinesConfigVariablesVariableUuid: t.procedure
    .input(z.object({ username: z.string(), variable_uuid: z.string() }))
    .output(PipelineVariableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTeamsUsernamePipelinesConfigVariablesVariableUuid: t.procedure
    .input(
      z.object({ username: z.string(), variable_uuid: z.string(), body: PipelineVariableSchema }),
    )
    .output(PipelineVariableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsUsernamePipelinesConfigVariablesVariableUuid: t.procedure
    .input(z.object({ username: z.string(), variable_uuid: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsUsernameSearchCode: t.procedure
    .input(
      z.object({
        username: z.string(),
        search_query: z.string(),
        page: z.int32().default(1).exactOptional(),
        pagelen: z.int32().default(10).exactOptional(),
      }),
    )
    .output(SearchResultPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
