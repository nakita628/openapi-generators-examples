import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  TflApiPresentationEntitiesBikePointOccupancySchema,
  TflApiPresentationEntitiesCarParkOccupancySchema,
  TflApiPresentationEntitiesChargeConnectorOccupancySchema,
} from '../components'

const t = initTRPC.create()

export const OccupancyRouter = t.router({
  getOccupancyBikePointsIds: t.procedure
    .input(z.object({ ids: z.array(z.string()) }))
    .output(z.array(TflApiPresentationEntitiesBikePointOccupancySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOccupancyCarPark: t.procedure
    .output(z.array(TflApiPresentationEntitiesCarParkOccupancySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOccupancyCarParkId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(TflApiPresentationEntitiesCarParkOccupancySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOccupancyChargeConnector: t.procedure
    .output(z.array(TflApiPresentationEntitiesChargeConnectorOccupancySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOccupancyChargeConnectorIds: t.procedure
    .input(z.object({ ids: z.array(z.string()) }))
    .output(z.array(TflApiPresentationEntitiesChargeConnectorOccupancySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
