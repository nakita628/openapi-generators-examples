import { initTRPC } from '@trpc/server'
import { adAccountsRouter } from './ad-accounts'
import { advancedAuctionRouter } from './advanced-auction'
import { boardsRouter } from './boards'
import { businessAccessRouter } from './business-access'
import { businessesRouter } from './businesses'
import { catalogsRouter } from './catalogs'
import { collaborativeCatalogsRouter } from './collaborative-catalogs'
import { integrationsRouter } from './integrations'
import { mediaRouter } from './media'
import { mediaLibraryRouter } from './media-library'
import { merchantRouter } from './merchant'
import { notificationsRouter } from './notifications'
import { oauthRouter } from './oauth'
import { overlayAssignmentRulesRouter } from './overlay-assignment-rules'
import { overlaysRouter } from './overlays'
import { pinsRouter } from './pins'
import { resourcesRouter } from './resources'
import { searchRouter } from './search'
import { termsRouter } from './terms'
import { trendsRouter } from './trends'
import { userAccountRouter } from './user-account'
import { usersRouter } from './users'

const t = initTRPC.create()

export const appRouter = t.router({
  adAccounts: adAccountsRouter,
  advancedAuction: advancedAuctionRouter,
  boards: boardsRouter,
  businessAccess: businessAccessRouter,
  businesses: businessesRouter,
  catalogs: catalogsRouter,
  collaborativeCatalogs: collaborativeCatalogsRouter,
  integrations: integrationsRouter,
  media: mediaRouter,
  mediaLibrary: mediaLibraryRouter,
  merchant: merchantRouter,
  notifications: notificationsRouter,
  oauth: oauthRouter,
  overlayAssignmentRules: overlayAssignmentRulesRouter,
  overlays: overlaysRouter,
  pins: pinsRouter,
  resources: resourcesRouter,
  search: searchRouter,
  terms: termsRouter,
  trends: trendsRouter,
  userAccount: userAccountRouter,
  users: usersRouter,
})
