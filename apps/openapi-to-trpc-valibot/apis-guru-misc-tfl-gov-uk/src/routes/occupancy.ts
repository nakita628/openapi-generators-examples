import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  TflApiPresentationEntitiesBikePointOccupancySchema,
  TflApiPresentationEntitiesCarParkOccupancySchema,
  TflApiPresentationEntitiesChargeConnectorOccupancySchema,
} from '../components'

const t = initTRPC.create()

export const OccupancyRouter = t.router({
  getOccupancyBikePointsIds: t.procedure
    .input(v.object({ ids: v.array(v.string()) }))
    .output(v.array(TflApiPresentationEntitiesBikePointOccupancySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOccupancyCarPark: t.procedure
    .output(v.array(TflApiPresentationEntitiesCarParkOccupancySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOccupancyCarParkId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TflApiPresentationEntitiesCarParkOccupancySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOccupancyChargeConnector: t.procedure
    .output(v.array(TflApiPresentationEntitiesChargeConnectorOccupancySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOccupancyChargeConnectorIds: t.procedure
    .input(v.object({ ids: v.array(v.string()) }))
    .output(v.array(TflApiPresentationEntitiesChargeConnectorOccupancySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
