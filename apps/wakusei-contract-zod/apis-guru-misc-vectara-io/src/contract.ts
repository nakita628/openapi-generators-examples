import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  postV1CreateCorpus: oc
    .route({
      method: 'POST',
      path: '/v1/create-corpus',
      tags: ['AdminService'],
      description: 'Create Corpus',
      successDescription: 'A successful response.',
    })
    .input(AdminCreateCorpusRequestSchema)
    .output(AdminCreateCorpusResponseSchema),
  postV1DeleteCorpus: oc
    .route({
      method: 'POST',
      path: '/v1/delete-corpus',
      tags: ['AdminService'],
      description: 'Delete Corpus',
      successDescription: 'A successful response.',
    })
    .input(AdminDeleteCorpusRequestSchema)
    .output(AdminDeleteCorpusResponseSchema),
  postV1DeleteDoc: oc
    .route({
      method: 'POST',
      path: '/v1/delete-doc',
      tags: ['IndexService'],
      description: 'Delete',
      successDescription: 'A successful response.',
    })
    .input(VectaraDeleteDocumentRequestSchema)
    .output(VectaraDeleteDocumentResponseSchema),
  postV1Index: oc
    .route({
      method: 'POST',
      path: '/v1/index',
      tags: ['IndexService'],
      description: 'Index',
      successDescription: 'A successful response.',
    })
    .input(VectaraIndexDocumentRequestSchema)
    .output(VectaraIndexDocumentResponseSchema),
  postV1ListCorpora: oc
    .route({
      method: 'POST',
      path: '/v1/list-corpora',
      tags: ['AdminService'],
      description: 'List Corpora',
      successDescription: 'A successful response.',
    })
    .input(AdminListCorporaRequestSchema)
    .output(AdminListCorporaResponseSchema),
  postV1Query: oc
    .route({
      method: 'POST',
      path: '/v1/query',
      tags: ['QueryService'],
      description: 'Query',
      successDescription: 'A successful response.',
    })
    .input(ServingBatchQueryRequestSchema)
    .output(ServingBatchQueryResponseSchema),
  postV1ResetCorpus: oc
    .route({
      method: 'POST',
      path: '/v1/reset-corpus',
      tags: ['AdminService'],
      description: 'Reset Corpus',
      successDescription: 'A successful response.',
    })
    .input(AdminResetCorpusRequestSchema)
    .output(AdminResetCorpusResponseSchema),
  postV1StreamQuery: oc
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
    ),
  postV1Upload: oc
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
    ),
}
