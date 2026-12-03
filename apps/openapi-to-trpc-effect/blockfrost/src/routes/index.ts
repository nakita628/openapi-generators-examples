import { initTRPC } from '@trpc/server'
import { rootRouter } from './root'
import { healthRouter } from './health'
import { blocksRouter } from './blocks'
import { genesisRouter } from './genesis'
import { governanceRouter } from './governance'
import { epochsRouter } from './epochs'
import { txsRouter } from './txs'
import { txRouter } from './tx'
import { accountsRouter } from './accounts'
import { mempoolRouter } from './mempool'
import { metadataRouter } from './metadata'
import { addressesRouter } from './addresses'
import { poolsRouter } from './pools'
import { assetsRouter } from './assets'
import { scriptsRouter } from './scripts'
import { utilsRouter } from './utils'
import { ipfsRouter } from './ipfs'
import { metricsRouter } from './metrics'
import { networkRouter } from './network'

const t = initTRPC.create()

export const appRouter = t.router({
  root: rootRouter,
  health: healthRouter,
  blocks: blocksRouter,
  genesis: genesisRouter,
  governance: governanceRouter,
  epochs: epochsRouter,
  txs: txsRouter,
  tx: txRouter,
  accounts: accountsRouter,
  mempool: mempoolRouter,
  metadata: metadataRouter,
  addresses: addressesRouter,
  pools: poolsRouter,
  assets: assetsRouter,
  scripts: scriptsRouter,
  utils: utilsRouter,
  ipfs: ipfsRouter,
  metrics: metricsRouter,
  network: networkRouter,
})
