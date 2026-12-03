import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GetResourcePositionResponseSchema,
  UpdateResourcePositionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const resourcePositionsRouter = t.router({
  getResourcePositionsResourceIdentifierResourceType: t.procedure
    .input(
      z.object({
        ResourceIdentifier: z
          .string()
          .regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/),
        resourceType: z.enum(['WirelessDevice', 'WirelessGateway']),
      }),
    )
    .output(GetResourcePositionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchResourcePositionsResourceIdentifierResourceType: t.procedure
    .input(
      z.object({
        ResourceIdentifier: z
          .string()
          .regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/),
        resourceType: z.enum(['WirelessDevice', 'WirelessGateway']),
        GeoJsonPayload: z
          .string()
          .meta({
            description:
              'The position information of the resource, displayed as a JSON payload. The payload uses the GeoJSON format, which a format that\'s used to encode geographic data structures. For more information, see <a href="https://geojson.org/">GeoJSON</a>.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateResourcePositionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
