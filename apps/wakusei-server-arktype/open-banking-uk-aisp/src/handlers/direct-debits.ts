import { os } from '@orpc/server'
import { OBReadDirectDebit2Schema } from '../components'

export const getDirectDebits = os
  .route({
    method: 'GET',
    path: '/direct-debits',
    tags: ['Direct Debits'],
    summary: 'Get Direct Debits',
    description:
      'Enables an AISP to retrieve Direct Debit information for account(s) that the PSU has consented to.',
    successDescription: 'Direct Debits Read',
  })
  .output(OBReadDirectDebit2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
