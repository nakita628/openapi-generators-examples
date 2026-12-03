import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  EventSchema,
  PositionSchema,
  ReportStopsSchema,
  ReportSummarySchema,
  ReportTripsSchema,
} from '../components'

const t = initTRPC.create()

export const reportsRouter = t.router({
  getReportsEvents: t.procedure
    .input(
      z.object({
        deviceId: z.array(z.int()).exactOptional(),
        groupId: z.array(z.int()).exactOptional(),
        type: z.array(z.string()).exactOptional(),
        from: z.iso.datetime({ offset: true }),
        to: z.iso.datetime({ offset: true }),
      }),
    )
    .output(z.array(EventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsRoute: t.procedure
    .input(
      z.object({
        deviceId: z.array(z.int()).exactOptional(),
        groupId: z.array(z.int()).exactOptional(),
        from: z.iso.datetime({ offset: true }),
        to: z.iso.datetime({ offset: true }),
      }),
    )
    .output(z.array(PositionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsStops: t.procedure
    .input(
      z.object({
        deviceId: z.array(z.int()).exactOptional(),
        groupId: z.array(z.int()).exactOptional(),
        from: z.iso.datetime({ offset: true }),
        to: z.iso.datetime({ offset: true }),
      }),
    )
    .output(z.array(ReportStopsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsSummary: t.procedure
    .input(
      z.object({
        deviceId: z.array(z.int()).exactOptional(),
        groupId: z.array(z.int()).exactOptional(),
        from: z.iso.datetime({ offset: true }),
        to: z.iso.datetime({ offset: true }),
      }),
    )
    .output(z.array(ReportSummarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsTrips: t.procedure
    .input(
      z.object({
        deviceId: z.array(z.int()).exactOptional(),
        groupId: z.array(z.int()).exactOptional(),
        from: z.iso.datetime({ offset: true }),
        to: z.iso.datetime({ offset: true }),
      }),
    )
    .output(z.array(ReportTripsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
