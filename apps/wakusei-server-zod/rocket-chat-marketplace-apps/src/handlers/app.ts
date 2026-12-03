import { os } from '@orpc/server'
import * as z from 'zod'

export const getAppIdLogs = os
  .route({
    method: 'GET',
    path: '/app/{id}/logs',
    tags: ['Manage Apps'],
    summary: "Get an App's Logs",
    description: "Use this endpoint to get a specific app's logs for your workspace.",
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['fc96e832-5472-49e4-aace-1521a7ebeaa6'] }),
      method: z
        .string()
        .meta({ examples: ['app:construct'] })
        .exactOptional(),
      logLevel: z
        .string()
        .meta({ examples: ['1'] })
        .exactOptional(),
      startDate: z
        .string()
        .meta({ examples: ['2025-05-25T06:06:45.954Z'] })
        .exactOptional(),
      endDate: z
        .string()
        .meta({ examples: ['2025-05-25T06:06:45.954Z'] })
        .exactOptional(),
      offset: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [50] })
        .exactOptional(),
      count: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [10] })
        .exactOptional(),
      sort: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      offset: z.int().exactOptional(),
      logs: z
        .array(
          z.object({
            _id: z.string().exactOptional(),
            appId: z.string().exactOptional(),
            method: z.string().exactOptional(),
            entries: z
              .array(
                z.object({
                  caller: z.string().exactOptional(),
                  severity: z.string().exactOptional(),
                  method: z.string().exactOptional(),
                  timestamp: z.string().exactOptional(),
                  args: z.array(z.string()).exactOptional(),
                }),
              )
              .exactOptional(),
            startTime: z.string().exactOptional(),
            endTime: z.string().exactOptional(),
            totalTime: z.int().exactOptional(),
            _createdAt: z.string().exactOptional(),
            instanceId: z.string().exactOptional(),
            _updatedAt: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      count: z.int().exactOptional(),
      total: z.int().exactOptional(),
      success: z.boolean().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
