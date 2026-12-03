import { os } from '@orpc/server'
import { AppItemSchema } from '../components'

export const getSharedItemsAppItems = os
  .route({
    method: 'GET',
    path: '/shared_items#app_items',
    tags: ['Shared links (App Items)'],
    summary: 'Find app item for shared link',
    description:
      'Returns the app item represented by a shared link.\n\nThe link can originate from the current enterprise or another.',
    successDescription:
      'Returns a full app item resource if the shared link is valid and\nthe user has access to it.',
  })
  .output(AppItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
