import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AdminCreateCorpusRequestSchema,
  AdminCreateCorpusResponseSchema,
  AdminDeleteCorpusRequestSchema,
  AdminDeleteCorpusResponseSchema,
  AdminListCorporaRequestSchema,
  AdminListCorporaResponseSchema,
  AdminResetCorpusRequestSchema,
  AdminResetCorpusResponseSchema,
  GooglerpcStatusSchema,
  ServingBatchQueryRequestSchema,
  ServingBatchQueryResponseSchema,
  ServingResponseSetSchema,
  VectaraDeleteDocumentRequestSchema,
  VectaraDeleteDocumentResponseSchema,
  VectaraIndexDocumentRequestSchema,
  VectaraIndexDocumentResponseSchema,
} from '../components'

export const postV1CreateCorpus = os
  .route({
    method: 'POST',
    path: '/v1/create-corpus',
    tags: ['AdminService'],
    description: 'Create Corpus',
    successDescription: 'A successful response.',
  })
  .input(AdminCreateCorpusRequestSchema)
  .output(AdminCreateCorpusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DeleteCorpus = os
  .route({
    method: 'POST',
    path: '/v1/delete-corpus',
    tags: ['AdminService'],
    description: 'Delete Corpus',
    successDescription: 'A successful response.',
  })
  .input(AdminDeleteCorpusRequestSchema)
  .output(AdminDeleteCorpusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DeleteDoc = os
  .route({
    method: 'POST',
    path: '/v1/delete-doc',
    tags: ['IndexService'],
    description: 'Delete',
    successDescription: 'A successful response.',
  })
  .input(VectaraDeleteDocumentRequestSchema)
  .output(VectaraDeleteDocumentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Index = os
  .route({
    method: 'POST',
    path: '/v1/index',
    tags: ['IndexService'],
    description: 'Index',
    successDescription: 'A successful response.',
  })
  .input(VectaraIndexDocumentRequestSchema)
  .output(VectaraIndexDocumentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ListCorpora = os
  .route({
    method: 'POST',
    path: '/v1/list-corpora',
    tags: ['AdminService'],
    description: 'List Corpora',
    successDescription: 'A successful response.',
  })
  .input(AdminListCorporaRequestSchema)
  .output(AdminListCorporaResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Query = os
  .route({
    method: 'POST',
    path: '/v1/query',
    tags: ['QueryService'],
    description: 'Query',
    successDescription: 'A successful response.',
  })
  .input(ServingBatchQueryRequestSchema)
  .output(ServingBatchQueryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ResetCorpus = os
  .route({
    method: 'POST',
    path: '/v1/reset-corpus',
    tags: ['AdminService'],
    description: 'Reset Corpus',
    successDescription: 'A successful response.',
  })
  .input(AdminResetCorpusRequestSchema)
  .output(AdminResetCorpusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1StreamQuery = os
  .route({
    method: 'POST',
    path: '/v1/stream-query',
    tags: ['QueryService'],
    description: 'Stream Query',
    successDescription: 'A successful response.(streaming responses)',
  })
  .input(ServingBatchQueryRequestSchema)
  .output(
    z.object({
      error: GooglerpcStatusSchema.exactOptional(),
      result: ServingResponseSetSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Upload = os
  .route({
    method: 'POST',
    path: '/v1/upload',
    tags: ['IndexService'],
    description: 'File Upload',
    successDescription: 'A successful response',
  })
  .input(
    z.object({
      c: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      o: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      d: z.stringbool().exactOptional(),
    }),
  )
  .output(
    z.object({
      response: z
        .object({
          quotaConsumed: z
            .object({
              numChars: z
                .string()
                .meta({
                  description: 'The number of characters Vectara indexed from the file uploaded.',
                })
                .exactOptional(),
              numMetadataChars: z
                .string()
                .meta({
                  description:
                    'The number of metadata characters Vectara indexed from the file uploaded.',
                })
                .exactOptional(),
            })
            .exactOptional(),
          status: z.object({}).exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
