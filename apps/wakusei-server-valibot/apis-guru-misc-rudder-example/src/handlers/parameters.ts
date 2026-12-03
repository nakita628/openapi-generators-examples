import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      action: v.pipe(v.literal('listParameters'), v.description('The id of the action')),
      data: v.pipe(v.object({ parameters: v.array(ParameterSchema) }), v.description('Parameters')),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    v.object({
      action: v.pipe(v.literal('createParameter'), v.description('The id of the action')),
      data: v.pipe(v.object({ parameters: v.array(ParameterSchema) }), v.description('Parameters')),
      id: v.pipe(
        v.string(),
        v.description('Id of the parameter'),
        v.metadata({ examples: ['rudder_file_edit_footer'] }),
      ),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
  .input(
    v.object({
      parameterId: v.pipe(v.string(), v.metadata({ examples: ['rudder_file_edit_header'] })),
    }),
  )
  .output(
    v.object({
      action: v.pipe(v.literal('parameterDetails'), v.description('The id of the action')),
      data: v.pipe(v.object({ parameters: v.array(ParameterSchema) }), v.description('Parameters')),
      id: v.pipe(
        v.string(),
        v.description('Id of the parameter'),
        v.metadata({ examples: ['rudder_file_edit_footer'] }),
      ),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
  .input(
    v.object({
      parameterId: v.pipe(v.string(), v.metadata({ examples: ['rudder_file_edit_header'] })),
    }),
  )
  .output(
    v.object({
      action: v.pipe(v.literal('updateParameter'), v.description('The id of the action')),
      data: v.pipe(v.object({ parameters: v.array(ParameterSchema) }), v.description('Parameters')),
      id: v.pipe(
        v.string(),
        v.description('Id of the parameter'),
        v.metadata({ examples: ['rudder_file_edit_footer'] }),
      ),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
  .input(
    v.object({
      parameterId: v.pipe(v.string(), v.metadata({ examples: ['rudder_file_edit_header'] })),
    }),
  )
  .output(
    v.object({
      action: v.pipe(v.literal('deleteParameter'), v.description('The id of the action')),
      data: v.pipe(v.object({ parameters: v.array(ParameterSchema) }), v.description('Parameters')),
      id: v.pipe(
        v.string(),
        v.description('Id of the parameter'),
        v.metadata({ examples: ['rudder_file_edit_footer'] }),
      ),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
