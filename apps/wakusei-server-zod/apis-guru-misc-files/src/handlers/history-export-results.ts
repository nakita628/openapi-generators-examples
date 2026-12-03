import { os } from '@orpc/server'
import * as z from 'zod'
import { HistoryExportResultEntitySchema } from '../components'

export const getHistoryExportResults = os
  .route({
    method: 'GET',
    path: '/history_export_results',
    tags: ['history_export_results'],
    summary: 'List History Export Results',
    description: 'List History Export Results',
    successDescription: 'A list of HistoryExportResults objects.',
  })
  .input(
    z.object({
      user_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      history_export_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(z.array(HistoryExportResultEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
