import { os } from '@orpc/server'
import * as v from 'valibot'

export const putFilesFilename = os
  .route({ method: 'PUT', path: '/files/{filename}' })
  .input(v.object({ filename: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
