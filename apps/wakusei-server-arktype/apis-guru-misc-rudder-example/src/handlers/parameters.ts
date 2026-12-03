import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      action: type("'listParameters'").describe('The id of the action'),
      data: type({ parameters: type(ParameterSchema).array() }).describe('Parameters'),
      result: type("'success' | 'error'").describe('Result of the request'),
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
    type({
      action: type("'createParameter'").describe('The id of the action'),
      data: type({ parameters: type(ParameterSchema).array() }).describe('Parameters'),
      id: type('string').describe('Id of the parameter'),
      result: type("'success' | 'error'").describe('Result of the request'),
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
  .input(type({ parameterId: type('string') }))
  .output(
    type({
      action: type("'parameterDetails'").describe('The id of the action'),
      data: type({ parameters: type(ParameterSchema).array() }).describe('Parameters'),
      id: type('string').describe('Id of the parameter'),
      result: type("'success' | 'error'").describe('Result of the request'),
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
  .input(type({ parameterId: type('string') }))
  .output(
    type({
      action: type("'updateParameter'").describe('The id of the action'),
      data: type({ parameters: type(ParameterSchema).array() }).describe('Parameters'),
      id: type('string').describe('Id of the parameter'),
      result: type("'success' | 'error'").describe('Result of the request'),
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
  .input(type({ parameterId: type('string') }))
  .output(
    type({
      action: type("'deleteParameter'").describe('The id of the action'),
      data: type({ parameters: type(ParameterSchema).array() }).describe('Parameters'),
      id: type('string').describe('Id of the parameter'),
      result: type("'success' | 'error'").describe('Result of the request'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
