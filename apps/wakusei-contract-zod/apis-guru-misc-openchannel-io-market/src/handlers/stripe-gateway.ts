import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getStripeGatewayDeveloperDeveloperIdAccounts =
  os.getStripeGatewayDeveloperDeveloperIdAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postStripeGatewayDeveloperDeveloperIdAccounts =
  os.postStripeGatewayDeveloperDeveloperIdAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteStripeGatewayDeveloperDeveloperIdAccountsStripeId =
  os.deleteStripeGatewayDeveloperDeveloperIdAccountsStripeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStripeGatewayUserUserIdCards = os.getStripeGatewayUserUserIdCards.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postStripeGatewayUserUserIdCards = os.postStripeGatewayUserUserIdCards.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postStripeGatewayUserUserIdCardsCardId =
  os.postStripeGatewayUserUserIdCardsCardId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteStripeGatewayUserUserIdCardsCardId =
  os.deleteStripeGatewayUserUserIdCardsCardId.handler(async ({ input }) => { throw new Error('Not implemented') })
