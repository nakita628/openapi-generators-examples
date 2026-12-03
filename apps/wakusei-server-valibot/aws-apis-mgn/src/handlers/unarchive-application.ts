import { os } from '@orpc/server'
import * as v from 'valibot'
import { ApplicationSchema } from '../components'

export const postUnarchiveApplication = os
  .route({
    method: 'POST',
    path: '/UnarchiveApplication',
    description: 'Unarchive application.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      applicationID: v.pipe(
        v.pipe(v.string(), v.regex(/^app-[0-9a-zA-Z]{17}$/), v.codePoints(21)),
        v.description('Application ID.'),
      ),
    }),
  )
  .output(ApplicationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
