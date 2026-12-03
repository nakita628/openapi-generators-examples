import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GetPositionConfigurationResponseSchema,
  ListPositionConfigurationsResponseSchema,
  PutPositionConfigurationResponseSchema,
  SemtechGnssConfigurationSchema,
} from '../components'

const t = initTRPC.create()

export const positionConfigurationsRouter = t.router({
  getPositionConfigurationsResourceIdentifierResourceType: t.procedure
    .input(
      z.object({
        ResourceIdentifier: z
          .string()
          .regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/),
        resourceType: z.enum(['WirelessDevice', 'WirelessGateway']),
      }),
    )
    .output(GetPositionConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPositionConfigurationsResourceIdentifierResourceType: t.procedure
    .input(
      z.object({
        ResourceIdentifier: z
          .string()
          .regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/),
        resourceType: z.enum(['WirelessDevice', 'WirelessGateway']),
        Solvers: z
          .object({
            SemtechGnss: z
              .intersection(
                SemtechGnssConfigurationSchema,
                z.any().meta({ description: 'The Semtech GNSS solver configuration object.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The wrapper for position solver configurations.' })
          .exactOptional(),
        Destination: z
          .string()
          .regex(/[a-zA-Z0-9-_]+/)
          .max(128)
          .meta({
            description:
              "The position data destination that describes the AWS IoT rule that processes the device's position data for use by AWS IoT Core for LoRaWAN.",
          })
          .exactOptional(),
      }),
    )
    .output(PutPositionConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPositionConfigurations: t.procedure
    .input(
      z.object({
        resourceType: z.enum(['WirelessDevice', 'WirelessGateway']).exactOptional(),
        maxResults: z
          .int()
          .min(0)
          .max(250)
          .meta({ description: 'The maximum number of results to return in this operation.' })
          .exactOptional(),
        nextToken: z.string().max(4096).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListPositionConfigurationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
