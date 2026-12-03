import { os } from '@orpc/server'
import { type } from 'arktype'

export const putFilesFilename = os
  .route({ method: 'PUT', path: '/files/{filename}' })
  .input(type({ filename: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
