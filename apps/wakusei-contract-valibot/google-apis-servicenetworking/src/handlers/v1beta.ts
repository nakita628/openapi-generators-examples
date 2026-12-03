import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1betaName = os.getV1betaName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1betaNameConnections = os.patchV1betaNameConnections.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1betaParentConnections = os.getV1betaParentConnections.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1betaParentConnections = os.postV1betaParentConnections.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1betaParentAddSubnetwork = os.postV1betaParentAddSubnetwork.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1betaParentSearchRange = os.postV1betaParentSearchRange.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
