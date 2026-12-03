import { os } from '@orpc/server'
import * as z from 'zod'
import {
  EventSchema,
  PositionSchema,
  ReportStopsSchema,
  ReportSummarySchema,
  ReportTripsSchema,
} from '../components'

export const getReportsEvents = os
  .route({
    method: 'GET',
    path: '/reports/events',
    tags: ['Reports'],
    summary: 'Fetch a list of Events within the time period for the Devices or Groups',
    description: 'At least one _deviceId_ or one _groupId_ must be passed',
  })
  .input(
    z.object({
      deviceId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ),
        )
        .exactOptional(),
      groupId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ),
        )
        .exactOptional(),
      type: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      from: z.iso.datetime({ offset: true }),
      to: z.iso.datetime({ offset: true }),
    }),
  )
  .output(z.array(EventSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsRoute = os
  .route({
    method: 'GET',
    path: '/reports/route',
    tags: ['Reports'],
    summary: 'Fetch a list of Positions within the time period for the Devices or Groups',
    description: 'At least one _deviceId_ or one _groupId_ must be passed',
  })
  .input(
    z.object({
      deviceId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ),
        )
        .exactOptional(),
      groupId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ),
        )
        .exactOptional(),
      from: z.iso.datetime({ offset: true }),
      to: z.iso.datetime({ offset: true }),
    }),
  )
  .output(z.array(PositionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsStops = os
  .route({
    method: 'GET',
    path: '/reports/stops',
    tags: ['Reports'],
    summary: 'Fetch a list of ReportStops within the time period for the Devices or Groups',
    description: 'At least one _deviceId_ or one _groupId_ must be passed',
  })
  .input(
    z.object({
      deviceId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ),
        )
        .exactOptional(),
      groupId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ),
        )
        .exactOptional(),
      from: z.iso.datetime({ offset: true }),
      to: z.iso.datetime({ offset: true }),
    }),
  )
  .output(z.array(ReportStopsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsSummary = os
  .route({
    method: 'GET',
    path: '/reports/summary',
    tags: ['Reports'],
    summary: 'Fetch a list of ReportSummary within the time period for the Devices or Groups',
    description: 'At least one _deviceId_ or one _groupId_ must be passed',
  })
  .input(
    z.object({
      deviceId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ),
        )
        .exactOptional(),
      groupId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ),
        )
        .exactOptional(),
      from: z.iso.datetime({ offset: true }),
      to: z.iso.datetime({ offset: true }),
    }),
  )
  .output(z.array(ReportSummarySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsTrips = os
  .route({
    method: 'GET',
    path: '/reports/trips',
    tags: ['Reports'],
    summary: 'Fetch a list of ReportTrips within the time period for the Devices or Groups',
    description: 'At least one _deviceId_ or one _groupId_ must be passed',
  })
  .input(
    z.object({
      deviceId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ),
        )
        .exactOptional(),
      groupId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ),
        )
        .exactOptional(),
      from: z.iso.datetime({ offset: true }),
      to: z.iso.datetime({ offset: true }),
    }),
  )
  .output(z.array(ReportTripsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
