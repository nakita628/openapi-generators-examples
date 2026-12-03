import { os } from '@orpc/server'
import { OBFundsConfirmation1Schema } from '../components'

export const postFundsConfirmations = os
  .route({
    method: 'POST',
    path: '/funds-confirmations',
    tags: ['Funds Confirmations'],
    summary: 'Create Funds Confirmation',
    successStatus: 201,
    successDescription: 'Funds Confirmation Created',
  })
  .input(OBFundsConfirmation1Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
