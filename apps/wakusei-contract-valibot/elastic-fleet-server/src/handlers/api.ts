import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApiStatus = os.getApiStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiFleetAgentsEnroll = os.postApiFleetAgentsEnroll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiFleetAgentsIdCheckin = os.postApiFleetAgentsIdCheckin.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiFleetAgentsIdAcks = os.postApiFleetAgentsIdAcks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiFleetArtifactsIdSha2 = os.getApiFleetArtifactsIdSha2.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiFleetUploads = os.postApiFleetUploads.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiFleetUploadsIdChunkNum = os.putApiFleetUploadsIdChunkNum.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiFleetUploadsId = os.postApiFleetUploadsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiFleetFileId = os.getApiFleetFileId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiAgentsUpgradesMajorMinorPatchPgpPublicKey =
  os.getApiAgentsUpgradesMajorMinorPatchPgpPublicKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiFleetAgentsIdAuditUnenroll = os.postApiFleetAgentsIdAuditUnenroll.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
