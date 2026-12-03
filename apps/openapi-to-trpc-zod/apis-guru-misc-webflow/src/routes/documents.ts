import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DocumentSchema,
  DocumentsSchema,
  EmptySchema,
  GroundTruthListSchema,
  PostDocumentsSchema,
} from '../components'

const t = initTRPC.create()

export const documentsRouter = t.router({
  getDocuments: t.procedure
    .input(
      z.object({
        datasetId: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        order: z.string().exactOptional(),
        documentId: z.string().exactOptional(),
        consentId: z.string().exactOptional(),
        maxResults: z.string().exactOptional(),
        sortBy: z.string().exactOptional(),
      }),
    )
    .output(DocumentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocuments: t.procedure
    .input(PostDocumentsSchema)
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDocuments: t.procedure
    .input(
      z.object({
        consentId: z.string().exactOptional(),
        datasetId: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        maxResults: z.string().exactOptional(),
      }),
    )
    .output(DocumentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsDocuments: t.procedure
    .input(EmptySchema)
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsDocumentId: t.procedure
    .input(z.object({ documentId: z.string() }))
    .output(DocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDocumentsDocumentId: t.procedure
    .input(z.object({ documentId: z.string() }))
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsDocumentsDocumentId: t.procedure
    .input(z.object({ documentId: z.string(), body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDocumentsDocumentId: t.procedure
    .input(
      z.object({
        documentId: z.string(),
        datasetId: z
          .string()
          .regex(/^las:dataset:[a-f0-9]{32}$/)
          .exactOptional(),
        description: z.string().max(4096).nullable().exactOptional(),
        groundTruth: z
          .array(
            z.strictObject({
              label: z
                .string()
                .regex(/^[0-9A-Za-z-_]+$/)
                .min(1)
                .max(36),
              value: z.union([
                z.string().min(0).max(512).nullable(),
                z.boolean().nullable(),
                z.number().nullable(),
                GroundTruthListSchema.nullable(),
              ]),
            }),
          )
          .nullable()
          .exactOptional(),
        metadata: z.object({}).exactOptional(),
        name: z.string().max(4096).nullable().exactOptional(),
        retentionInDays: z.int().min(1).exactOptional(),
      }),
    )
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
