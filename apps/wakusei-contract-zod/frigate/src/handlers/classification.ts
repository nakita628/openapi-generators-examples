import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getClassificationNameDataset = os.getClassificationNameDataset.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getClassificationAttributes = os.getClassificationAttributes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getClassificationNameTrain = os.getClassificationNameTrain.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postClassificationNameTrain = os.postClassificationNameTrain.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postClassificationNameDatasetCategoryDelete =
  os.postClassificationNameDatasetCategoryDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postClassificationNameDatasetCategoryReclassify =
  os.postClassificationNameDatasetCategoryReclassify.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putClassificationNameDatasetOldCategoryRename =
  os.putClassificationNameDatasetOldCategoryRename.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postClassificationNameDatasetCategorize =
  os.postClassificationNameDatasetCategorize.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postClassificationNameDatasetCategoryCreate =
  os.postClassificationNameDatasetCategoryCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postClassificationNameTrainDelete = os.postClassificationNameTrainDelete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postClassificationGenerateExamplesState =
  os.postClassificationGenerateExamplesState.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postClassificationGenerateExamplesObject =
  os.postClassificationGenerateExamplesObject.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteClassificationName = os.deleteClassificationName.handler(async ({ input }) => { throw new Error('Not implemented') })
