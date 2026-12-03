import { os } from '@orpc/server'
import { type } from 'arktype'
import { ApplicationSchema } from '../components'

export const postUnarchiveApplication = os
  .route({
    method: 'POST',
    path: '/UnarchiveApplication',
    description: 'Unarchive application.',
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
  .output(ApplicationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
