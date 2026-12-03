import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, ObjsFileSchema } from '../components'

export const postFilesSharedPublicURL = os
  .route({
    method: 'POST',
    path: '/files.sharedPublicURL',
    tags: ['files'],
    description: 'Enables a file for public/external sharing.',
    successDescription: 'Typical success response',
  })
  .output(
    z
      .strictObject({ file: ObjsFileSchema, ok: DefsOkTrueSchema })
      .meta({ description: 'Schema for successful response from files.sharedPublicURL method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
