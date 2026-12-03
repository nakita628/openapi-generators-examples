import { os } from '@orpc/server'
import * as z from 'zod'

export const postCategorize = os
  .route({
    method: 'POST',
    path: '/categorize',
    tags: ['Banks'],
    summary: 'categorize transactions without storing them',
    description:
      'It requires an array of transaction dictionaries. Any fields of transactions that are not required will be kept in the response. The response contains the list of transactions with two more fields: id_category and state (it indicates how the transaction has been categorized)<br><br>',
  })
  .output(
    z
      .looseObject({})
      .refine((val) => ['failed', 'total', 'transactions'].every((key) => key in val)),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
