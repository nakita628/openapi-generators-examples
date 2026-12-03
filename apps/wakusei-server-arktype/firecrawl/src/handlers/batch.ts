import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type(
      type(
        type({
          urls: type(type('string.url').describe('The URL to scrape')).array(),
          'webhook?': type({
            url: type('string').describe(
              'The URL to send the webhook to. This will trigger for batch scrape started (batch_scrape.started), every page scraped (batch_scrape.page) and when the batch scrape is completed (batch_scrape.completed or batch_scrape.failed). The response will be the same as the `/scrape` endpoint.',
            ),
            'headers?': type({ '[string]': 'string' }).describe(
              'Headers to send to the webhook URL.',
            ),
            'metadata?': type('unknown').describe(
              'Custom metadata that will be included in all webhook payloads for this crawl',
            ),
            'events?': type("'completed' | 'page' | 'failed' | 'started'")
              .array()
              .describe('Type of events that should be sent to the webhook URL. (default: all)'),
          }).describe('A webhook specification object.'),
          'maxConcurrency?': type('number.integer').describe(
            "Maximum number of concurrent scrapes. This parameter allows you to set a concurrency limit for this batch scrape. If not specified, the batch scrape adheres to your team's concurrency limit.",
          ),
          'ignoreInvalidURLs?': type('boolean').describe(
            'If invalid URLs are specified in the urls array, they will be ignored. Instead of them failing the entire request, a batch scrape using the remaining valid URLs will be created, and the invalid URLs will be returned in the invalidURLs field of the response.',
          ),
        }),
      ).and(ScrapeOptionsSchema),
    ).and(
      type({
        'zeroDataRetention?': type('boolean').describe(
          'If true, this will enable zero data retention for this batch scrape. To enable this feature, please contact help@firecrawl.dev',
        ),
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
  .input(type({ id: type('string.uuid') }))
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
  .input(type({ id: type('string.uuid') }))
  .output(type({ 'status?': "'cancelled'" }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBatchScrapeIdErrors = os
  .route({
    method: 'GET',
    path: '/batch/scrape/{id}/errors',
    tags: ['Scraping'],
    summary: 'Get the errors of a batch scrape job',
    successDescription: 'Successful response',
  })
  .input(type({ id: type('string.uuid') }))
  .output(CrawlErrorsResponseObjSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
