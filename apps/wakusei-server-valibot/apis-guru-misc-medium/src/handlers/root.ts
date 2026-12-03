import { os } from '@orpc/server'
import * as v from 'valibot'

export const get = os
  .route({
    method: 'GET',
    path: '/',
    tags: ['Welcome'],
    summary: 'Get Welcome',
    description: '**Test Endpoint**\nReturns the information about the Medium API\n',
  })
  .output(
    v.partial(
      v.object({
        developer: v.pipe(
          v.string(),
          v.description("Full name of the API's developer"),
          v.metadata({ examples: ['Nishu Jain'] }),
        ),
        documentation: v.pipe(
          v.string(),
          v.description("Link to the Medium API's documentation"),
          v.metadata({ examples: ['https://docs.mediumapi.com'] }),
        ),
        email: v.pipe(
          v.string(),
          v.description('Email ID of the developer'),
          v.metadata({ examples: ['nishu@mediumapi.com'] }),
        ),
        linkedin: v.pipe(
          v.string(),
          v.description('LinkedIn Page URL'),
          v.metadata({ examples: ['https://www.linkedin.com/company/medium-api'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Full name of the API'),
          v.metadata({ examples: ['Medium API'] }),
        ),
        twitter: v.pipe(
          v.string(),
          v.description('Twitter Profile URL'),
          v.metadata({ examples: ['https://twitter.com/medium_api'] }),
        ),
        website: v.pipe(
          v.string(),
          v.description("Link to the Medium API's website"),
          v.metadata({ examples: ['https://mediumapi.com'] }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
