import { initTRPC, TRPCError } from '@trpc/server'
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
    .output(
      z.object({
        error: GooglerpcStatusSchema.exactOptional(),
        result: ServingResponseSetSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Upload: t.procedure
    .input(z.object({ c: z.int(), o: z.int(), d: z.boolean().exactOptional() }))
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
