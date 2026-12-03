import { os } from '@orpc/server'
import { type } from 'arktype'

export const postTxSubmit = os
  .route({
    method: 'POST',
    path: '/tx/submit',
    tags: ['Cardano » Transactions'],
    summary: 'Submit a transaction',
    description:
      'Submit an already serialized transaction to the network.\n\n<p>\n  <span class="hosted">Hosted</span> Endpoint only available for hosted variant.\n</p>\n',
    successDescription: 'Return the ID of the submitted transaction.',
  })
  .output(
    type('string.hex').narrow(
      (data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
