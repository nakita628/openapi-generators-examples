import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const wirelessGatewayTaskDefinitionsRouter = t.router({
  getWirelessGatewayTaskDefinitions: t.procedure
    .input(
      z.object({
        maxResults: z
          .int()
          .min(0)
          .max(250)
          .meta({ description: 'The maximum number of results to return in this operation.' })
          .exactOptional(),
        nextToken: z.string().max(4096).exactOptional(),
        taskDefinitionType: z.literal('UPDATE').exactOptional(),
      }),
    )
    .output(ListWirelessGatewayTaskDefinitionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWirelessGatewayTaskDefinitions: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWirelessGatewayTaskDefinitionsId: t.procedure
    .input(
      z.object({
        Id: z
          .string()
          .regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/)
          .max(36),
      }),
    )
    .output(GetWirelessGatewayTaskDefinitionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWirelessGatewayTaskDefinitionsId: t.procedure
    .input(
      z.object({
        Id: z
          .string()
          .regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/)
          .max(36),
      }),
    )
    .output(DeleteWirelessGatewayTaskDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
