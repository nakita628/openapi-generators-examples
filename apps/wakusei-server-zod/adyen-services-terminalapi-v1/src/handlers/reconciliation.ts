import { os } from '@orpc/server'
import { ReconciliationRequestSchema, ReconciliationResponseSchema } from '../components'

export const postReconciliation = os
  .route({
    method: 'POST',
    path: '/reconciliation',
    summary: 'Reconciliation Request',
    description:
      'Content of the Reconciliation Request message.\nIt conveys Information related to the Reconciliation requested by the Sale System.',
    successDescription:
      'It conveys Information related to the Reconciliation transaction processed by the POI System.\nContent of the Reconciliation Response message.',
  })
  .input(ReconciliationRequestSchema)
  .output(ReconciliationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
