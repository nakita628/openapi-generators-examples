import { os } from '@orpc/server'
import { type } from 'arktype'
import { ApplicationIDSchema, DisassociateApplicationsResponseSchema } from '../components'

export const postDisassociateApplications = os
  .route({
    method: 'POST',
    path: '/DisassociateApplications',
    description: 'Disassociate applications from wave.',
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
  .output(DisassociateApplicationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
