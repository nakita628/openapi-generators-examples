import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.partial(v.object({ error: GooglerpcStatusSchema, result: ServingResponseSetSchema })),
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
      v.object({
        c: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        o: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        d: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          response: v.partial(
            v.object({
              quotaConsumed: v.partial(
                v.object({
                  numChars: v.pipe(
                    v.string(),
                    v.description(
                      'The number of characters Vectara indexed from the file uploaded.',
                    ),
                  ),
                  numMetadataChars: v.pipe(
                    v.string(),
                    v.description(
                      'The number of metadata characters Vectara indexed from the file uploaded.',
                    ),
                  ),
                }),
              ),
              status: v.object({}),
            }),
          ),
        }),
      ),
    ),
}
