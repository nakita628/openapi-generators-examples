import { os } from '@orpc/server'
import { type } from 'arktype'
import { ApplicationSchema } from '../components'

export const postUpdateApplication = os
  .route({
    method: 'POST',
    path: '/UpdateApplication',
    description: 'Update application.',
    successDescription: 'Success',
  })
  .input(
    type({
      applicationID: type('string')
        .and(/^app-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))
        .describe('Application ID.'),
      'description?': type('string')
        .and(/^[^\x00]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 600 || ctx.mustBe('at most 600 characters'))
        .describe('Application description.'),
      'name?': type('string')
        .and(/^[^\s\x00]( *[^\s\x00])*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Application name.'),
    }),
  )
  .output(ApplicationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
