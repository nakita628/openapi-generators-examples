import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PaginatedPipelineVariablesSchema, PipelineVariableSchema } from '../components'

const t = initTRPC.create()

export const teamsRouter = t.router({
  getTeamsUsernamePipelinesConfigVariables: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })))
    .output(Schema.toStandardSchemaV1(PaginatedPipelineVariablesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsUsernamePipelinesConfigVariables: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ username: Schema.String, body: PipelineVariableSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PipelineVariableSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsUsernamePipelinesConfigVariablesVariableUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ username: Schema.String, variable_uuid: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PipelineVariableSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTeamsUsernamePipelinesConfigVariablesVariableUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          variable_uuid: Schema.String,
          body: PipelineVariableSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PipelineVariableSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsUsernamePipelinesConfigVariablesVariableUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ username: Schema.String, variable_uuid: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
