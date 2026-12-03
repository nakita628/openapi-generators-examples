import { os } from '@orpc/server'
import * as z from 'zod'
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
    z
      .strictObject({ ok: DefsOkTrueSchema })
      .meta({ description: 'Schema for successful response from dnd.endDnd method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
