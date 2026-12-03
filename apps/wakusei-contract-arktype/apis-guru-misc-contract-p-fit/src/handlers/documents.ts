import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postDocuments = os.postDocuments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDocumentsCustomOutput = os.postDocumentsCustomOutput.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postDocumentsEnrich = os.postDocumentsEnrich.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDocumentsFileQueryDataType = os.postDocumentsFileQueryDataType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postDocumentsQueryQueryType = os.postDocumentsQueryQueryType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDocumentsDocumentId = os.getDocumentsDocumentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDocumentsDocumentId = os.deleteDocumentsDocumentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postDocumentsDocumentIdCompareVersions =
  os.postDocumentsDocumentIdCompareVersions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDocumentsDocumentIdCustomOutput = os.getDocumentsDocumentIdCustomOutput.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postDocumentsDocumentIdFeedback = os.postDocumentsDocumentIdFeedback.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDocumentsDocumentIdLastVersion = os.getDocumentsDocumentIdLastVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDocumentsDocumentIdOriginalFile = os.getDocumentsDocumentIdOriginalFile.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDocumentsDocumentIdPagePageRange = os.getDocumentsDocumentIdPagePageRange.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDocumentsDocumentIdPageThumbnailPageRange =
  os.getDocumentsDocumentIdPageThumbnailPageRange.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDocumentsDocumentIdProcessTableAnnotation =
  os.postDocumentsDocumentIdProcessTableAnnotation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDocumentsDocumentIdReprocess = os.postDocumentsDocumentIdReprocess.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDocumentsDocumentIdReversePageRange =
  os.getDocumentsDocumentIdReversePageRange.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDocumentsDocumentIdStatusData = os.postDocumentsDocumentIdStatusData.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDocumentsDocumentIdText = os.getDocumentsDocumentIdText.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDocumentsDocumentIdWorkflow = os.getDocumentsDocumentIdWorkflow.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postDocumentsInboxId = os.postDocumentsInboxId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchDocumentsInboxIdCopyInbox = os.patchDocumentsInboxIdCopyInbox.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchDocumentsInboxIdMoveInbox = os.patchDocumentsInboxIdMoveInbox.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
