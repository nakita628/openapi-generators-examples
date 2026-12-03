import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1alpha1GroupAddAssets = os.postV1alpha1GroupAddAssets.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1alpha1GroupRemoveAssets = os.postV1alpha1GroupRemoveAssets.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1alpha1Name = os.getV1alpha1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1alpha1Name = os.deleteV1alpha1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1alpha1Name = os.patchV1alpha1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1alpha1NameLocations = os.getV1alpha1NameLocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1alpha1NameOperations = os.getV1alpha1NameOperations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1alpha1NameCancel = os.postV1alpha1NameCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1alpha1NameRun = os.postV1alpha1NameRun.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1alpha1NameValidate = os.postV1alpha1NameValidate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1alpha1ParentAssets = os.getV1alpha1ParentAssets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1alpha1ParentAssetsAggregateValues =
  os.postV1alpha1ParentAssetsAggregateValues.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1alpha1ParentAssetsBatchDelete = os.postV1alpha1ParentAssetsBatchDelete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1alpha1ParentAssetsBatchUpdate = os.postV1alpha1ParentAssetsBatchUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1alpha1ParentAssetsReportAssetFrames =
  os.postV1alpha1ParentAssetsReportAssetFrames.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1alpha1ParentGroups = os.getV1alpha1ParentGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1alpha1ParentGroups = os.postV1alpha1ParentGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1alpha1ParentImportDataFiles = os.getV1alpha1ParentImportDataFiles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1alpha1ParentImportDataFiles = os.postV1alpha1ParentImportDataFiles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1alpha1ParentImportJobs = os.getV1alpha1ParentImportJobs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1alpha1ParentImportJobs = os.postV1alpha1ParentImportJobs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1alpha1ParentPreferenceSets = os.getV1alpha1ParentPreferenceSets.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1alpha1ParentPreferenceSets = os.postV1alpha1ParentPreferenceSets.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1alpha1ParentReportConfigs = os.getV1alpha1ParentReportConfigs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1alpha1ParentReportConfigs = os.postV1alpha1ParentReportConfigs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1alpha1ParentReports = os.getV1alpha1ParentReports.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1alpha1ParentReports = os.postV1alpha1ParentReports.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1alpha1ParentSources = os.getV1alpha1ParentSources.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1alpha1ParentSources = os.postV1alpha1ParentSources.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
