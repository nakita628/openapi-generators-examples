import { os } from '@orpc/server'
import { ContractTermRenewedEventSchema } from '../components'

export const postContractTermRenewed = os
  .route({
    method: 'POST',
    path: '/contract_term_renewed',
    summary: 'Triggered when a contract term is renewed.',
    description: 'Triggered when a contract term is renewed.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(ContractTermRenewedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
