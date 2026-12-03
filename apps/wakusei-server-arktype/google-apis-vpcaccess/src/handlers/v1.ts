import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ListConnectorsResponseSchema,
  ListLocationsResponseSchema,
  ListOperationsResponseSchema,
  OperationSchema,
  SubnetSchema,
} from '../components'

export const getV1Name = os
  .route({
    method: 'GET',
    path: '/v1/{name}',
    tags: ['projects'],
    description:
      'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1Name = os
  .route({
    method: 'DELETE',
    path: '/v1/{name}',
    tags: ['projects'],
    description:
      'Deletes a Serverless VPC Access connector. Returns NOT_FOUND if the resource does not exist.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1Name = os
  .route({
    method: 'PATCH',
    path: '/v1/{name}',
    tags: ['projects'],
    description: 'Updates a Serverless VPC Access connector, returns an operation.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'updateMask?': type('string'),
      'connectedProjects?': type('string[]').describe(
        'Output only. List of projects using the connector.',
      ),
      'ipCidrRange?': type('string').describe(
        'The range of internal addresses that follows RFC 4632 notation. Example: `10.132.0.0/28`.',
      ),
      'machineType?': type('string').describe(
        'Machine type of VM Instance underlying connector. Default is e2-micro',
      ),
      'maxInstances?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('Maximum value of instances in autoscaling group underlying the connector.'),
      'maxThroughput?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('Maximum throughput of the connector in Mbps. Default is 300, max is 1000.'),
      'minInstances?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('Minimum value of instances in autoscaling group underlying the connector.'),
      'minThroughput?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('Minimum throughput of the connector in Mbps. Default and min is 200.'),
      'network?': type('string').describe('Name of a VPC network.'),
      'state?': type(
        "'STATE_UNSPECIFIED' | 'READY' | 'CREATING' | 'DELETING' | 'ERROR' | 'UPDATING'",
      ).describe('Output only. State of the VPC access connector.'),
      'subnet?': SubnetSchema,
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1NameLocations = os
  .route({
    method: 'GET',
    path: '/v1/{name}/locations',
    tags: ['projects'],
    description: 'Lists information about the supported locations for this service.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListLocationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1NameOperations = os
  .route({
    method: 'GET',
    path: '/v1/{name}/operations',
    tags: ['projects'],
    description:
      "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListOperationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentConnectors = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/connectors',
    tags: ['projects'],
    description: 'Lists Serverless VPC Access connectors.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListConnectorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentConnectors = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/connectors',
    tags: ['projects'],
    description: 'Creates a Serverless VPC Access connector, returns an operation.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'connectorId?': type('string'),
      'connectedProjects?': type('string[]').describe(
        'Output only. List of projects using the connector.',
      ),
      'ipCidrRange?': type('string').describe(
        'The range of internal addresses that follows RFC 4632 notation. Example: `10.132.0.0/28`.',
      ),
      'machineType?': type('string').describe(
        'Machine type of VM Instance underlying connector. Default is e2-micro',
      ),
      'maxInstances?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('Maximum value of instances in autoscaling group underlying the connector.'),
      'maxThroughput?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('Maximum throughput of the connector in Mbps. Default is 300, max is 1000.'),
      'minInstances?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('Minimum value of instances in autoscaling group underlying the connector.'),
      'minThroughput?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('Minimum throughput of the connector in Mbps. Default and min is 200.'),
      'name?': type('string').describe(
        'The resource name in the format `projects/*/locations/*/connectors/*`.',
      ),
      'network?': type('string').describe('Name of a VPC network.'),
      'state?': type(
        "'STATE_UNSPECIFIED' | 'READY' | 'CREATING' | 'DELETING' | 'ERROR' | 'UPDATING'",
      ).describe('Output only. State of the VPC access connector.'),
      'subnet?': SubnetSchema,
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
