import { oc } from '@orpc/contract'
import { RedactTransactionSchema } from './components'

export const contract = {
  postTransaction: oc
    .route({
      method: 'POST',
      path: '/transaction',
      summary: 'Redact a specific message',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(RedactTransactionSchema),
}
