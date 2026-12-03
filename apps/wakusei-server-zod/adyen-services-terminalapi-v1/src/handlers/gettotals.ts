import { os } from '@orpc/server'
import { GetTotalsRequestSchema, GetTotalsResponseSchema } from '../components'

export const postGettotals = os
  .route({
    method: 'POST',
    path: '/gettotals',
    summary: 'GetTotals Request',
    description:
      'It conveys information from the Sale System related to the scope and the format of the totals to be computed by the POI System.\nContent of the Get Totals Request message.',
    successDescription:
      'Content of the Reconciliation Response message.\nIt conveys Information related to the Reconciliation transaction processed by the POI System.',
  })
  .input(GetTotalsRequestSchema)
  .output(GetTotalsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
