import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DocServiceDocumentLinkSchema, PaginationMetaSchema } from '../components'

const t = initTRPC.create()

export const documentLinksRouter = t.router({
  getDocumentLinks: t.procedure
    .input(
      v.object({
        'page[number]': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        'page[size]': v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          20,
        ),
        'filter[document_id]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
          ),
        ),
        'filter[linked_record_type]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['porting_order'] })),
        ),
        'filter[linked_resource_id]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({ data: v.array(DocServiceDocumentLinkSchema), meta: PaginationMetaSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
