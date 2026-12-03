import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV2betaLabels = os.getV2betaLabels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2betaLabels = os.postV2betaLabels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2betaLimitsLabel = os.getV2betaLimitsLabel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2betaName = os.getV2betaName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2betaName = os.deleteV2betaName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2betaNameDelta = os.postV2betaNameDelta.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2betaNameDisable = os.postV2betaNameDisable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2betaNameEnable = os.postV2betaNameEnable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2betaNamePublish = os.postV2betaNamePublish.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2betaNameUpdateLabelCopyMode = os.postV2betaNameUpdateLabelCopyMode.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2betaParentLocks = os.getV2betaParentLocks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2betaParentPermissions = os.getV2betaParentPermissions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2betaParentPermissions = os.postV2betaParentPermissions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV2betaParentPermissions = os.patchV2betaParentPermissions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2betaParentPermissionsBatchDelete =
  os.postV2betaParentPermissionsBatchDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2betaParentPermissionsBatchUpdate =
  os.postV2betaParentPermissionsBatchUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
