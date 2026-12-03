import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const VisualCrossingWebServicesRouter = t.router({
  getVisualCrossingWebServicesRestServicesTimelineLocation: t.procedure
    .input(
      v.object({
        location: v.string(),
        contentType: v.optional(v.string()),
        unitGroup: v.optional(v.string()),
        include: v.optional(v.string()),
        lang: v.optional(v.string()),
        key: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVisualCrossingWebServicesRestServicesTimelineLocationStartdate: t.procedure
    .input(
      v.object({
        location: v.string(),
        startdate: v.string(),
        contentType: v.optional(v.string()),
        unitGroup: v.optional(v.string()),
        include: v.optional(v.string()),
        lang: v.optional(v.string()),
        key: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVisualCrossingWebServicesRestServicesTimelineLocationStartdateEnddate: t.procedure
    .input(
      v.object({
        location: v.string(),
        startdate: v.string(),
        enddate: v.string(),
        contentType: v.optional(v.string()),
        unitGroup: v.optional(v.string()),
        include: v.optional(v.string()),
        lang: v.optional(v.string()),
        key: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVisualCrossingWebServicesRestServicesWeatherdataForecast: t.procedure
    .input(
      v.partial(
        v.object({
          sendAsDatasource: v.boolean(),
          allowAsynch: v.boolean(),
          shortColumnNames: v.boolean(),
          locations: v.string(),
          aggregateHours: v.string(),
          contentType: v.string(),
          unitGroup: v.string(),
          key: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVisualCrossingWebServicesRestServicesWeatherdataHistory: t.procedure
    .input(
      v.partial(
        v.object({
          maxDistance: v.string(),
          shortColumnNames: v.boolean(),
          endDateTime: v.string(),
          aggregateHours: v.string(),
          collectStationContributions: v.boolean(),
          startDateTime: v.string(),
          maxStations: v.string(),
          allowAsynch: v.boolean(),
          locations: v.string(),
          includeNormals: v.boolean(),
          contentType: v.string(),
          unitGroup: v.string(),
          key: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
