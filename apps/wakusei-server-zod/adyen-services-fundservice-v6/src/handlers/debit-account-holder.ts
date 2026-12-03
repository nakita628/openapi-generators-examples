import { os } from '@orpc/server'
import { DebitAccountHolderRequestSchema, DebitAccountHolderResponseSchema } from '../components'

export const postDebitAccountHolder = os
  .route({
    method: 'POST',
    path: '/debitAccountHolder',
    tags: ['General'],
    summary: 'Send a direct debit request',
    description:
      "Sends a direct debit request to an account holder's bank account. If the direct debit is successful, the funds are settled in the accounts specified in the split instructions. Adyen sends the result of the direct debit in a [`DIRECT_DEBIT_INITIATED`](https://docs.adyen.com/api-explorer/#/NotificationService/latest/post/DIRECT_DEBIT_INITIATED) notification webhook.\n\n To learn more about direct debits, see [Top up accounts](https://docs.adyen.com/classic-platforms/top-up-accounts).",
    successDescription: 'OK - the request has succeeded.',
  })
  .input(DebitAccountHolderRequestSchema)
  .output(DebitAccountHolderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
