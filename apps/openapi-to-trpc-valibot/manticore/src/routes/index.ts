import { initTRPC } from '@trpc/server'
import { searchRouter } from './search'
import { autocompleteRouter } from './autocomplete'
import { bulkRouter } from './bulk'
import { deleteRouter } from './delete'
import { insertRouter } from './insert'
import { pqRouter } from './pq'
import { replaceRouter } from './replace'
import { sqlRouter } from './sql'
import { tokenRouter } from './token'
import { updateRouter } from './update'
import { rootRouter } from './root'

const t = initTRPC.create()

export const appRouter = t.router({
  search: searchRouter,
  autocomplete: autocompleteRouter,
  bulk: bulkRouter,
  delete: deleteRouter,
  insert: insertRouter,
  pq: pqRouter,
  replace: replaceRouter,
  sql: sqlRouter,
  token: tokenRouter,
  update: updateRouter,
  root: rootRouter,
})
