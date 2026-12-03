import { os } from '@orpc/server'
import * as v from 'valibot'
import { DeleteApplicationResponseSchema } from '../components'

export const postDeleteApplication = os
  .route({
    method: 'POST',
    path: '/DeleteApplication',
    description: 'Delete application.',
    successStatus: 204,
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
  .output(DeleteApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
