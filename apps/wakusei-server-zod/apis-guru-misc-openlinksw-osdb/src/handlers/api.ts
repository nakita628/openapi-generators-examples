import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ActionHelpResponseSchema,
  DescribeActionResponseSchema,
  DescribeServiceResponseSchema,
  ListActionsResponseSchema,
  ListServicesResponseSchema,
  LoginResponseSchema,
  LogoutResponseSchema,
} from '../components'

export const getApiV1ActionsServiceId = os
  .route({
    method: 'GET',
    path: '/api/v1/actions/{serviceId}',
    tags: ['OSDB'],
    summary: 'List actions',
    description:
      'Returns an array of action descriptions for the actions supported by the given service',
    successDescription:
      'An array of action descriptions for the actions supported by the given service.',
  })
  .input(z.object({ serviceId: z.string() }))
  .output(ListActionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ActionsServiceIdActionId = os
  .route({
    method: 'GET',
    path: '/api/v1/actions/{serviceId}/{actionId}',
    tags: ['OSDB'],
    summary: 'Describe action',
    description: 'Returns a description of a given service action.',
    successDescription: 'A single action description',
  })
  .input(z.object({ serviceId: z.string(), actionId: z.string() }))
  .output(DescribeActionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ActionsServiceIdActionIdExec = os
  .route({
    method: 'POST',
    path: '/api/v1/actions/{serviceId}/{actionId}/exec',
    tags: ['OSDB'],
    summary: 'Execute action',
    description:
      'Executes a registered service action and returns any output from the action.\nThe data returned in the POST response body may be: \n* the raw action output, \n* a URL encapsulating the action request which executes the action when dereferenced  (only for actions using GET), \n* RDF generated from the action output,\n* a URL to an RDF viewer\'s display of the generated RDF.\n\nAny parameters required by the action are supplied as a JSON object in the POST body. The parameter types supported are: "query", "header", "uri", "path" and "body".  The parameter type determines where a supplied parameter value is inserted into the HTTP request constructed by OSDB to invoke the target service action. In addition to native parameters required by the service action, \'Execute action\' accepts some OSDB-specific parameters.<br/><br/>\n\n**Examples**\n* ```curl -ik -X POST -d \'{ "latitude":"37.7759792", "longitude":"-122.41823" }\' -H \'Content-Type: application/json\' https://osdb.openlinksw.com/osdb/api/v1/actions/uber/products/exec```  \n* ```curl -ikL -X POST -d \'{ "latitude":"37.7759792", "longitude":"-122.41823", "osdb:output_type":"generate_rdf", "osdb:response_format":"application/rdf+xml" }\' -H \'Content-Type: application/json\' https://osdb.openlinksw.com/osdb/api/v1/actions/uber/products/exec``` \n* ```curl -ikL -X POST -d \'{ "latitude":"37.7759792", "longitude":"-122.41823", "osdb:output_type":"display_rdf" }\' -H \'Content-Type: application/json\' https://osdb.openlinksw.com/osdb/api/v1/actions/uber/products/exec``` \n* ```curl -ik -X POST -d \'{ "q":"skiing", "osdb:response_format": "application/rdf+xml" }\' -H \'Content-Type: application/json\' https://osdb.openlinksw.com/osdb/api/v1/actions/facet/search/exec``` \n* ```curl -ik -X POST -d \'{ "q":"skiing", "osdb:output_type": "url_only" }\' -H \'Content-Type: application/json\' https://osdb.openlinksw.com/osdb/api/v1/actions/facet/search/exec``` \n* ```curl -ik -X POST -d \'{ "Content-Location": "http://demo.openlinksw.co.uk/pubs", "osdb:body_data_src_url": "http://ods-qa.openlinksw.com/DAV/home/osdb/pubs.csv", "extractor": "csv", "osdb:response_format": "application/rdf+xml", "osdb:body_data_encoding": "text/csv" }\' -H \'Content-Type: application/json\' https://osdb.openlinksw.com/osdb/api/v1/actions/csv_transformer/transform/exec```',
    successStatus: 201,
  })
  .input(
    z.object({
      serviceId: z.string(),
      actionId: z.string(),
      action_specific_property1: z
        .string()
        .meta({
          description:
            'An example action specific property. There may be 0, 1 or more action specific properties, each holding an action specific parameter value.',
        })
        .exactOptional(),
      action_specific_property2: z
        .string()
        .meta({
          description:
            'An example action specific property. There may be 0, 1 or more action specific properties, each holding an action specific parameter value.',
        })
        .exactOptional(),
      'osdb:body_data_encoding': z
        .string()
        .meta({
          description:
            'The media type of the data associated with osdb:body_data_raw or osdb:body_data_src_url. In the case of osdb:body_data_raw, this is the media type before base64 encoding.',
        })
        .exactOptional(),
      'osdb:body_data_raw': z
        .string()
        .meta({
          description:
            'Input data for the action (e.g. CSV data). The data must be base64 encoded by the client. Alternatively, clients can use osdb:body_data_src_url to supply the input data via a web-accessible document.',
        })
        .exactOptional(),
      'osdb:body_data_src_url': z
        .url()
        .meta({
          description:
            'URL of a resource containing input data for the action (e.g. CSV data). Clients can instead use osdb:body_data_raw to supply the input data directly.',
        })
        .exactOptional(),
      'osdb:output_type': z
        .enum(['url_only', 'generate_rdf', 'display_rdf'])
        .meta({
          description:
            'An OSDB-specific parameter controlling the action output type. If omitted, the native action output is returned.',
        })
        .exactOptional(),
      'osdb:response_format': z
        .string()
        .meta({
          description:
            "Preferred response MIME type. This must be an output MIME type supported natively by the action or, if 'osdb:output_type' is set to 'generate_rdf', a Virtuoso Sponger output format. i.e. 'application/ld+json', 'text/turtle' or 'application/rdf+xml'.",
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ActionsServiceIdActionIdHelp = os
  .route({
    method: 'GET',
    path: '/api/v1/actions/{serviceId}/{actionId}/help',
    tags: ['OSDB'],
    summary: 'Action help',
    description: 'Returns the help text for a given service action',
    successDescription: 'Action help text',
  })
  .input(z.object({ serviceId: z.string(), actionId: z.string() }))
  .output(ActionHelpResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Login = os
  .route({
    method: 'GET',
    path: '/api/v1/login',
    tags: ['OSDB'],
    summary: 'Login',
    description:
      'Logs a user into the OSDB server, authenticating them by their WebID and returning an OSDB session ID in cookie osdb.sid',
    successDescription: 'Confirmation of a successful OSDB login.',
  })
  .output(LoginResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Logout = os
  .route({
    method: 'GET',
    path: '/api/v1/logout',
    tags: ['OSDB'],
    summary: 'Logout',
    description: 'Logs a user out of the OSDB server, ending their OSDB session',
    successDescription: 'Confirmation of a successful OSDB logout.',
  })
  .output(LogoutResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Services = os
  .route({
    method: 'GET',
    path: '/api/v1/services',
    tags: ['OSDB'],
    summary: 'List services',
    description: 'Returns descriptions of all services registered with the OSDB server.',
    successDescription:
      'An array of service descriptions for all services registered with the OSDB server',
  })
  .output(ListServicesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Services = os
  .route({
    method: 'POST',
    path: '/api/v1/services',
    tags: ['OSDB'],
    summary: 'Load service',
    description: 'Loads a service description into the OSDB Service Registry',
    successDescription: 'loadService response',
  })
  .input(
    z.object({
      service_description_url: z
        .string()
        .meta({
          description: 'The URL of the resource containing the service description to load.',
        }),
      service_moniker: z
        .string()
        .meta({
          description:
            'Service ID to be used to uniquely identify the service. (Optional: Required for anonymous services or to override the service name in the service description.)',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      api: z.string().meta({ description: 'The path of the REST API method' }),
      method: z.string().meta({ description: 'The name of the REST API method' }),
      response: z.string().meta({ description: 'Confirmation message' }),
      status: z.literal('success').default('success'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ServicesServiceId = os
  .route({
    method: 'GET',
    path: '/api/v1/services/{serviceId}',
    tags: ['OSDB'],
    summary: 'Describe service',
    description: 'Returns a description of a given service',
    successDescription: 'A single service description',
  })
  .input(z.object({ serviceId: z.string() }))
  .output(DescribeServiceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1ServicesServiceId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/services/{serviceId}',
    tags: ['OSDB'],
    summary: 'Unload service',
    description: 'Removes a service description from the OSDB Service Registry',
    successDescription: 'unloadService response',
  })
  .input(z.object({ serviceId: z.string() }))
  .output(
    z.object({
      api: z.string().meta({ description: 'The path of the REST API method' }),
      method: z.string().meta({ description: 'The name of the REST API method' }),
      response: z.string().meta({ description: 'Confirmation message' }),
      status: z.literal('success').default('success'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
