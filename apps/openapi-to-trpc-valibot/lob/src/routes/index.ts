import { initTRPC } from '@trpc/server'
import { accountsRouter } from './accounts'
import { addressesRouter } from './addresses'
import { bankAccountsRouter } from './bank-accounts'
import { billingGroupsRouter } from './billing-groups'
import { bookletsRouter } from './booklets'
import { buckslipsRouter } from './buckslips'
import { bulkRouter } from './bulk'
import { campaignsRouter } from './campaigns'
import { cardsRouter } from './cards'
import { checksRouter } from './checks'
import { creativesRouter } from './creatives'
import { identityValidationRouter } from './identity-validation'
import { informedDeliveryCampaignsRouter } from './informed-delivery-campaigns'
import { intlVerificationsRouter } from './intl-verifications'
import { lettersRouter } from './letters'
import { postcardsRouter } from './postcards'
import { qrCodeAnalyticsRouter } from './qr-code-analytics'
import { domainsRouter } from './domains'
import { linksRouter } from './links'
import { resourceProofsRouter } from './resource-proofs'
import { selfMailersRouter } from './self-mailers'
import { snapPacksRouter } from './snap-packs'
import { templatesRouter } from './templates'
import { uploadsRouter } from './uploads'
import { usAutocompletionsRouter } from './us-autocompletions'
import { usReverseGeocodeLookupsRouter } from './us-reverse-geocode-lookups'
import { usVerificationsRouter } from './us-verifications'
import { usZipLookupsRouter } from './us-zip-lookups'

const t = initTRPC.create()

export const appRouter = t.router({
  accounts: accountsRouter,
  addresses: addressesRouter,
  bankAccounts: bankAccountsRouter,
  billingGroups: billingGroupsRouter,
  booklets: bookletsRouter,
  buckslips: buckslipsRouter,
  bulk: bulkRouter,
  campaigns: campaignsRouter,
  cards: cardsRouter,
  checks: checksRouter,
  creatives: creativesRouter,
  identityValidation: identityValidationRouter,
  informedDeliveryCampaigns: informedDeliveryCampaignsRouter,
  intlVerifications: intlVerificationsRouter,
  letters: lettersRouter,
  postcards: postcardsRouter,
  qrCodeAnalytics: qrCodeAnalyticsRouter,
  domains: domainsRouter,
  links: linksRouter,
  resourceProofs: resourceProofsRouter,
  selfMailers: selfMailersRouter,
  snapPacks: snapPacksRouter,
  templates: templatesRouter,
  uploads: uploadsRouter,
  usAutocompletions: usAutocompletionsRouter,
  usReverseGeocodeLookups: usReverseGeocodeLookupsRouter,
  usVerifications: usVerificationsRouter,
  usZipLookups: usZipLookupsRouter,
})
