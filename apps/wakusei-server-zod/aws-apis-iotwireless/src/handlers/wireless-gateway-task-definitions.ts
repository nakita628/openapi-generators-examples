import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreateWirelessGatewayTaskDefinitionResponseSchema,
  DeleteWirelessGatewayTaskDefinitionResponseSchema,
  GetWirelessGatewayTaskDefinitionResponseSchema,
  ListWirelessGatewayTaskDefinitionsResponseSchema,
  LoRaWANUpdateGatewayTaskCreateSchema,
  TagSchema,
  UpdateDataSourceSchema,
} from '../components'

export const getWirelessGatewayTaskDefinitions = os
  .route({
    method: 'GET',
    path: '/wireless-gateway-task-definitions',
    description: 'List the wireless gateway tasks definitions registered to your AWS account.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(250),
        )
        .meta({ description: 'The maximum number of results to return in this operation.' })
        .exactOptional(),
      nextToken: z.string().max(4096).exactOptional(),
      taskDefinitionType: z.literal('UPDATE').exactOptional(),
    }),
  )
  .output(ListWirelessGatewayTaskDefinitionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWirelessGatewayTaskDefinitions = os
  .route({
    method: 'POST',
    path: '/wireless-gateway-task-definitions',
    description: 'Creates a gateway task definition.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    z.object({
      AutoCreateTasks: z
        .boolean()
        .meta({
          description:
            'Whether to automatically create tasks using this task definition for all gateways with the specified current version. If <code>false</code>, the task must me created by calling <code>CreateWirelessGatewayTask</code>.',
        }),
      Name: z
        .string()
        .min(1)
        .max(2048)
        .meta({ description: 'The name of the new resource.' })
        .exactOptional(),
      Update: z
        .object({
          UpdateDataSource: z
            .intersection(
              UpdateDataSourceSchema,
              z.any().meta({ description: 'The link to the S3 bucket.' }),
            )
            .exactOptional(),
          UpdateDataRole: z
            .intersection(
              UpdateDataSourceSchema,
              z.any().meta({ description: 'The IAM role used to read data from the S3 bucket.' }),
            )
            .exactOptional(),
          LoRaWAN: z
            .intersection(
              LoRaWANUpdateGatewayTaskCreateSchema,
              z
                .any()
                .meta({
                  description: 'The properties that relate to the LoRaWAN wireless gateway.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'UpdateWirelessGatewayTaskCreate object.' })
        .exactOptional(),
      ClientRequestToken: z
        .string()
        .regex(/^[a-zA-Z0-9-_]+$/)
        .min(1)
        .max(64)
        .meta({
          description:
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
        })
        .exactOptional(),
      Tags: z
        .array(TagSchema)
        .min(0)
        .max(200)
        .meta({
          description:
            'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
        })
        .exactOptional(),
    }),
  )
  .output(CreateWirelessGatewayTaskDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWirelessGatewayTaskDefinitionsId = os
  .route({
    method: 'GET',
    path: '/wireless-gateway-task-definitions/{Id}',
    description: 'Gets information about a wireless gateway task definition.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Id: z
        .string()
        .regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/)
        .max(36),
    }),
  )
  .output(GetWirelessGatewayTaskDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWirelessGatewayTaskDefinitionsId = os
  .route({
    method: 'DELETE',
    path: '/wireless-gateway-task-definitions/{Id}',
    description:
      'Deletes a wireless gateway task definition. Deleting this task definition does not affect tasks that are currently in progress.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      Id: z
        .string()
        .regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/)
        .max(36),
    }),
  )
  .output(DeleteWirelessGatewayTaskDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
