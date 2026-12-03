import { os } from '@orpc/server'
import { type } from 'arktype'

export const get = os
  .route({
    method: 'GET',
    path: '/',
    tags: ['Welcome'],
    summary: 'Get Welcome',
    description: '**Test Endpoint**\nReturns the information about the Medium API\n',
  })
  .output(
    type({
      'developer?': type('string').describe("Full name of the API's developer"),
      'documentation?': type('string').describe("Link to the Medium API's documentation"),
      'email?': type('string').describe('Email ID of the developer'),
      'linkedin?': type('string').describe('LinkedIn Page URL'),
      'name?': type('string').describe('Full name of the API'),
      'twitter?': type('string').describe('Twitter Profile URL'),
      'website?': type('string').describe("Link to the Medium API's website"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
