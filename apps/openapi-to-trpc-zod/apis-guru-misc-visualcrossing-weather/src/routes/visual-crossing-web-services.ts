import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const VisualCrossingWebServicesRouter = t.router({
  getVisualCrossingWebServicesRestServicesTimelineLocation: t.procedure
    .input(
      z.object({
        location: z.string(),
        contentType: z.string().exactOptional(),
        unitGroup: z.string().exactOptional(),
        include: z.string().exactOptional(),
        lang: z.string().exactOptional(),
        key: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVisualCrossingWebServicesRestServicesTimelineLocationStartdate: t.procedure
    .input(
      z.object({
        location: z.string(),
        startdate: z.string(),
        contentType: z.string().exactOptional(),
        unitGroup: z.string().exactOptional(),
        include: z.string().exactOptional(),
        lang: z.string().exactOptional(),
        key: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVisualCrossingWebServicesRestServicesTimelineLocationStartdateEnddate: t.procedure
    .input(
      z.object({
        location: z.string(),
        startdate: z.string(),
        enddate: z.string(),
        contentType: z.string().exactOptional(),
        unitGroup: z.string().exactOptional(),
        include: z.string().exactOptional(),
        lang: z.string().exactOptional(),
        key: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVisualCrossingWebServicesRestServicesWeatherdataForecast: t.procedure
    .input(
      z.object({
        sendAsDatasource: z.boolean().exactOptional(),
        allowAsynch: z.boolean().exactOptional(),
        shortColumnNames: z.boolean().exactOptional(),
        locations: z.string().exactOptional(),
        aggregateHours: z.string().exactOptional(),
        contentType: z.string().exactOptional(),
        unitGroup: z.string().exactOptional(),
        key: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVisualCrossingWebServicesRestServicesWeatherdataHistory: t.procedure
    .input(
      z.object({
        maxDistance: z.string().exactOptional(),
        shortColumnNames: z.boolean().exactOptional(),
        endDateTime: z.string().exactOptional(),
        aggregateHours: z.string().exactOptional(),
        collectStationContributions: z.boolean().exactOptional(),
        startDateTime: z.string().exactOptional(),
        maxStations: z.string().exactOptional(),
        allowAsynch: z.boolean().exactOptional(),
        locations: z.string().exactOptional(),
        includeNormals: z.boolean().exactOptional(),
        contentType: z.string().exactOptional(),
        unitGroup: z.string().exactOptional(),
        key: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
