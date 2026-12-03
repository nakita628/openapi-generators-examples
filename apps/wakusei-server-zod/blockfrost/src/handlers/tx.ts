import { os } from '@orpc/server'
import * as z from 'zod'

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
    z
      .hex()
      .length(64)
      .meta({ examples: ['d1662b24fa9fe985fc2dce47455df399cb2e31e1e1819339e885801cc3578908'] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
