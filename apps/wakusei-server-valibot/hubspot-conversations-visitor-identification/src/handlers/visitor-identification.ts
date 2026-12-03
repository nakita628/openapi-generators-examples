import { os } from '@orpc/server'
import {
  IdentificationTokenGenerationRequestSchema,
  IdentificationTokenResponseSchema,
} from '../components'

export const postVisitorIdentification202609TokensCreate = os
  .route({
    method: 'POST',
    path: '/visitor-identification/2026-09/tokens/create',
    tags: ['Basic'],
    summary: 'Generate visitor token',
    description:
      'Generate an identification token for a website visitor who has been authenticated using your own system. An identification token returned from this API can be used to pass information about your already-authenticated visitor to the chat widget, so that it treats the visitor as a known contact. This allows support agents to recognize and assist the visitor more effectively.',
    successDescription: 'successful operation',
  })
  .input(IdentificationTokenGenerationRequestSchema)
  .output(IdentificationTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
