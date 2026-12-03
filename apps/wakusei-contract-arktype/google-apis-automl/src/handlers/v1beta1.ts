import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1beta1Name = os.getV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1beta1Name = os.deleteV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1beta1Name = os.patchV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1NameLocations = os.getV1beta1NameLocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1NameOperations = os.getV1beta1NameOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1NameBatchPredict = os.postV1beta1NameBatchPredict.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1NameCancel = os.postV1beta1NameCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1NameDeploy = os.postV1beta1NameDeploy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1NameExport = os.postV1beta1NameExport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1NameExportData = os.postV1beta1NameExportData.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1NameExportEvaluatedExamples =
  os.postV1beta1NameExportEvaluatedExamples.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1NameImportData = os.postV1beta1NameImportData.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1NamePredict = os.postV1beta1NamePredict.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1NameUndeploy = os.postV1beta1NameUndeploy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1NameWait = os.postV1beta1NameWait.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1ParentColumnSpecs = os.getV1beta1ParentColumnSpecs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1beta1ParentDatasets = os.getV1beta1ParentDatasets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1ParentDatasets = os.postV1beta1ParentDatasets.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1beta1ParentModelEvaluations = os.getV1beta1ParentModelEvaluations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1beta1ParentModels = os.getV1beta1ParentModels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1ParentModels = os.postV1beta1ParentModels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1ParentTableSpecs = os.getV1beta1ParentTableSpecs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1beta1ResourceGetIamPolicy = os.getV1beta1ResourceGetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1ResourceSetIamPolicy = os.postV1beta1ResourceSetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1ResourceTestIamPermissions =
  os.postV1beta1ResourceTestIamPermissions.handler(async ({ input }) => { throw new Error('Not implemented') })
