import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GetPositionResponseSchema,
  PositionCoordinateValueSchema,
  UpdatePositionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const positionsRouter = t.router({
  getPositionsResourceIdentifierResourceType: t.procedure
    .input(
      v.object({
        ResourceIdentifier: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/),
        ),
        resourceType: v.picklist(['WirelessDevice', 'WirelessGateway']),
      }),
    )
    .output(GetPositionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPositionsResourceIdentifierResourceType: t.procedure
    .input(
      v.object({
        ResourceIdentifier: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/),
        ),
        resourceType: v.picklist(['WirelessDevice', 'WirelessGateway']),
        Position: v.pipe(
          v.array(PositionCoordinateValueSchema),
          v.description('The position information of the resource.'),
        ),
      }),
    )
    .output(UpdatePositionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
