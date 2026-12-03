import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DocServiceDocumentLinkSchema, PaginationMetaSchema } from '../components'

const t = initTRPC.create()

export const documentLinksRouter = t.router({
  getDocumentLinks: t.procedure
    .input(
      z.object({
        'page[number]': z.int().min(1).default(1).exactOptional(),
        'page[size]': z.int().min(1).max(250).default(20).exactOptional(),
        'filter[document_id]': z
          .uuid()
          .meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] })
          .exactOptional(),
        'filter[linked_record_type]': z
          .string()
          .meta({ examples: ['porting_order'] })
          .exactOptional(),
        'filter[linked_resource_id]': z
          .uuid()
          .meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(DocServiceDocumentLinkSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
