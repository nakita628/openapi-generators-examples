import { os } from '@orpc/server'
import { type } from 'arktype'
import { ApiEndpointsSchema, ApiVersionSchema, ApiVersionsSchema } from '../components'

export const getInfo = os
  .route({
    method: 'GET',
    path: '/info',
    tags: ['API Info'],
    summary: 'List all endoints',
    description: 'List all endpoints and their version',
    successDescription: 'API endpoints',
  })
  .output(
    type({
      action: type("'apiGeneralInformations'").describe('The id of the action'),
      data: type({
        availableVersions: type(ApiVersionsSchema).array(),
        documentation: type('string').describe('Link to Rudder API description'),
        endpoints: type(ApiEndpointsSchema).array(),
      }),
      result: type("'success' | 'error'").describe('Result of the request'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInfoDetailsEndpointName = os
  .route({
    method: 'GET',
    path: '/info/details/{endpointName}',
    tags: ['API Info'],
    summary: 'Get information about one API endpoint',
    description: 'Get the description and the list of supported version for one API endpoint',
    successDescription: 'API Endpoint information',
  })
  .input(type({ endpointName: type('string') }))
  .output(
    type({
      action: type("'apiInformations'").describe('The id of the action'),
      data: type({
        documentation: type('string').describe('Link to Rudder API description'),
        endpointName: type('string').describe(
          'The endpoint name as key and the endpoint description as value',
        ),
        endpoints: type(
          type({ 'httpVerb?': 'unknown', 'version?': ApiVersionSchema }).describe(
            'Supported path and version for that endpoint',
          ),
        ).array(),
      }),
      result: type("'success' | 'error'").describe('Result of the request'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInfoSectionId = os
  .route({
    method: 'GET',
    path: '/info/{sectionId}',
    tags: ['API Info'],
    summary: 'Get information on endpoint in a section',
    description: 'Get all endpoints in the given section with their supported version.',
    successDescription: 'Endpoint information',
  })
  .input(type({ sectionId: type('string') }))
  .output(
    type({
      action: type("'apiSubInformations'").describe('The id of the action'),
      data: type({
        availableVersions: type(ApiVersionsSchema).array(),
        documentation: type('string').describe('Link to Rudder API description'),
        endpoints: type(ApiEndpointsSchema).array(),
      }),
      result: type("'success' | 'error'").describe('Result of the request'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
