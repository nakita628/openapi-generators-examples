import { os } from '@orpc/server'
import * as z from 'zod'
import { ConnectionLogSchema } from '../components'

export const getLogs = os
  .route({
    method: 'GET',
    path: '/logs',
    tags: ['Connections', 'Banks', 'Providers'],
    summary: 'Get connection logs',
    description: 'Get logs about connections.<br><br>',
    successDescription: 'connectionlogs',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      min_date: z.iso.date().exactOptional(),
      max_date: z.iso.date().exactOptional(),
      period: z.string().exactOptional(),
      id_user: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      id_connection: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      id_connector: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      connector_uuid: z.string().exactOptional(),
      error: z.string().exactOptional(),
      id_source: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      id_max: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      expand: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      connectionlogs: z.array(ConnectionLogSchema),
      total: z.number().meta({ description: 'total number of results' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
