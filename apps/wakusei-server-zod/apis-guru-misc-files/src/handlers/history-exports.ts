import { os } from '@orpc/server'
import * as z from 'zod'
import { HistoryExportEntitySchema } from '../components'

export const postHistoryExports = os
  .route({
    method: 'POST',
    path: '/history_exports',
    tags: ['history_exports'],
    summary: 'Create History Export',
    description: 'Create History Export',
    successStatus: 201,
    successDescription: 'The HistoryExports object.',
  })
  .output(HistoryExportEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHistoryExportsId = os
  .route({
    method: 'GET',
    path: '/history_exports/{id}',
    tags: ['history_exports'],
    summary: 'Show History Export',
    description: 'Show History Export',
    successDescription: 'The HistoryExports object.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(HistoryExportEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
