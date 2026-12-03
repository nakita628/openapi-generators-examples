import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Name = os.getV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1Name = os.deleteV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1Name = os.patchV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1NameLocations = os.getV1NameLocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1NameOperations = os.getV1NameOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1NameOperations = os.deleteV1NameOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameCancel = os.postV1NameCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentBackupPlans = os.getV1ParentBackupPlans.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentBackupPlans = os.postV1ParentBackupPlans.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentBackups = os.getV1ParentBackups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentBackups = os.postV1ParentBackups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentRestorePlans = os.getV1ParentRestorePlans.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentRestorePlans = os.postV1ParentRestorePlans.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentRestores = os.getV1ParentRestores.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentRestores = os.postV1ParentRestores.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentVolumeBackups = os.getV1ParentVolumeBackups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentVolumeRestores = os.getV1ParentVolumeRestores.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ResourceGetIamPolicy = os.getV1ResourceGetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ResourceSetIamPolicy = os.postV1ResourceSetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ResourceTestIamPermissions = os.postV1ResourceTestIamPermissions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
