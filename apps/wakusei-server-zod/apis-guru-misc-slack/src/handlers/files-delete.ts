import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

export const postFilesDelete = os
  .route({
    method: 'POST',
    path: '/files.delete',
    tags: ['files'],
    description: 'Deletes a file.',
    successDescription: 'Typical success response',
  })
  .output(
    z
      .strictObject({ ok: DefsOkTrueSchema })
      .meta({ description: 'Schema for successful response files.delete method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
