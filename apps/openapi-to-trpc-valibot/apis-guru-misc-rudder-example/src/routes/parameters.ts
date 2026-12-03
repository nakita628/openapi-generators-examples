import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ParameterSchema } from '../components'

const t = initTRPC.create()

export const parametersRouter = t.router({
  getParameters: t.procedure
    .output(
      v.object({
        action: v.pipe(v.literal('listParameters'), v.description('The id of the action')),
        data: v.pipe(
          v.object({ parameters: v.array(ParameterSchema) }),
          v.description('Parameters'),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putParameters: t.procedure
    .input(ParameterSchema)
    .output(
      v.object({
        action: v.pipe(v.literal('createParameter'), v.description('The id of the action')),
        data: v.pipe(
          v.object({ parameters: v.array(ParameterSchema) }),
          v.description('Parameters'),
        ),
        id: v.pipe(
          v.string(),
          v.description('Id of the parameter'),
          v.metadata({ examples: ['rudder_file_edit_footer'] }),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getParametersParameterId: t.procedure
    .input(
      v.object({
        parameterId: v.pipe(v.string(), v.metadata({ examples: ['rudder_file_edit_header'] })),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('parameterDetails'), v.description('The id of the action')),
        data: v.pipe(
          v.object({ parameters: v.array(ParameterSchema) }),
          v.description('Parameters'),
        ),
        id: v.pipe(
          v.string(),
          v.description('Id of the parameter'),
          v.metadata({ examples: ['rudder_file_edit_footer'] }),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postParametersParameterId: t.procedure
    .input(
      v.object({
        parameterId: v.pipe(v.string(), v.metadata({ examples: ['rudder_file_edit_header'] })),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('updateParameter'), v.description('The id of the action')),
        data: v.pipe(
          v.object({ parameters: v.array(ParameterSchema) }),
          v.description('Parameters'),
        ),
        id: v.pipe(
          v.string(),
          v.description('Id of the parameter'),
          v.metadata({ examples: ['rudder_file_edit_footer'] }),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteParametersParameterId: t.procedure
    .input(
      v.object({
        parameterId: v.pipe(v.string(), v.metadata({ examples: ['rudder_file_edit_header'] })),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('deleteParameter'), v.description('The id of the action')),
        data: v.pipe(
          v.object({ parameters: v.array(ParameterSchema) }),
          v.description('Parameters'),
        ),
        id: v.pipe(
          v.string(),
          v.description('Id of the parameter'),
          v.metadata({ examples: ['rudder_file_edit_footer'] }),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
