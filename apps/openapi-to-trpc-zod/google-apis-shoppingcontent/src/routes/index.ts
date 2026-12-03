import { initTRPC } from '@trpc/server'
import { accountsRouter } from './accounts'
import { accountstatusesRouter } from './accountstatuses'
import { accounttaxRouter } from './accounttax'
import { datafeedsRouter } from './datafeeds'
import { datafeedstatusesRouter } from './datafeedstatuses'
import { liasettingsRouter } from './liasettings'
import { ordersRouter } from './orders'
import { posRouter } from './pos'
import { productsRouter } from './products'
import { productstatusesRouter } from './productstatuses'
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
  orders: ordersRouter,
  pos: posRouter,
  products: productsRouter,
  productstatuses: productstatusesRouter,
  shippingsettings: shippingsettingsRouter,
  root: rootRouter,
})
