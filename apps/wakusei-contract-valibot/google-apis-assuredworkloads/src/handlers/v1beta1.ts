import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1beta1Name = os.getV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1beta1Name = os.deleteV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1beta1Name = os.patchV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1NameOperations = os.getV1beta1NameOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1NameAcknowledge = os.postV1beta1NameAcknowledge.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1NameRestrictAllowedResources =
  os.postV1beta1NameRestrictAllowedResources.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1ParentViolations = os.getV1beta1ParentViolations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1beta1ParentWorkloads = os.getV1beta1ParentWorkloads.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1ParentWorkloads = os.postV1beta1ParentWorkloads.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1beta1ProjectTargetAnalyzeWorkloadMove =
  os.getV1beta1ProjectTargetAnalyzeWorkloadMove.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1SourceTargetAnalyzeWorkloadMove =
  os.getV1beta1SourceTargetAnalyzeWorkloadMove.handler(async ({ input }) => { throw new Error('Not implemented') })
