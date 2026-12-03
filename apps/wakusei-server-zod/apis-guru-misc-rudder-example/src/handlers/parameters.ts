import { os } from '@orpc/server'
import * as z from 'zod'
import { ParameterSchema } from '../components'

export const getParameters = os
  .route({
    method: 'GET',
    path: '/parameters',
    tags: ['Parameters'],
    summary: 'List all global parameters',
    description: 'Get the current value of all the global parameters',
    successDescription: 'Settings',
  })
  .output(
    z.object({
      action: z.literal('listParameters').meta({ description: 'The id of the action' }),
      data: z.object({ parameters: z.array(ParameterSchema) }).meta({ description: 'Parameters' }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putParameters = os
  .route({
    method: 'PUT',
    path: '/parameters',
    tags: ['Parameters'],
    summary: 'Create a new parameter',
    description: 'Create a new global parameter',
    successDescription: 'Settings',
  })
  .input(ParameterSchema)
  .output(
    z.object({
      action: z.literal('createParameter').meta({ description: 'The id of the action' }),
      data: z.object({ parameters: z.array(ParameterSchema) }).meta({ description: 'Parameters' }),
      id: z
        .string()
        .meta({ description: 'Id of the parameter', examples: ['rudder_file_edit_footer'] }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getParametersParameterId = os
  .route({
    method: 'GET',
    path: '/parameters/{parameterId}',
    tags: ['Parameters'],
    summary: 'Get the value of a parameter',
    description: 'Get the current value of a given parameter',
    successDescription: 'Settings',
  })
  .input(z.object({ parameterId: z.string().meta({ examples: ['rudder_file_edit_header'] }) }))
  .output(
    z.object({
      action: z.literal('parameterDetails').meta({ description: 'The id of the action' }),
      data: z.object({ parameters: z.array(ParameterSchema) }).meta({ description: 'Parameters' }),
      id: z
        .string()
        .meta({ description: 'Id of the parameter', examples: ['rudder_file_edit_footer'] }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postParametersParameterId = os
  .route({
    method: 'POST',
    path: '/parameters/{parameterId}',
    tags: ['Parameters'],
    summary: "Update a parameter's value",
    description: 'Update the properties of a parameter',
    successDescription: 'Settings',
  })
  .input(z.object({ parameterId: z.string().meta({ examples: ['rudder_file_edit_header'] }) }))
  .output(
    z.object({
      action: z.literal('updateParameter').meta({ description: 'The id of the action' }),
      data: z.object({ parameters: z.array(ParameterSchema) }).meta({ description: 'Parameters' }),
      id: z
        .string()
        .meta({ description: 'Id of the parameter', examples: ['rudder_file_edit_footer'] }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteParametersParameterId = os
  .route({
    method: 'DELETE',
    path: '/parameters/{parameterId}',
    tags: ['Parameters'],
    summary: 'Delete a parameter',
    description: 'Delete an existing parameter',
    successDescription: 'Settings',
  })
  .input(z.object({ parameterId: z.string().meta({ examples: ['rudder_file_edit_header'] }) }))
  .output(
    z.object({
      action: z.literal('deleteParameter').meta({ description: 'The id of the action' }),
      data: z.object({ parameters: z.array(ParameterSchema) }).meta({ description: 'Parameters' }),
      id: z
        .string()
        .meta({ description: 'Id of the parameter', examples: ['rudder_file_edit_footer'] }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
