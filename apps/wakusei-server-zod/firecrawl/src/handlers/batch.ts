import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BatchScrapeResponseObjSchema,
  BatchScrapeStatusResponseObjSchema,
  CrawlErrorsResponseObjSchema,
  ScrapeOptionsSchema,
} from '../components'

export const postBatchScrape = os
  .route({
    method: 'POST',
    path: '/batch/scrape',
    tags: ['Scraping'],
    summary: 'Scrape multiple URLs and optionally extract information using an LLM',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBatchScrapeId = os
  .route({
    method: 'GET',
    path: '/batch/scrape/{id}',
    tags: ['Scraping'],
    summary: 'Get the status of a batch scrape job',
    successDescription: 'Successful response',
  })
  .input(z.object({ id: z.uuid() }))
  .output(BatchScrapeStatusResponseObjSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBatchScrapeId = os
  .route({
    method: 'DELETE',
    path: '/batch/scrape/{id}',
    tags: ['Scraping'],
    summary: 'Cancel a batch scrape job',
    successDescription: 'Successful cancellation',
  })
  .input(z.object({ id: z.uuid() }))
  .output(
    z.object({
      status: z
        .literal('cancelled')
        .meta({ examples: ['cancelled'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBatchScrapeIdErrors = os
  .route({
    method: 'GET',
    path: '/batch/scrape/{id}/errors',
    tags: ['Scraping'],
    summary: 'Get the errors of a batch scrape job',
    successDescription: 'Successful response',
  })
  .input(z.object({ id: z.uuid() }))
  .output(CrawlErrorsResponseObjSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
