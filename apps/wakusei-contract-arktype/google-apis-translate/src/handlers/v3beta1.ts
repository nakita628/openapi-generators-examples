import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV3beta1Name = os.getV3beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV3beta1Name = os.deleteV3beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3beta1NameLocations = os.getV3beta1NameLocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3beta1NameOperations = os.getV3beta1NameOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV3beta1NameCancel = os.postV3beta1NameCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV3beta1NameWait = os.postV3beta1NameWait.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3beta1ParentGlossaries = os.getV3beta1ParentGlossaries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV3beta1ParentGlossaries = os.postV3beta1ParentGlossaries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV3beta1ParentSupportedLanguages = os.getV3beta1ParentSupportedLanguages.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV3beta1ParentBatchTranslateDocument =
  os.postV3beta1ParentBatchTranslateDocument.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV3beta1ParentBatchTranslateText = os.postV3beta1ParentBatchTranslateText.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV3beta1ParentDetectLanguage = os.postV3beta1ParentDetectLanguage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV3beta1ParentTranslateDocument = os.postV3beta1ParentTranslateDocument.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV3beta1ParentTranslateText = os.postV3beta1ParentTranslateText.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
