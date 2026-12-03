import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Accounts = os.getV1Accounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AccountsAccountId = os.getV1AccountsAccountId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AccountsAccountIdBalances = os.getV1AccountsAccountIdBalances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AccountsAccountIdTransactions = os.getV1AccountsAccountIdTransactions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AccountsAccountIdTransactionsTransactionId =
  os.getV1AccountsAccountIdTransactionsTransactionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Consents = os.postV1Consents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConsentsConsentId = os.getV1ConsentsConsentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ConsentsConsentId = os.deleteV1ConsentsConsentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ConsentsConsentIdAuthorisations = os.getV1ConsentsConsentIdAuthorisations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConsentsConsentIdAuthorisations =
  os.postV1ConsentsConsentIdAuthorisations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConsentsConsentIdAuthorisationsAuthorisationId =
  os.getV1ConsentsConsentIdAuthorisationsAuthorisationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1ConsentsConsentIdAuthorisationsAuthorisationId =
  os.putV1ConsentsConsentIdAuthorisationsAuthorisationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConsentsConsentIdStatus = os.getV1ConsentsConsentIdStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1FundsConfirmations = os.postV1FundsConfirmations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SigningBaskets = os.postV1SigningBaskets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1SigningBasketsBasketId = os.getV1SigningBasketsBasketId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1SigningBasketsBasketId = os.deleteV1SigningBasketsBasketId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1SigningBasketsBasketIdAuthorisations =
  os.getV1SigningBasketsBasketIdAuthorisations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SigningBasketsBasketIdAuthorisations =
  os.postV1SigningBasketsBasketIdAuthorisations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1SigningBasketsBasketIdAuthorisationsAuthorisationId =
  os.getV1SigningBasketsBasketIdAuthorisationsAuthorisationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1SigningBasketsBasketIdAuthorisationsAuthorisationId =
  os.putV1SigningBasketsBasketIdAuthorisationsAuthorisationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1SigningBasketsBasketIdStatus = os.getV1SigningBasketsBasketIdStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1PaymentServicePaymentProduct = os.postV1PaymentServicePaymentProduct.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1PaymentServicePaymentProductPaymentId =
  os.getV1PaymentServicePaymentProductPaymentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1PaymentServicePaymentProductPaymentId =
  os.deleteV1PaymentServicePaymentProductPaymentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1PaymentServicePaymentProductPaymentIdAuthorisations =
  os.getV1PaymentServicePaymentProductPaymentIdAuthorisations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1PaymentServicePaymentProductPaymentIdAuthorisations =
  os.postV1PaymentServicePaymentProductPaymentIdAuthorisations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1PaymentServicePaymentProductPaymentIdAuthorisationsAuthorisationId =
  os.getV1PaymentServicePaymentProductPaymentIdAuthorisationsAuthorisationId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const putV1PaymentServicePaymentProductPaymentIdAuthorisationsAuthorisationId =
  os.putV1PaymentServicePaymentProductPaymentIdAuthorisationsAuthorisationId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1PaymentServicePaymentProductPaymentIdCancellationAuthorisations =
  os.getV1PaymentServicePaymentProductPaymentIdCancellationAuthorisations.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postV1PaymentServicePaymentProductPaymentIdCancellationAuthorisations =
  os.postV1PaymentServicePaymentProductPaymentIdCancellationAuthorisations.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsAuthorisationId =
  os.getV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsAuthorisationId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const putV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsAuthorisationId =
  os.putV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsAuthorisationId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1PaymentServicePaymentProductPaymentIdStatus =
  os.getV1PaymentServicePaymentProductPaymentIdStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
