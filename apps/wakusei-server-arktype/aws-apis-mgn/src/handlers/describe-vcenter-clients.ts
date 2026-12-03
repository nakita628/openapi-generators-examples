import { os } from '@orpc/server'
import { type } from 'arktype'
import { DescribeVcenterClientsResponseSchema } from '../components'

export const getDescribeVcenterClients = os
  .route({
    method: 'GET',
    path: '/DescribeVcenterClients',
    description: 'Returns a list of the installed vCenter clients.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
    }),
  )
  .output(DescribeVcenterClientsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
