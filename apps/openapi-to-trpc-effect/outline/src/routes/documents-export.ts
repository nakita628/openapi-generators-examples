import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const documentsExportRouter = t.router({
  postDocumentsExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            description:
              'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          }),
          paperSize: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Paper size for PDF export (e.g., "A4", "Letter")',
            }),
          ),
          signedUrls: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'How long signed URLs should remain valid for attachment links (in seconds)',
            }),
          ),
          includeChildDocuments: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Whether to include child documents in the export. Using this option will always return a zip file.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.String.annotate({ description: 'The document content in Markdown formatting' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
