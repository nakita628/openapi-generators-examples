import { os } from '@orpc/server'
import { BankAccountIdentificationValidationRequestSchema } from '../components'

export const postValidateBankAccountIdentification = os
  .route({
    method: 'POST',
    path: '/validateBankAccountIdentification',
    tags: ['Bank account validation'],
    summary: 'Validate a bank account',
    description:
      'Validates bank account identification details. You can use this endpoint to validate bank account details before you [make a transfer](https://docs.adyen.com/api-explorer/transfers/latest/post/transfers) or [create a transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments).',
    successDescription:
      'No Content - look at the actual response code for the status of the request. ',
  })
  .input(BankAccountIdentificationValidationRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
