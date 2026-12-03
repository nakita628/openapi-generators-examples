import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ContentRouter = t.router({
  getContentGetContentByIdIdLocale: t.procedure
    .input(
      z.object({
        head: z.boolean().exactOptional(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        locale: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContentGetContentByTagAndTypeTagTypeLocale: t.procedure
    .input(
      z.object({
        head: z.boolean().exactOptional(),
        locale: z.string(),
        tag: z.string(),
        type: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContentGetContentTypeType: t.procedure.input(z.object({ type: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getContentRssNewsArticlesPageToken: t.procedure
    .input(
      z.object({
        categoryfilter: z.string().exactOptional(),
        includebody: z.boolean().exactOptional(),
        pageToken: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContentSearchLocale: t.procedure
    .input(
      z.object({
        ctype: z.string().exactOptional(),
        currentpage: z.int32().exactOptional(),
        head: z.boolean().exactOptional(),
        locale: z.string(),
        searchtext: z.string().exactOptional(),
        source: z.string().exactOptional(),
        tag: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContentSearchContentByTagAndTypeTagTypeLocale: t.procedure
    .input(
      z.object({
        currentpage: z.int32().exactOptional(),
        head: z.boolean().exactOptional(),
        itemsperpage: z.int32().exactOptional(),
        locale: z.string(),
        tag: z.string(),
        type: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContentSearchHelpArticlesSearchtextSize: t.procedure
    .input(z.object({ searchtext: z.string(), size: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
