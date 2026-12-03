import { oc } from '@orpc/contract'
import {
  ImprovementProgramJsonSchema,
  RemoveBgJsonResponseSchema,
  RemoveBgJsonSchema,
} from './components'

export const contract = {
  getAccount: oc.route({
    method: 'GET',
    path: '/account',
    tags: ['Fetch account info'],
    summary: 'Fetch credit balance and free API calls.',
    description:
      'Get the current credit balance and number of free API calls.\n\nNotes:\n\n* Balance changes may be delayed by several seconds. To locally keep track of your credit balance, you should therefore only call this endpoint initially (or e.g. when the user manually triggers a refresh), then use the `X-Credits-Charged` response header returned with each image processing response to adjust the local balance.\n\n* The "*sizes*" field is always "all", is deprecated and will soon be removed.\n',
  }),
  postImprove: oc
    .route({
      method: 'POST',
      path: '/improve',
      tags: ['Improvement Program'],
      description:
        'Submit an image to the remove.bg Improvement program\n* Contribute an image that remove.bg is currently not able to remove the background from properly\n* Help us make remove.bg better\n* Get better results for similiar images in the future\n\nNotes:\n  * By submitting images through the API you agree to the <a target="_blank" rel="noopener" href="/ipc">Improvement Program Conditions</a>\n  * File size: up to 12MB\n  * up to 100 files per day. <br> Higher Rate Limits are available for Enterprise customers <a href="/support/contact?subject=Improvement+Program+Rate+Limit">upon request</a>.\n\nRequires either an API Key to be provided in the `X-API-Key` request header or an OAuth 2.0 access token to be provided in the `Authorization` request header.\n\nPlease note that submissions are used on a best-effort basis and the extent of expected improvement varies depending on many factors, including the number of provided images, their complexity and visual similarity. Improvements usually take several weeks to become effective.\n',
      successDescription: 'Image submitted',
    })
    .input(ImprovementProgramJsonSchema),
  postRemovebg: oc
    .route({
      method: 'POST',
      path: '/removebg',
      tags: ['Background Removal'],
      summary: 'Remove the background of an image',
      description:
        'Removes the background of a JPG/PNG image.\n\n* File size: up to 12 MB\n* Image source: File upload (binary or as base64 encoded string) or download from URL\n* Image Content: Any photo with a foreground [(e.g. people, products, animals, cars, etc.)](/supported-images)\n* Output resolutions available: Preview (up to 0.25 megapixels), Full (up to 25 megapixels)\n\nRequires either an API Key to be provided in the `X-API-Key` request header or an OAuth 2.0 access token to be provided in the `Authorization` request header.\n',
      successDescription: 'Image background removed',
    })
    .input(RemoveBgJsonSchema)
    .output(RemoveBgJsonResponseSchema),
}
