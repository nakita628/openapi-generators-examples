import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListAccountIntegrationsResponseSchema } from '../components'

export const postIntegrations = os
  .route({
    method: 'POST',
    path: '/integrations',
    description: 'Lists all of the integrations associated to a specific URI in the AWS account.',
    successDescription: 'Success',
  })
  .input(
    type({
      'next-token?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'max-results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'include-hidden?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Uri: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The URI of the S3 bucket or any other type of data source.'),
    }),
  )
  .output(ListAccountIntegrationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
