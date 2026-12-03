import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApiV1BillTypes = os.getApiV1BillTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1Bills = os.getApiV1Bills.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1BillsBillId = os.getApiV1BillsBillId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1BillsBillIdNewsArticles = os.getApiV1BillsBillIdNewsArticles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1BillsBillIdPublications = os.getApiV1BillsBillIdPublications.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1BillsBillIdStages = os.getApiV1BillsBillIdStages.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1BillsBillIdStagesBillStageId = os.getApiV1BillsBillIdStagesBillStageId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1BillsBillIdStagesBillStageIdAmendments =
  os.getApiV1BillsBillIdStagesBillStageIdAmendments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1BillsBillIdStagesBillStageIdAmendmentsAmendmentId =
  os.getApiV1BillsBillIdStagesBillStageIdAmendmentsAmendmentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1BillsBillIdStagesStageIdPublications =
  os.getApiV1BillsBillIdStagesStageIdPublications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1PublicationTypes = os.getApiV1PublicationTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1PublicationsPublicationIdDocumentsDocumentId =
  os.getApiV1PublicationsPublicationIdDocumentsDocumentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1PublicationsPublicationIdDocumentsDocumentIdDownload =
  os.getApiV1PublicationsPublicationIdDocumentsDocumentIdDownload.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1RssBillsIdRss = os.getApiV1RssBillsIdRss.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1RssAllbillsRss = os.getApiV1RssAllbillsRss.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1RssPrivatebillsRss = os.getApiV1RssPrivatebillsRss.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1RssPublicbillsRss = os.getApiV1RssPublicbillsRss.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1Sittings = os.getApiV1Sittings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1Stages = os.getApiV1Stages.handler(async ({ input }) => { throw new Error('Not implemented') })
