import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListConnectorsResponseSchema,
  ListLocationsResponseSchema,
  ListOperationsResponseSchema,
  OperationSchema,
  SubnetSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(OperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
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
        subnet: SubnetSchema.meta({
          description: 'The subnet in which to house the VPC Access Connector.',
        }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameLocations: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameOperations: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListOperationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentConnectors: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListConnectorsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentConnectors: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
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
        subnet: SubnetSchema.meta({
          description: 'The subnet in which to house the VPC Access Connector.',
        }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
