import { os } from '@orpc/server'
import * as v from 'valibot'

export const getOrderFinancialStatusListJson = os
  .route({
    method: 'GET',
    path: '/order.financial_status.list.json',
    tags: ['order'],
    description: 'Retrieve list of financial statuses',
    successDescription: 'successful operation',
  })
  .output(
    v.partial(
      v.object({
        result: v.partial(
          v.object({
            order_financial_statuses: v.array(
              v.partial(v.object({ id: v.string(), name: v.string() })),
            ),
          }),
        ),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
