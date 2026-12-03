import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAccounts = os.getAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountsId = os.getAccountsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAccountsId = os.putAccountsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAccountsId = os.patchAccountsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountsIdBraintreeCustomer = os.getAccountsIdBraintreeCustomer.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAccountsIdChangeOwner = os.postAccountsIdChangeOwner.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountsIdManagers = os.getAccountsIdManagers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountsIdManagers = os.postAccountsIdManagers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAccountsIdManagers = os.deleteAccountsIdManagers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAccountsIdStripeAttachPaymentMethod =
  os.putAccountsIdStripeAttachPaymentMethod.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountsIdStripeCreateSetupIntent =
  os.postAccountsIdStripeCreateSetupIntent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAccountsIdStripeCreateSetupIntent = os.putAccountsIdStripeCreateSetupIntent.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAccountsIdStripeDetachPaymentMethod =
  os.putAccountsIdStripeDetachPaymentMethod.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountsIdStripeGetPaymentMethod = os.getAccountsIdStripeGetPaymentMethod.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountsIdStripeGetSetupAttempt = os.getAccountsIdStripeGetSetupAttempt.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountsIdStripeGetSetupIntent = os.getAccountsIdStripeGetSetupIntent.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountsIdStripePaymentMethods = os.getAccountsIdStripePaymentMethods.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAccountsIdStripeSetDefaultPaymentMethod =
  os.putAccountsIdStripeSetDefaultPaymentMethod.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountsIdStripeSetupIntents = os.getAccountsIdStripeSetupIntents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountsIdWorkers = os.getAccountsIdWorkers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountsIdWorkers = os.postAccountsIdWorkers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAccountsIdWorkers = os.deleteAccountsIdWorkers.handler(async ({ input }) => { throw new Error('Not implemented') })
