import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      applicationID: type('string')
        .and(/^app-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))
        .describe('Application ID.'),
    }),
  )
  .output(DeleteApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
