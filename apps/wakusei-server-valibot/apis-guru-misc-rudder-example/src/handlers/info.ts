import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      action: v.pipe(v.literal('apiGeneralInformations'), v.description('The id of the action')),
      data: v.object({
        availableVersions: v.array(ApiVersionsSchema),
        documentation: v.pipe(v.string(), v.description('Link to Rudder API description')),
        endpoints: v.array(ApiEndpointsSchema),
      }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
  .input(
    v.object({ endpointName: v.pipe(v.string(), v.metadata({ examples: ['listAcceptedNodes'] })) }),
  )
  .output(
    v.object({
      action: v.pipe(v.literal('apiInformations'), v.description('The id of the action')),
      data: v.object({
        documentation: v.pipe(v.string(), v.description('Link to Rudder API description')),
        endpointName: v.pipe(
          v.string(),
          v.description('The endpoint name as key and the endpoint description as value'),
        ),
        endpoints: v.array(
          v.pipe(
            v.partial(v.object({ httpVerb: v.any(), version: ApiVersionSchema })),
            v.description('Supported path and version for that endpoint'),
            v.metadata({
              examples: [
                '{\n  "listAcceptedNodes": "List all accepted nodes with configurable details level",\n  "GET": "[8,9,10,11,12,13] /nodes"\n}',
              ],
            }),
          ),
        ),
      }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
  .input(v.object({ sectionId: v.pipe(v.string(), v.metadata({ examples: ['nodes'] })) }))
  .output(
    v.object({
      action: v.pipe(v.literal('apiSubInformations'), v.description('The id of the action')),
      data: v.object({
        availableVersions: v.array(ApiVersionsSchema),
        documentation: v.pipe(v.string(), v.description('Link to Rudder API description')),
        endpoints: v.array(ApiEndpointsSchema),
      }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
