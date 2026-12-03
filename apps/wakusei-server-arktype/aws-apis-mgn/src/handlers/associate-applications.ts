import { os } from '@orpc/server'
import { type } from 'arktype'
import { ApplicationIDSchema, AssociateApplicationsResponseSchema } from '../components'

export const postAssociateApplications = os
  .route({
    method: 'POST',
    path: '/AssociateApplications',
    description: 'Associate applications to wave.',
    successDescription: 'Success',
  })
  .input(
    type({
      applicationIDs: type(type(ApplicationIDSchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe('Application IDs list.'),
      waveID: type('string')
        .and(/^wave-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 22 || ctx.mustBe('exactly 22 characters'))
        .describe('Wave ID.'),
    }),
  )
  .output(AssociateApplicationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
