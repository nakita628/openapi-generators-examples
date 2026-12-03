import { os } from '@orpc/server'
import { type } from 'arktype'
import { AccountGlossaryUploadRequestSchema, OperationStatusSchema } from '../components'

export const getGlossary = os
  .route({
    method: 'GET',
    path: '/glossary',
    tags: ['Glossary'],
    summary: 'Download account glossary.',
    description:
      "Download your corporate account's global glossary. This endpoint is available only for corporate account customers. This glossary will be automatically attached to each new project under your account.",
    successDescription: 'Glossary file streamed.',
  })
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGlossary = os
  .route({
    method: 'POST',
    path: '/glossary',
    tags: ['Glossary'],
    summary: 'Create or update the account glossary',
    description:
      "Update your corporate account's global glossary. This endpoint is available only for corporate account customers. This glossary will be automatically attached to each new project under your account.",
    successDescription: 'Successful operation',
  })
  .input(AccountGlossaryUploadRequestSchema)
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
