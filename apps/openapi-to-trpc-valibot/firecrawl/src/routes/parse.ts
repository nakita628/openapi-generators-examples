import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ScrapeResponseSchema } from '../components'

const t = initTRPC.create()

export const parseRouter = t.router({
  postParse: t.procedure.output(ScrapeResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getParseFormats: t.procedure
    .output(
      v.partial(
        v.object({
          success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          data: v.partial(
            v.object({
              formats: v.array(
                v.partial(
                  v.object({
                    format: v.pipe(
                      v.string(),
                      v.description(
                        'Short name of the format, the canonical extension without the dot.',
                      ),
                      v.metadata({ examples: ['docx'] }),
                    ),
                    kind: v.pipe(
                      v.picklist(['document', 'image']),
                      v.description(
                        "Whether the format is parsed as a document or OCR'd as an image.",
                      ),
                      v.metadata({ examples: ['document'] }),
                    ),
                    extensions: v.pipe(
                      v.array(v.string()),
                      v.description('File extensions accepted for this format, canonical first.'),
                      v.metadata({ examples: [['.docx']] }),
                    ),
                    mimeTypes: v.pipe(
                      v.array(v.string()),
                      v.description('MIME types accepted for this format.'),
                      v.metadata({
                        examples: [
                          [
                            'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
                          ],
                        ],
                      }),
                    ),
                    available: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether `/parse` accepts this format for your requests right now. Always `true` for documents; image formats are `false` where image OCR is not enabled.',
                      ),
                      v.metadata({ examples: [true] }),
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
