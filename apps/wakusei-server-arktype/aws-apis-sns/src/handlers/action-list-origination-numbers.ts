import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionListOriginationNumbers = os
  .route({
    method: 'GET',
    path: '/#Action=ListOriginationNumbers',
    description:
      'Lists the calling Amazon Web Services account\'s dedicated origination numbers and their metadata. For more information about origination numbers, see <a href="https://docs.aws.amazon.com/sns/latest/dg/channels-sms-originating-identities-origination-numbers.html">Origination numbers</a> in the <i>Amazon SNS Developer Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    type({
      'NextToken?': type('string'),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 30'),
      Action: type("'ListOriginationNumbers'"),
      Version: type("'2010-03-31'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionListOriginationNumbers = os
  .route({
    method: 'POST',
    path: '/#Action=ListOriginationNumbers',
    description:
      'Lists the calling Amazon Web Services account\'s dedicated origination numbers and their metadata. For more information about origination numbers, see <a href="https://docs.aws.amazon.com/sns/latest/dg/channels-sms-originating-identities-origination-numbers.html">Origination numbers</a> in the <i>Amazon SNS Developer Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      Action: type("'ListOriginationNumbers'"),
      Version: type("'2010-03-31'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
