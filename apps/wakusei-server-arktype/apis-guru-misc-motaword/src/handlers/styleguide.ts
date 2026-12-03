import { os } from '@orpc/server'
import { type } from 'arktype'
import { AccountStyleGuideUploadRequestSchema, OperationStatusSchema } from '../components'

export const getStyleguide = os
  .route({
    method: 'GET',
    path: '/styleguide',
    tags: ['Style Guide'],
    summary: 'Download account style guide',
    description:
      "Download your account's global style guide. This endpoint is available only for corporate account customers. This style guide will be automatically attached to each new project under your account.",
    successDescription: 'Style guide file streamed.',
  })
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStyleguide = os
  .route({
    method: 'POST',
    path: '/styleguide',
    tags: ['Style Guide'],
    summary: 'Create or update the account style guide',
    description:
      "Update your corporate account's global style guide. This endpoint is available only for corporate account customers. This style guide will be automatically attached to each new project under your account.",
    successDescription: 'Successful operation',
  })
  .input(AccountStyleGuideUploadRequestSchema)
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
