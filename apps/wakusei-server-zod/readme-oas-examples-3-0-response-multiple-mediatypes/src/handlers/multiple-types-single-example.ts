import { os } from '@orpc/server'
import * as z from 'zod'

export const postMultipleTypesSingleExample = os
  .route({
    method: 'POST',
    path: '/multiple-types-single-example',
    summary: 'Multiple response types with a single example',
  })
  .input(
    z.object({
      'string (format: date)': z.iso.date().exactOptional(),
      'string (format: date-time)': z.iso.datetime({ offset: true }).exactOptional(),
      'string (format: string)': z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
