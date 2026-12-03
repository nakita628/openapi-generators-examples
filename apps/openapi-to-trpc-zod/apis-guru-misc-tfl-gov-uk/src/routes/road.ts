import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  SystemObjectSchema,
  TflApiPresentationEntitiesRoadCorridorSchema,
  TflApiPresentationEntitiesRoadDisruptionSchema,
  TflApiPresentationEntitiesStatusSeveritySchema,
} from '../components'

const t = initTRPC.create()

export const RoadRouter = t.router({
  getRoad: t.procedure.output(z.array(TflApiPresentationEntitiesRoadCorridorSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRoadMetaCategories: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRoadMetaSeverities: t.procedure
    .output(z.array(TflApiPresentationEntitiesStatusSeveritySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoadAllDisruptionDisruptionIds: t.procedure
    .input(
      z.object({ disruptionIds: z.array(z.string()), stripContent: z.boolean().exactOptional() }),
    )
    .output(TflApiPresentationEntitiesRoadDisruptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoadAllStreetDisruption: t.procedure
    .input(
      z.object({
        startDate: z.iso.datetime({ offset: true }),
        endDate: z.iso.datetime({ offset: true }),
      }),
    )
    .output(SystemObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoadIds: t.procedure
    .input(z.object({ ids: z.array(z.string()) }))
    .output(z.array(TflApiPresentationEntitiesRoadCorridorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoadIdsDisruption: t.procedure
    .input(
      z.object({
        ids: z.array(z.string()),
        stripContent: z.boolean().exactOptional(),
        severities: z.array(z.string()).exactOptional(),
        categories: z.array(z.string()).exactOptional(),
        closures: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(TflApiPresentationEntitiesRoadDisruptionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoadIdsStatus: t.procedure
    .input(
      z.object({
        ids: z.array(z.string()),
        'dateRangeNullable.startDate': z.iso.datetime({ offset: true }).exactOptional(),
        'dateRangeNullable.endDate': z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(z.array(TflApiPresentationEntitiesRoadCorridorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
