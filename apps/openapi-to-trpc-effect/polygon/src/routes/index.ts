import { initTRPC } from '@trpc/server'
import { benzingaRouter } from './benzinga'
import { consumerSpendingRouter } from './consumer-spending'
import { cryptoRouter } from './crypto'
import { etfGlobalRouter } from './etf-global'
import { fedRouter } from './fed'
import { forexRouter } from './forex'
import { futuresRouter } from './futures'
import { optionsRouter } from './options'
import { stocksRouter } from './stocks'
import { tmxRouter } from './tmx'
import { v1Router } from './v1'
import { v2Router } from './v2'
import { v3Router } from './v3'
import { vXRouter } from './v-x'

const t = initTRPC.create()

export const appRouter = t.router({
  benzinga: benzingaRouter,
  consumerSpending: consumerSpendingRouter,
  crypto: cryptoRouter,
  etfGlobal: etfGlobalRouter,
  fed: fedRouter,
  forex: forexRouter,
  futures: futuresRouter,
  options: optionsRouter,
  stocks: stocksRouter,
  tmx: tmxRouter,
  v1: v1Router,
  v2: v2Router,
  v3: v3Router,
  vX: vXRouter,
})
