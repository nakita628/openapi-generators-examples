import { os } from '@orpc/server'
import { SamsungPreviewSchema } from '../components'

export const getSamsungPreview = os
  .route({
    method: 'GET',
    path: '/samsung-preview',
    tags: ['itv'],
    description:
      "Returns public preview for Samsung based on the page '/samsung-preview' configured in PresentationManager.\nThere is a hard limit of max 40 items to be returned. It splits evenly items count into the page rows, remaining items are added into the first row.\n",
    successDescription: 'The samsung public preview requested.',
  })
  .output(SamsungPreviewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
