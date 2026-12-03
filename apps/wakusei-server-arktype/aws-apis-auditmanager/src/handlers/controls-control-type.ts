import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListControlsResponseSchema } from '../components'

export const getControlsControlType = os
  .route({
    method: 'GET',
    path: '/controls#controlType',
    description: ' Returns a list of controls from Audit Manager. ',
    successDescription: 'Success',
  })
  .input(
    type({
      controlType: type("'Standard' | 'Custom'"),
      'nextToken?': type('string')
        .and(/^[A-Za-z0-9+\/=]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000')
        .describe('Max results in the page.'),
    }),
  )
  .output(ListControlsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
