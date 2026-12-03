import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        ResourceIdentifier: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/),
        ),
        resourceType: v.picklist(['WirelessDevice', 'WirelessGateway']),
      }),
    )
    .output(GetPositionConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPositionConfigurationsResourceIdentifierResourceType: t.procedure
    .input(
      v.object({
        ResourceIdentifier: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/),
        ),
        resourceType: v.picklist(['WirelessDevice', 'WirelessGateway']),
        Solvers: v.optional(
          v.pipe(
            v.partial(
              v.object({
                SemtechGnss: v.intersect([
                  SemtechGnssConfigurationSchema,
                  v.pipe(v.any(), v.description('The Semtech GNSS solver configuration object.')),
                ]),
              }),
            ),
            v.description('The wrapper for position solver configurations.'),
          ),
        ),
        Destination: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[a-zA-Z0-9-_]+/), v.maxCodePoints(128)),
            v.description(
              "The position data destination that describes the AWS IoT rule that processes the device's position data for use by AWS IoT Core for LoRaWAN.",
            ),
          ),
        ),
      }),
    )
    .output(PutPositionConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPositionConfigurations: t.procedure
    .input(
      v.partial(
        v.object({
          resourceType: v.picklist(['WirelessDevice', 'WirelessGateway']),
          maxResults: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(250)),
            v.description('The maximum number of results to return in this operation.'),
          ),
          nextToken: v.pipe(v.string(), v.maxCodePoints(4096)),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .output(ListPositionConfigurationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
