import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BatchScrapeResponseObjSchema,
  BatchScrapeStatusResponseObjSchema,
  CrawlErrorsResponseObjSchema,
  ScrapeOptionsSchema,
} from '../components'

const t = initTRPC.create()

export const batchRouter = t.router({
  postBatchScrape: t.procedure
    .input(
      z.intersection(
        z.intersection(
          z.object({
            urls: z.array(z.url().meta({ description: 'The URL to scrape' })),
            webhook: z
              .object({
                url: z
                  .string()
                  .meta({
                    description:
                      'The URL to send the webhook to. This will trigger for batch scrape started (batch_scrape.started), every page scraped (batch_scrape.page) and when the batch scrape is completed (batch_scrape.completed or batch_scrape.failed). The response will be the same as the `/scrape` endpoint.',
                  }),
                headers: z
                  .record(z.string(), z.string())
                  .meta({ description: 'Headers to send to the webhook URL.' })
                  .exactOptional(),
                metadata: z
                  .any()
                  .meta({
                    description:
                      'Custom metadata that will be included in all webhook payloads for this crawl',
                  })
                  .exactOptional(),
                events: z
                  .array(z.enum(['completed', 'page', 'failed', 'started']))
                  .meta({
                    description:
                      'Type of events that should be sent to the webhook URL. (default: all)',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'A webhook specification object.' })
              .exactOptional(),
            maxConcurrency: z
              .int()
              .meta({
                description:
                  "Maximum number of concurrent scrapes. This parameter allows you to set a concurrency limit for this batch scrape. If not specified, the batch scrape adheres to your team's concurrency limit.",
              })
              .exactOptional(),
            ignoreInvalidURLs: z
              .boolean()
              .default(true)
              .meta({
                description:
                  'If invalid URLs are specified in the urls array, they will be ignored. Instead of them failing the entire request, a batch scrape using the remaining valid URLs will be created, and the invalid URLs will be returned in the invalidURLs field of the response.',
              })
              .exactOptional(),
          }),
          ScrapeOptionsSchema,
        ),
        z.object({
          zeroDataRetention: z
            .boolean()
            .default(false)
            .meta({
              description:
                'If true, this will enable zero data retention for this batch scrape. To enable this feature, please contact help@firecrawl.dev',
            })
            .exactOptional(),
        }),
      ),
    )
    .output(BatchScrapeResponseObjSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBatchScrapeId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(BatchScrapeStatusResponseObjSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBatchScrapeId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(
      z.object({
        status: z
          .literal('cancelled')
          .meta({ examples: ['cancelled'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBatchScrapeIdErrors: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(CrawlErrorsResponseObjSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
