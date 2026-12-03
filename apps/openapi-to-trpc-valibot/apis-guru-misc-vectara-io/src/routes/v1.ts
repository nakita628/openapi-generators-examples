import { initTRPC, TRPCError } from '@trpc/server'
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
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1CreateCorpus: t.procedure
    .input(AdminCreateCorpusRequestSchema)
    .output(AdminCreateCorpusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DeleteCorpus: t.procedure
    .input(AdminDeleteCorpusRequestSchema)
    .output(AdminDeleteCorpusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DeleteDoc: t.procedure
    .input(VectaraDeleteDocumentRequestSchema)
    .output(VectaraDeleteDocumentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Index: t.procedure
    .input(VectaraIndexDocumentRequestSchema)
    .output(VectaraIndexDocumentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ListCorpora: t.procedure
    .input(AdminListCorporaRequestSchema)
    .output(AdminListCorporaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Query: t.procedure
    .input(ServingBatchQueryRequestSchema)
    .output(ServingBatchQueryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ResetCorpus: t.procedure
    .input(AdminResetCorpusRequestSchema)
    .output(AdminResetCorpusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StreamQuery: t.procedure
    .input(ServingBatchQueryRequestSchema)
    .output(v.partial(v.object({ error: GooglerpcStatusSchema, result: ServingResponseSetSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Upload: t.procedure
    .input(
      v.object({
        c: v.pipe(v.number(), v.integer()),
        o: v.pipe(v.number(), v.integer()),
        d: v.optional(v.boolean()),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
