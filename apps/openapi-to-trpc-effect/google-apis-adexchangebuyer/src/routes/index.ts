import { initTRPC } from '@trpc/server'
import { accountsRouter } from './accounts'
import { billinginfoRouter } from './billinginfo'
import { creativesRouter } from './creatives'
import { performancereportRouter } from './performancereport'
import { pretargetingconfigsRouter } from './pretargetingconfigs'
import { privateauctionRouter } from './privateauction'
import { productsRouter } from './products'
import { proposalsRouter } from './proposals'
import { publisherRouter } from './publisher'

const t = initTRPC.create()

export const appRouter = t.router({
  accounts: accountsRouter,
  billinginfo: billinginfoRouter,
  creatives: creativesRouter,
  performancereport: performancereportRouter,
  pretargetingconfigs: pretargetingconfigsRouter,
  privateauction: privateauctionRouter,
  products: productsRouter,
  proposals: proposalsRouter,
  publisher: publisherRouter,
})
