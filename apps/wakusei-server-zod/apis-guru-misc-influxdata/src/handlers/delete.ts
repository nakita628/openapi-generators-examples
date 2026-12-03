import { os } from '@orpc/server'
import * as z from 'zod'

export const postDelete = os
  .route({
    method: 'POST',
    path: '/delete',
    tags: ['Delete'],
    summary: 'Delete time series data from InfluxDB',
    successStatus: 204,
    successDescription: 'delete has been accepted',
  })
  .input(
    z.object({
      org: z
        .string()
        .meta({ description: 'Only points from this organization are deleted.' })
        .exactOptional(),
      bucket: z
        .string()
        .meta({ description: 'Only points from this bucket are deleted.' })
        .exactOptional(),
      orgID: z.string().exactOptional(),
      bucketID: z
        .string()
        .meta({ description: 'Only points from this bucket ID are deleted.' })
        .exactOptional(),
      predicate: z
        .string()
        .meta({
          description: 'InfluxQL-like delete statement',
          examples: ['tag1="value1" and (tag2="value2" and tag3!="value3")'],
        })
        .exactOptional(),
      start: z.iso.datetime({ offset: true }).meta({ description: 'RFC3339Nano' }),
      stop: z.iso.datetime({ offset: true }).meta({ description: 'RFC3339Nano' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
