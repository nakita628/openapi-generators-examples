import { os } from '@orpc/server'
import * as z from 'zod'

export const putFilesFilename = os
  .route({ method: 'PUT', path: '/files/{filename}' })
  .input(z.object({ filename: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
