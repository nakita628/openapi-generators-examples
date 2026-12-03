import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetProgrammaticAccessCredentialsResponseSchema } from '../components'

export const getCredentialsProgrammaticEnvironmentId = os
  .route({
    method: 'GET',
    path: '/credentials/programmatic#environmentId',
    description: 'Request programmatic credentials to use with FinSpace SDK.',
    successDescription: 'Success',
  })
  .input(
    type({
      'durationInMinutes?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 60 & number.integer <= 720'),
      environmentId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters')),
    }),
  )
  .output(GetProgrammaticAccessCredentialsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
