import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

export const postDndEndDnd = os
  .route({
    method: 'POST',
    path: '/dnd.endDnd',
    tags: ['dnd'],
    description: "Ends the current user's Do Not Disturb session immediately.",
    successDescription: 'Typical success response',
  })
  .output(
    v.pipe(
      v.strictObject({ ok: DefsOkTrueSchema }),
      v.description('Schema for successful response from dnd.endDnd method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
