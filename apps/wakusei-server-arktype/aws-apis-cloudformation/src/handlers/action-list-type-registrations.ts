import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionListTypeRegistrations = os
  .route({
    method: 'GET',
    path: '/#Action=ListTypeRegistrations',
    description: 'Returns a list of registration tokens for the specified extension(s).',
    successDescription: 'Success',
  })
  .input(
    type({
      'Type?': type("'RESOURCE' | 'MODULE' | 'HOOK'"),
      'TypeName?': type('string')
        .and(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/)
        .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
        .narrow((data, ctx) => [...data].length <= 204 || ctx.mustBe('at most 204 characters')),
      'TypeArn?': type('string')
        .and(/arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\/.+/)
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'RegistrationStatusFilter?': type("'COMPLETE' | 'IN_PROGRESS' | 'FAILED'"),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'NextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      Action: type("'ListTypeRegistrations'"),
      Version: type("'2010-05-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionListTypeRegistrations = os
  .route({
    method: 'POST',
    path: '/#Action=ListTypeRegistrations',
    description: 'Returns a list of registration tokens for the specified extension(s).',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      Action: type("'ListTypeRegistrations'"),
      Version: type("'2010-05-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
