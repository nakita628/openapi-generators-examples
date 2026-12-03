import { os } from '@orpc/server'
import * as z from 'zod'

export const getBadWords = os
  .route({
    method: 'GET',
    path: '/badWords',
    description: 'badWords endpoint: Detects whether user inputs contain profanity or not.',
  })
  .input(
    z.object({
      key: z
        .string()
        .meta({
          examples: ['2517bc4fc3f790e8f09bc808bb63b899'],
          externalDocs: {
            description: 'Greip API - Authentication',
            url: 'https://docs.greip.io/get-started/authentication',
          },
        }),
      text: z.string().meta({ examples: ['This is a sample text without profanity!'] }),
      listBadWords: z
        .string()
        .meta({ examples: ['no'] })
        .exactOptional(),
      scoreOnly: z
        .string()
        .meta({ examples: ['no'] })
        .exactOptional(),
      format: z
        .string()
        .meta({
          examples: ['JSON'],
          externalDocs: {
            description: 'Greip API - Response Format',
            url: 'https://docs.greip.io/options/response-format',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
