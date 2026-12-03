import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AmendmentDetailSchema,
  AmendmentSearchItemSearchResultSchema,
  BillPublicationListSchema,
  BillSchema,
  BillSortOrderSchema,
  BillStageDetailsSchema,
  BillStagePublicationListSchema,
  BillStageSittingSearchResultSchema,
  BillSummarySearchResultSchema,
  BillTypeCategorySchema,
  BillTypeSearchResultSchema,
  DecisionSchema,
  HouseSchema,
  NewsArticlesSummarySearchResultSchema,
  OriginatingHouseSchema,
  PublicationDocumentSchema,
  PublicationTypeSearchResultSchema,
  StageReferenceSearchResultSchema,
  StageSummarySearchResultSchema,
} from '../components'

export const getApiV1BillTypes = os
  .route({
    method: 'GET',
    path: '/api/v1/BillTypes',
    tags: ['BillTypes'],
    summary: 'Returns a list of Bill types.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Category: BillTypeCategorySchema.exactOptional(),
      Skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      Take: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(BillTypeSearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Bills = os
  .route({
    method: 'GET',
    path: '/api/v1/Bills',
    tags: ['Bills'],
    summary: 'Returns a list of Bills.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      SearchTerm: z.string().exactOptional(),
      Session: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      CurrentHouse: HouseSchema.exactOptional(),
      OriginatingHouse: OriginatingHouseSchema.exactOptional(),
      MemberId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      DepartmentId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      BillStage: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            ),
          ),
        )
        .exactOptional(),
      BillStagesExcluded: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            ),
          ),
        )
        .exactOptional(),
      IsDefeated: z.stringbool().exactOptional(),
      IsWithdrawn: z.stringbool().exactOptional(),
      BillType: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            ),
          ),
        )
        .exactOptional(),
      SortOrder: BillSortOrderSchema.exactOptional(),
      BillIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            ),
          ),
        )
        .exactOptional(),
      Skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      Take: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(BillSummarySearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BillsBillId = os
  .route({
    method: 'GET',
    path: '/api/v1/Bills/{billId}',
    tags: ['Bills'],
    summary: 'Return a Bill.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      billId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(BillSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BillsBillIdNewsArticles = os
  .route({
    method: 'GET',
    path: '/api/v1/Bills/{billId}/NewsArticles',
    tags: ['BillNews'],
    summary: 'Returns a list of news articles for a Bill.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      billId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      Skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      Take: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(NewsArticlesSummarySearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BillsBillIdPublications = os
  .route({
    method: 'GET',
    path: '/api/v1/Bills/{billId}/Publications',
    tags: ['Publications'],
    summary: 'Return a list of Bill publications.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      billId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(BillPublicationListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BillsBillIdStages = os
  .route({
    method: 'GET',
    path: '/api/v1/Bills/{billId}/Stages',
    tags: ['Bills'],
    summary: 'Returns all Bill stages.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      billId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      Skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      Take: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(StageSummarySearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BillsBillIdStagesBillStageId = os
  .route({
    method: 'GET',
    path: '/api/v1/Bills/{billId}/Stages/{billStageId}',
    tags: ['Bills'],
    summary: 'Returns a Bill stage.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      billId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      billStageId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(BillStageDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BillsBillIdStagesBillStageIdAmendments = os
  .route({
    method: 'GET',
    path: '/api/v1/Bills/{billId}/Stages/{billStageId}/Amendments',
    tags: ['Amendments'],
    summary: 'Returns a list of amendments.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      billId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      billStageId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      SearchTerm: z.string().exactOptional(),
      Decision: DecisionSchema.exactOptional(),
      MemberId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      Skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      Take: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(AmendmentSearchItemSearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BillsBillIdStagesBillStageIdAmendmentsAmendmentId = os
  .route({
    method: 'GET',
    path: '/api/v1/Bills/{billId}/Stages/{billStageId}/Amendments/{amendmentId}',
    tags: ['Amendments'],
    summary: 'Returns an amendment.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      billId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      billStageId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      amendmentId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(AmendmentDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BillsBillIdStagesStageIdPublications = os
  .route({
    method: 'GET',
    path: '/api/v1/Bills/{billId}/Stages/{stageId}/Publications',
    tags: ['Publications'],
    summary: 'Return a list of Bill stage publications.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      billId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      stageId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(BillStagePublicationListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1PublicationTypes = os
  .route({
    method: 'GET',
    path: '/api/v1/PublicationTypes',
    tags: ['PublicationTypes'],
    summary: 'Returns a list of publication types.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      Take: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(PublicationTypeSearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1PublicationsPublicationIdDocumentsDocumentId = os
  .route({
    method: 'GET',
    path: '/api/v1/Publications/{publicationId}/Documents/{documentId}',
    tags: ['Documents'],
    summary: 'Return information on a document.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      publicationId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      documentId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(PublicationDocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1PublicationsPublicationIdDocumentsDocumentIdDownload = os
  .route({
    method: 'GET',
    path: '/api/v1/Publications/{publicationId}/Documents/{documentId}/Download',
    tags: ['Documents'],
    summary: 'Return a document.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      publicationId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      documentId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1RssBillsIdRss = os
  .route({
    method: 'GET',
    path: '/api/v1/Rss/Bills/{id}.rss',
    tags: ['Rss'],
    summary: 'Returns an Rss feed of a certain Bill.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1RssAllbillsRss = os
  .route({
    method: 'GET',
    path: '/api/v1/Rss/allbills.rss',
    tags: ['Rss'],
    summary: 'Returns an Rss feed of all Bills.',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1RssPrivatebillsRss = os
  .route({
    method: 'GET',
    path: '/api/v1/Rss/privatebills.rss',
    tags: ['Rss'],
    summary: 'Returns an Rss feed of private Bills.',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1RssPublicbillsRss = os
  .route({
    method: 'GET',
    path: '/api/v1/Rss/publicbills.rss',
    tags: ['Rss'],
    summary: 'Returns an Rss feed of public Bills.',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Sittings = os
  .route({
    method: 'GET',
    path: '/api/v1/Sittings',
    tags: ['Sittings'],
    summary: 'Returns a list of Sittings.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      House: HouseSchema.exactOptional(),
      DateFrom: z.iso.datetime({ offset: true }).exactOptional(),
      DateTo: z.iso.datetime({ offset: true }).exactOptional(),
      Skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      Take: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(BillStageSittingSearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Stages = os
  .route({
    method: 'GET',
    path: '/api/v1/Stages',
    tags: ['Stages'],
    summary: 'Returns a list of Bill stages.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      Take: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(StageReferenceSearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
