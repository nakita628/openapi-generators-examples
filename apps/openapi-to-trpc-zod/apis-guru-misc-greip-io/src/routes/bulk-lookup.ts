import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const BulkLookupRouter = t.router({
  getBulkLookup: t.procedure
    .input(
      z.object({
        key: z
          .string()
          .meta({
            examples: ['2517bc4fc3f790e8f09bc808bb63b899'],
            externalDocs: {
              description: 'Greip API - Authentication',
              url: 'https://docs.greip.io/get-started/authentication',
            },
          }),
        ips: z
          .string()
          .meta({
            examples: ['1.1.1.1,2.2.2.2'],
            externalDocs: {
              description: 'Greip API - Bulk Lookup',
              url: 'https://docs.greip.io/methods/bulk-lookup',
            },
          }),
        params: z
          .string()
          .meta({
            examples: ['currency'],
            externalDocs: {
              description: 'Greip API - Custom Modules Response',
              url: 'https://docs.greip.io/options/custom-modules-response',
            },
          })
          .exactOptional(),
        lang: z
          .string()
          .meta({
            examples: ['AR'],
            externalDocs: {
              description: 'Greip API - Localization',
              url: 'https://docs.greip.io/options/localization',
            },
          })
          .exactOptional(),
        format: z
          .string()
          .meta({
            examples: ['XML'],
            externalDocs: {
              description: 'Greip API - Response Format',
              url: 'https://docs.greip.io/options/response-format',
            },
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
