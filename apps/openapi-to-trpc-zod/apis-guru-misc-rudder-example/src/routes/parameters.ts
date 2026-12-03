import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ParameterSchema } from '../components'

const t = initTRPC.create()

export const parametersRouter = t.router({
  getParameters: t.procedure
    .output(
      z.object({
        action: z.literal('listParameters').meta({ description: 'The id of the action' }),
        data: z
          .object({ parameters: z.array(ParameterSchema) })
          .meta({ description: 'Parameters' }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putParameters: t.procedure
    .input(ParameterSchema)
    .output(
      z.object({
        action: z.literal('createParameter').meta({ description: 'The id of the action' }),
        data: z
          .object({ parameters: z.array(ParameterSchema) })
          .meta({ description: 'Parameters' }),
        id: z
          .string()
          .meta({ description: 'Id of the parameter', examples: ['rudder_file_edit_footer'] }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getParametersParameterId: t.procedure
    .input(z.object({ parameterId: z.string().meta({ examples: ['rudder_file_edit_header'] }) }))
    .output(
      z.object({
        action: z.literal('parameterDetails').meta({ description: 'The id of the action' }),
        data: z
          .object({ parameters: z.array(ParameterSchema) })
          .meta({ description: 'Parameters' }),
        id: z
          .string()
          .meta({ description: 'Id of the parameter', examples: ['rudder_file_edit_footer'] }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postParametersParameterId: t.procedure
    .input(z.object({ parameterId: z.string().meta({ examples: ['rudder_file_edit_header'] }) }))
    .output(
      z.object({
        action: z.literal('updateParameter').meta({ description: 'The id of the action' }),
        data: z
          .object({ parameters: z.array(ParameterSchema) })
          .meta({ description: 'Parameters' }),
        id: z
          .string()
          .meta({ description: 'Id of the parameter', examples: ['rudder_file_edit_footer'] }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteParametersParameterId: t.procedure
    .input(z.object({ parameterId: z.string().meta({ examples: ['rudder_file_edit_header'] }) }))
    .output(
      z.object({
        action: z.literal('deleteParameter').meta({ description: 'The id of the action' }),
        data: z
          .object({ parameters: z.array(ParameterSchema) })
          .meta({ description: 'Parameters' }),
        id: z
          .string()
          .meta({ description: 'Id of the parameter', examples: ['rudder_file_edit_footer'] }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
