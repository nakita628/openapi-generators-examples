import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  ListConnectorsResponseSchema,
  ListLocationsResponseSchema,
  ListOperationsResponseSchema,
  OperationSchema,
  SubnetSchema,
} from './components'

export const contract = {
  getV1Name: oc
    .route({
      method: 'GET',
      path: '/v1/{name}',
      tags: ['projects'],
      description:
        'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(OperationSchema),
  deleteV1Name: oc
    .route({
      method: 'DELETE',
      path: '/v1/{name}',
      tags: ['projects'],
      description:
        'Deletes a Serverless VPC Access connector. Returns NOT_FOUND if the resource does not exist.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(OperationSchema),
  patchV1Name: oc
    .route({
      method: 'PATCH',
      path: '/v1/{name}',
      tags: ['projects'],
      description: 'Updates a Serverless VPC Access connector, returns an operation.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        updateMask: z.string().exactOptional(),
        connectedProjects: z
          .array(z.string())
          .meta({
            description: 'Output only. List of projects using the connector.',
            readOnly: true,
          })
          .exactOptional(),
        ipCidrRange: z
          .string()
          .meta({
            description:
              'The range of internal addresses that follows RFC 4632 notation. Example: `10.132.0.0/28`.',
          })
          .exactOptional(),
        machineType: z
          .string()
          .meta({
            description: 'Machine type of VM Instance underlying connector. Default is e2-micro',
          })
          .exactOptional(),
        maxInstances: z
          .int32()
          .meta({
            description:
              'Maximum value of instances in autoscaling group underlying the connector.',
          })
          .exactOptional(),
        maxThroughput: z
          .int32()
          .meta({
            description:
              'Maximum throughput of the connector in Mbps. Default is 300, max is 1000.',
          })
          .exactOptional(),
        minInstances: z
          .int32()
          .meta({
            description:
              'Minimum value of instances in autoscaling group underlying the connector.',
          })
          .exactOptional(),
        minThroughput: z
          .int32()
          .meta({
            description: 'Minimum throughput of the connector in Mbps. Default and min is 200.',
          })
          .exactOptional(),
        network: z.string().meta({ description: 'Name of a VPC network.' }).exactOptional(),
        state: z
          .enum(['STATE_UNSPECIFIED', 'READY', 'CREATING', 'DELETING', 'ERROR', 'UPDATING'])
          .meta({ description: 'Output only. State of the VPC access connector.', readOnly: true })
          .exactOptional(),
        subnet: SubnetSchema.exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1NameLocations: oc
    .route({
      method: 'GET',
      path: '/v1/{name}/locations',
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListLocationsResponseSchema),
  getV1NameOperations: oc
    .route({
      method: 'GET',
      path: '/v1/{name}/operations',
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListOperationsResponseSchema),
  getV1ParentConnectors: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/connectors',
      tags: ['projects'],
      description: 'Lists Serverless VPC Access connectors.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListConnectorsResponseSchema),
  postV1ParentConnectors: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/connectors',
      tags: ['projects'],
      description: 'Creates a Serverless VPC Access connector, returns an operation.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        connectorId: z.string().exactOptional(),
        connectedProjects: z
          .array(z.string())
          .meta({
            description: 'Output only. List of projects using the connector.',
            readOnly: true,
          })
          .exactOptional(),
        ipCidrRange: z
          .string()
          .meta({
            description:
              'The range of internal addresses that follows RFC 4632 notation. Example: `10.132.0.0/28`.',
          })
          .exactOptional(),
        machineType: z
          .string()
          .meta({
            description: 'Machine type of VM Instance underlying connector. Default is e2-micro',
          })
          .exactOptional(),
        maxInstances: z
          .int32()
          .meta({
            description:
              'Maximum value of instances in autoscaling group underlying the connector.',
          })
          .exactOptional(),
        maxThroughput: z
          .int32()
          .meta({
            description:
              'Maximum throughput of the connector in Mbps. Default is 300, max is 1000.',
          })
          .exactOptional(),
        minInstances: z
          .int32()
          .meta({
            description:
              'Minimum value of instances in autoscaling group underlying the connector.',
          })
          .exactOptional(),
        minThroughput: z
          .int32()
          .meta({
            description: 'Minimum throughput of the connector in Mbps. Default and min is 200.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'The resource name in the format `projects/*/locations/*/connectors/*`.',
          })
          .exactOptional(),
        network: z.string().meta({ description: 'Name of a VPC network.' }).exactOptional(),
        state: z
          .enum(['STATE_UNSPECIFIED', 'READY', 'CREATING', 'DELETING', 'ERROR', 'UPDATING'])
          .meta({ description: 'Output only. State of the VPC access connector.', readOnly: true })
          .exactOptional(),
        subnet: SubnetSchema.exactOptional(),
      }),
    )
    .output(OperationSchema),
}
