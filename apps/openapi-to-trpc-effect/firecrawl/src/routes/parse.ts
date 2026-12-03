import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ScrapeResponseSchema } from '../components'

const t = initTRPC.create()

export const parseRouter = t.router({
  postParse: t.procedure.output(Schema.toStandardSchemaV1(ScrapeResponseSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getParseFormats: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          data: Schema.optionalKey(
            Schema.Struct({
              formats: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    format: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Short name of the format, the canonical extension without the dot.',
                        jsonSchemaExamples: ['docx'],
                      }),
                    ),
                    kind: Schema.optionalKey(
                      Schema.Literals(['document', 'image']).annotate({
                        description:
                          "Whether the format is parsed as a document or OCR'd as an image.",
                        jsonSchemaExamples: ['document'],
                      }),
                    ),
                    extensions: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'File extensions accepted for this format, canonical first.',
                        jsonSchemaExamples: [['.docx']],
                      }),
                    ),
                    mimeTypes: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'MIME types accepted for this format.',
                        jsonSchemaExamples: [
                          [
                            'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
                          ],
                        ],
                      }),
                    ),
                    available: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Whether `/parse` accepts this format for your requests right now. Always `true` for documents; image formats are `false` where image OCR is not enabled.',
                        jsonSchemaExamples: [true],
                      }),
                    ),
                  }),
                ),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
