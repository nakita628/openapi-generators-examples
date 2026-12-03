import { os } from '@orpc/server'
import * as z from 'zod'
import { FullExportSchema } from '../components'

export const getFullExportsStatus = os
  .route({
    method: 'GET',
    path: '/full_exports/status',
    tags: ['full_exports'],
    summary: 'Retrieve full export status',
    description: 'This endpoint retrieves the status of your data export request.\n',
  })
  .input(
    z.object({
      table: z
        .string()
        .max(200)
        .meta({ examples: [null], deprecated: false }),
      date: z.iso.date().meta({ examples: [null], deprecated: false }),
    }),
  )
  .output(
    z
      .object({
        full_export: FullExportSchema.meta({
          description: 'Resource object representing full_export\n',
        }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
