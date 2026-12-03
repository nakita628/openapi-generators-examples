import { os } from '@orpc/server'
import { ContractTermCompletedEventSchema } from '../components'

export const postContractTermCompleted = os
  .route({
    method: 'POST',
    path: '/contract_term_completed',
    summary: 'Triggered when contract term is completed.',
    description: 'Triggered when contract term is completed.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(ContractTermCompletedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
