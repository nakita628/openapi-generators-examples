import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCluster = os.getCluster.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getClusterTelemetry = os.getClusterTelemetry.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postClusterRecover = os.postClusterRecover.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteClusterPeerPeerId = os.deleteClusterPeerPeerId.handler(async ({ input }) => { throw new Error('Not implemented') })
