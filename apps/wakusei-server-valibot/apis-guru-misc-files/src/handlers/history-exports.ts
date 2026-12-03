import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(HistoryExportEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
