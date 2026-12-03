import { os } from '@orpc/server'
import { type } from 'arktype'

export const getWikisWikiId = os
  .route({
    method: 'GET',
    path: '/wikis/{wiki_id}/',
    tags: ['Wikis'],
    summary: 'Retrieve a Wiki',
    description:
      'Retrieves the details about a specific wiki.\nA wiki is a collection of markdown text pages that can be used to describe the project or dataset of contained in the attached node.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested wiki, if the request was successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
  })
  .input(type({ wiki_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikisWikiIdContent = os
  .route({
    method: 'GET',
    path: '/wikis/{wiki_id}/content/',
    tags: ['Wikis'],
    summary: 'Retrieve the Content of a Wiki',
    description:
      'Retrieves the plaintext content of a wiki in markdown format.\n#### Returns\nReturns `text/markdown` of the wiki content itself.\nIf the request is unsuccessful, plaintext with the error message will be displayed.',
  })
  .input(type({ wiki_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
