import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ExtractResponseSchema,
  ExtractStatusResponseSchema,
  ScrapeOptionsSchema,
  ThreatProtectionOverrideSchema,
} from '../components'

const t = initTRPC.create()

export const extractRouter = t.router({
  postExtract: t.procedure
    .input(
      z.object({
        urls: z.array(
          z
            .url()
            .meta({ description: 'The URLs to extract data from. URLs should be in glob format.' }),
        ),
        prompt: z
          .string()
          .meta({ description: 'Prompt to guide the extraction process' })
          .exactOptional(),
        schema: z
          .object({})
          .meta({
            description:
              'Schema to define the structure of the extracted data. Must conform to [JSON Schema](https://json-schema.org/).',
          })
          .exactOptional(),
        enableWebSearch: z
          .boolean()
          .default(false)
          .meta({
            description: 'When true, the extraction will use web search to find additional data',
          })
          .exactOptional(),
        ignoreSitemap: z
          .boolean()
          .default(false)
          .meta({
            description: 'When true, sitemap.xml files will be ignored during website scanning',
          })
          .exactOptional(),
        includeSubdomains: z
          .boolean()
          .default(true)
          .meta({ description: 'When true, subdomains of the provided URLs will also be scanned' })
          .exactOptional(),
        showSources: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When true, the sources used to extract the data will be included in the response as `sources` key',
          })
          .exactOptional(),
        scrapeOptions: ScrapeOptionsSchema.exactOptional(),
        ignoreInvalidURLs: z
          .boolean()
          .default(true)
          .meta({
            description:
              'If invalid URLs are specified in the urls array, they will be ignored. Instead of them failing the entire request, an extract using the remaining valid URLs will be performed, and the invalid URLs will be returned in the invalidURLs field of the response.',
          })
          .exactOptional(),
        threatProtection: ThreatProtectionOverrideSchema.exactOptional(),
      }),
    )
    .output(ExtractResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtractId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(ExtractStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
