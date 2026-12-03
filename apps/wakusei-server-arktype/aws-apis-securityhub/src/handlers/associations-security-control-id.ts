import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListStandardsControlAssociationsResponseSchema } from '../components'

export const getAssociationsSecurityControlId = os
  .route({
    method: 'GET',
    path: '/associations#SecurityControlId',
    description:
      ' Specifies whether a control is currently enabled or disabled in each enabled standard in the calling account. ',
    successDescription: 'Success',
  })
  .input(
    type({
      SecurityControlId: type('string').and(/.*\S.*/),
      'NextToken?': type('string'),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    }),
  )
  .output(ListStandardsControlAssociationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
