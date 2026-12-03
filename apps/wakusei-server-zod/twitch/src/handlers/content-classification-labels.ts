import { os } from '@orpc/server'
import * as z from 'zod'
import { GetContentClassificationLabelsResponseSchema } from '../components'

export const getContentClassificationLabels = os
  .route({
    method: 'GET',
    path: '/content_classification_labels',
    tags: ['CCLs'],
    summary: 'Gets information about Twitch content classification labels.',
    description:
      'Gets information about Twitch content classification labels.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
    successDescription: 'Successfully retrieved the list of CCLs available.',
  })
  .input(z.object({ locale: z.string().exactOptional() }))
  .output(GetContentClassificationLabelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
