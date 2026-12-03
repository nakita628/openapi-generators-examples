import { os } from '@orpc/server'
import * as v from 'valibot'
import { SerprequestSchema } from '../components'

export const postSerp = os
  .route({
    method: 'POST',
    path: '/serp',
    tags: ['serp'],
    summary: 'Collect search results from search engines',
    description:
      'To crawl search engine result pages, you can use `/serp` endpoint. SERP collection service extracts a list of organic results, news, images, and more.  Specify configuration parameters, such as country or languages, to customize output SERP data.\nThe following search engines are supported\n\n- google\n- google-image\n- google-news\n- google-shopping\n- bing\n- duckduckgo\n- baidu\n- yandex\n\n\nGenerate ready-to-run code for your favorite language at [https://dataflowkit.com/serp](https://dataflowkit.com/serp)',
    successDescription:
      'Returns data in the one of the follwing formats - JSON, JSON Lines, CSV, MS Excel, XML',
  })
  .input(SerprequestSchema)
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
