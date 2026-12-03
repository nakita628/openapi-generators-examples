import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AttachmentSchema } from '../components'

const t = initTRPC.create()

export const attachmentsCreateFromUrlRouter = t.router({
  postAttachmentsCreateFromUrl: t.procedure
    .input(
      v.object({
        url: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description('The remote URL to fetch the file from.'),
        ),
        documentId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Identifier for the associated document, if any.'),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('An optional client-generated identifier for the attachment.'),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: AttachmentSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
