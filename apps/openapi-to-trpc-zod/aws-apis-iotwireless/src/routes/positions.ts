import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GetPositionResponseSchema,
  PositionCoordinateValueSchema,
  UpdatePositionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const positionsRouter = t.router({
  getPositionsResourceIdentifierResourceType: t.procedure
    .input(
      z.object({
        ResourceIdentifier: z
          .string()
          .regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/),
        resourceType: z.enum(['WirelessDevice', 'WirelessGateway']),
      }),
    )
    .output(GetPositionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPositionsResourceIdentifierResourceType: t.procedure
    .input(
      z.object({
        ResourceIdentifier: z
          .string()
          .regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/),
        resourceType: z.enum(['WirelessDevice', 'WirelessGateway']),
        Position: z
          .array(PositionCoordinateValueSchema)
          .meta({ description: 'The position information of the resource.' }),
      }),
    )
    .output(UpdatePositionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
