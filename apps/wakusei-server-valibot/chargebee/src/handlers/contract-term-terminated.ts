import { os } from '@orpc/server'
import { ContractTermTerminatedEventSchema } from '../components'

export const postContractTermTerminated = os
  .route({
    method: 'POST',
    path: '/contract_term_terminated',
    summary: 'Triggered when contract term is terminated.',
    description: 'Triggered when contract term is terminated.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(ContractTermTerminatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
