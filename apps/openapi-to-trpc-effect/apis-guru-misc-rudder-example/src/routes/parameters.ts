import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ParameterSchema } from '../components'

const t = initTRPC.create()

export const parametersRouter = t.router({
  getParameters: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('listParameters').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({ parameters: Schema.Array(ParameterSchema) }).annotate({
            description: 'Parameters',
          }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putParameters: t.procedure
    .input(Schema.toStandardSchemaV1(ParameterSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('createParameter').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({ parameters: Schema.Array(ParameterSchema) }).annotate({
            description: 'Parameters',
          }),
          id: Schema.String.annotate({
            description: 'Id of the parameter',
            jsonSchemaExamples: ['rudder_file_edit_footer'],
          }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getParametersParameterId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parameterId: Schema.String.annotate({ jsonSchemaExamples: ['rudder_file_edit_header'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('parameterDetails').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({ parameters: Schema.Array(ParameterSchema) }).annotate({
            description: 'Parameters',
          }),
          id: Schema.String.annotate({
            description: 'Id of the parameter',
            jsonSchemaExamples: ['rudder_file_edit_footer'],
          }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postParametersParameterId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parameterId: Schema.String.annotate({ jsonSchemaExamples: ['rudder_file_edit_header'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('updateParameter').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({ parameters: Schema.Array(ParameterSchema) }).annotate({
            description: 'Parameters',
          }),
          id: Schema.String.annotate({
            description: 'Id of the parameter',
            jsonSchemaExamples: ['rudder_file_edit_footer'],
          }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteParametersParameterId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parameterId: Schema.String.annotate({ jsonSchemaExamples: ['rudder_file_edit_header'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('deleteParameter').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({ parameters: Schema.Array(ParameterSchema) }).annotate({
            description: 'Parameters',
          }),
          id: Schema.String.annotate({
            description: 'Id of the parameter',
            jsonSchemaExamples: ['rudder_file_edit_footer'],
          }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
