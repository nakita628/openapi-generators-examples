import { os } from '@orpc/server'
import * as v from 'valibot'
import { ParserequestSchema } from '../components'

export const postParse = os
  .route({
    method: 'POST',
    path: '/parse',
    tags: ['parse'],
    summary: 'Extract structured data from web pages',
    description:
      'Dataflow kit uses CSS selectors to find HTML elements in web pages for later data extraction.\n\nOpen [visual point-and-click toolkit](https://dataflowkit.com/dfk) and click desired elements on a page to specify extracting data. \n\n\n Then you can send generated payload to `/parse` endpoint. We crawl web pages and extract data like text, links, or images for you following the specified rules. \n\n\nExtracted data is returned in CSV, MS Excel, JSON, JSON(Lines) or XML format.\n',
    successDescription:
      'Returns data in the one of the follwing formats - JSON, JSON Lines, CSV, MS Excel, XML',
  })
  .input(ParserequestSchema)
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
