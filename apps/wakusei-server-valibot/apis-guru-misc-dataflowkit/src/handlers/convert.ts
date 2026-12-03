import { os } from '@orpc/server'
import { Url2pdfrequestSchema, Url2screenshotrequestSchema } from '../components'

export const postConvertUrlPdf = os
  .route({
    method: 'POST',
    path: '/convert/url/pdf',
    tags: ['url-to-pdf'],
    summary: 'Save web page as PDF',
    description:
      'Automate URL to PDF Conversion right in your application.\n\nSpecify request parameters like URL, Proxy, and actions to render web pages to PDF using Headless Chrome.\n\nGet resulted PDF even from websites blocked in your area for some reason utilizing our worldwide pool of proxies.\n\nSimulate real-world human interaction with the page. For example, before saving a web page to PDF, you may need to scroll it.\n\nGenerate ready-to-run code for your favorite language at [https://dataflowkit.com/url-to-pdf](https://dataflowkit.com/url-to-pdf)',
    successDescription: 'A PDF file.',
  })
  .input(Url2pdfrequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConvertUrlScreenshot = os
  .route({
    method: 'POST',
    path: '/convert/url/screenshot',
    tags: ['url-to-screenshot'],
    summary: 'Capture web page Screenshots.',
    description:
      'Automate URL to Screenshot Conversion right in your application.\n\nSpecify request parameters like URL, Proxy, and actions to convert web pages to screenshots using Headless Chrome.\n\nGet resulted pictures in JPG or PNG formats even from websites blocked in your area for some reason utilizing our worldwide pool of proxies.\n\nSimulate real-world human interaction with the page. For example, before capturing a web page, you may need to scroll it.\n\nGenerate ready-to-run code for your favorite language at [https://dataflowkit.com/url-to-screenshot](https://dataflowkit.com/url-to-screenshot)',
    successDescription: 'Returns jpg or png file.',
  })
  .input(Url2screenshotrequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
