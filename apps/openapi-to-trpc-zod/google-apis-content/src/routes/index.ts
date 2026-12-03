import { initTRPC } from '@trpc/server'
import { accountsRouter } from './accounts'
import { accountstatusesRouter } from './accountstatuses'
import { accounttaxRouter } from './accounttax'
import { datafeedsRouter } from './datafeeds'
import { datafeedstatusesRouter } from './datafeedstatuses'
import { liasettingsRouter } from './liasettings'
import { localinventoryRouter } from './localinventory'
import { posRouter } from './pos'
import { productsRouter } from './products'
import { productstatusesRouter } from './productstatuses'
import { regionalinventoryRouter } from './regionalinventory'
import { returnaddressRouter } from './returnaddress'
import { returnpolicyRouter } from './returnpolicy'
import { shippingsettingsRouter } from './shippingsettings'
import { rootRouter } from './root'

const t = initTRPC.create()

export const appRouter = t.router({
  accounts: accountsRouter,
  accountstatuses: accountstatusesRouter,
  accounttax: accounttaxRouter,
  datafeeds: datafeedsRouter,
  datafeedstatuses: datafeedstatusesRouter,
  liasettings: liasettingsRouter,
  localinventory: localinventoryRouter,
  pos: posRouter,
  products: productsRouter,
  productstatuses: productstatusesRouter,
  regionalinventory: regionalinventoryRouter,
  returnaddress: returnaddressRouter,
  returnpolicy: returnpolicyRouter,
  shippingsettings: shippingsettingsRouter,
  root: rootRouter,
})
