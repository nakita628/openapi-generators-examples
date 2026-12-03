import { os } from '@orpc/server'
import { type } from 'arktype'
import { ScrapePoolConfigOutputBodySchema, ScrapePoolsOutputBodySchema } from '../components'

export const getScrapePools = os
  .route({
    method: 'GET',
    path: '/scrape_pools',
    tags: ['targets'],
    summary: 'Get scrape pools',
    successDescription: 'Scrape pools retrieved successfully.',
  })
  .output(ScrapePoolsOutputBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScrapePoolsConfig = os
  .route({
    method: 'GET',
    path: '/scrape_pools/config',
    tags: ['targets'],
    summary: 'Get scrape pool configuration',
    successDescription: 'Scrape pool configuration retrieved successfully.',
  })
  .input(type({ scrapePool: type('string') }))
  .output(ScrapePoolConfigOutputBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
