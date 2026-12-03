import { initTRPC } from '@trpc/server'
import { accountHoldersRouter } from './account-holders'
import { balanceAccountsRouter } from './balance-accounts'
import { balancePlatformsRouter } from './balance-platforms'
import { cardordersRouter } from './cardorders'
import { grantAccountsRouter } from './grant-accounts'
import { grantOffersRouter } from './grant-offers'
import { networkTokensRouter } from './network-tokens'
import { paymentInstrumentGroupsRouter } from './payment-instrument-groups'
import { paymentInstrumentsRouter } from './payment-instruments'
import { pinsRouter } from './pins'
import { publicKeyRouter } from './public-key'
import { registeredDevicesRouter } from './registered-devices'
import { transactionRulesRouter } from './transaction-rules'
import { transferRoutesRouter } from './transfer-routes'
import { validateBankAccountIdentificationRouter } from './validate-bank-account-identification'
import { mandatesRouter } from './mandates'
import { scaAssociationsRouter } from './sca-associations'
import { scaDevicesRouter } from './sca-devices'

const t = initTRPC.create()

export const appRouter = t.router({
  accountHolders: accountHoldersRouter,
  balanceAccounts: balanceAccountsRouter,
  balancePlatforms: balancePlatformsRouter,
  cardorders: cardordersRouter,
  grantAccounts: grantAccountsRouter,
  grantOffers: grantOffersRouter,
  networkTokens: networkTokensRouter,
  paymentInstrumentGroups: paymentInstrumentGroupsRouter,
  paymentInstruments: paymentInstrumentsRouter,
  pins: pinsRouter,
  publicKey: publicKeyRouter,
  registeredDevices: registeredDevicesRouter,
  transactionRules: transactionRulesRouter,
  transferRoutes: transferRoutesRouter,
  validateBankAccountIdentification: validateBankAccountIdentificationRouter,
  mandates: mandatesRouter,
  scaAssociations: scaAssociationsRouter,
  scaDevices: scaDevicesRouter,
})
