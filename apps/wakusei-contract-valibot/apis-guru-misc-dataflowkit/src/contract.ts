import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  FetchrequestSchema,
  ParserequestSchema,
  SerprequestSchema,
  Url2pdfrequestSchema,
  Url2screenshotrequestSchema,
} from './components'

export const contract = {
  postConvertUrlPdf: oc
    .route({
      method: 'POST',
      path: '/convert/url/pdf',
      tags: ['url-to-pdf'],
      summary: 'Save web page as PDF',
      description:
        'Automate URL to PDF Conversion right in your application.\n\nSpecify request parameters like URL, Proxy, and actions to render web pages to PDF using Headless Chrome.\n\nGet resulted PDF even from websites blocked in your area for some reason utilizing our worldwide pool of proxies.\n\nSimulate real-world human interaction with the page. For example, before saving a web page to PDF, you may need to scroll it.\n\nGenerate ready-to-run code for your favorite language at [https://dataflowkit.com/url-to-pdf](https://dataflowkit.com/url-to-pdf)',
      successDescription: 'A PDF file.',
    })
    .input(Url2pdfrequestSchema),
  postConvertUrlScreenshot: oc
    .route({
      method: 'POST',
      path: '/convert/url/screenshot',
      tags: ['url-to-screenshot'],
      summary: 'Capture web page Screenshots.',
      description:
        'Automate URL to Screenshot Conversion right in your application.\n\nSpecify request parameters like URL, Proxy, and actions to convert web pages to screenshots using Headless Chrome.\n\nGet resulted pictures in JPG or PNG formats even from websites blocked in your area for some reason utilizing our worldwide pool of proxies.\n\nSimulate real-world human interaction with the page. For example, before capturing a web page, you may need to scroll it.\n\nGenerate ready-to-run code for your favorite language at [https://dataflowkit.com/url-to-screenshot](https://dataflowkit.com/url-to-screenshot)',
      successDescription: 'Returns jpg or png file.',
    })
    .input(Url2screenshotrequestSchema),
  postFetch: oc
    .route({
      method: 'POST',
      path: '/fetch',
      tags: ['fetch'],
      summary: 'Download web page content',
      description: 'Use fetch endpoint to download web pages.',
      successDescription: 'Returns utf8 encoded web page content.',
    })
    .input(FetchrequestSchema),
  postParse: oc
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
    .output(v.object({})),
  postSerp: oc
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
    .output(v.object({})),
}
