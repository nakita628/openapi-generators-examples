import { initTRPC } from '@trpc/server'
import { accountsRouter } from './accounts'
import { categoriesRouter } from './categories'
import { tagsRouter } from './tags'
import { transactionsRouter } from './transactions'
import { utilRouter } from './util'
import { webhooksRouter } from './webhooks'

const t = initTRPC.create()

export const appRouter = t.router({
  accounts: accountsRouter,
  categories: categoriesRouter,
  tags: tagsRouter,
  transactions: transactionsRouter,
  util: utilRouter,
  webhooks: webhooksRouter,
})
