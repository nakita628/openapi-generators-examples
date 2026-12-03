import { os } from '@orpc/server'
import { ContractTermCancelledEventSchema } from '../components'

export const postContractTermCancelled = os
  .route({
    method: 'POST',
    path: '/contract_term_cancelled',
    summary: 'Triggered when contract term is cancelled.',
    description: 'Triggered when contract term is cancelled.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(ContractTermCancelledEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
