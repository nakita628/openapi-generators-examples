import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getNodeApi = os.getNodeApi.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNodeAttestations = os.getNodeAttestations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNodeAttestationsSelf = os.getNodeAttestationsSelf.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNodeBackup = os.getNodeBackup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNodeCommit = os.getNodeCommit.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNodeConfig = os.getNodeConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNodeConsensus = os.getNodeConsensus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNodeHistoricalCache = os.getNodeHistoricalCache.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNodeIndexStrategies = os.getNodeIndexStrategies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNodeJsMetrics = os.getNodeJsMetrics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNodeJwtKeysRefreshMetrics = os.getNodeJwtKeysRefreshMetrics.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getNodeLedgerChunk = os.getNodeLedgerChunk.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNodeLedgerChunkCommittedPrefixChunkName =
  os.getNodeLedgerChunkCommittedPrefixChunkName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNodeLedgerChunkChunkName = os.getNodeLedgerChunkChunkName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getNodeMetrics = os.getNodeMetrics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNodeNetwork = os.getNodeNetwork.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNodeNetworkNodes = os.getNodeNetworkNodes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNodeNetworkNodesPrimary = os.getNodeNetworkNodesPrimary.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getNodeNetworkNodesSelf = os.getNodeNetworkNodesSelf.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNodeNetworkNodesNodeId = os.getNodeNetworkNodesNodeId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteNodeNetworkNodesNodeId = os.deleteNodeNetworkNodesNodeId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getNodeNetworkRemovableNodes = os.getNodeNetworkRemovableNodes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getNodePrimary = os.getNodePrimary.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNodeQuotes = os.getNodeQuotes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNodeQuotesSelf = os.getNodeQuotesSelf.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNodeReadyApp = os.getNodeReadyApp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNodeReadyGov = os.getNodeReadyGov.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNodeReceipt = os.getNodeReceipt.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNodeReceiptCose = os.getNodeReceiptCose.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNodeSelfSignedCertificate = os.getNodeSelfSignedCertificate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getNodeServiceConfiguration = os.getNodeServiceConfiguration.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getNodeServicePreviousIdentity = os.getNodeServicePreviousIdentity.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getNodeSnapshot = os.getNodeSnapshot.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNodeSnapshotSnapshotName = os.getNodeSnapshotSnapshotName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postNodeSnapshotCreate = os.postNodeSnapshotCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNodeState = os.getNodeState.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNodeTx = os.getNodeTx.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNodeVersion = os.getNodeVersion.handler(async ({ input }) => { throw new Error('Not implemented') })
