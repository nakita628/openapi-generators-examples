import { os } from '@orpc/server'
import { ContractTermCreatedEventSchema } from '../components'

export const postContractTermCreated = os
  .route({
    method: 'POST',
    path: '/contract_term_created',
    summary: 'Triggered when contract term is created.',
    description: 'Triggered when contract term is created.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(ContractTermCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
