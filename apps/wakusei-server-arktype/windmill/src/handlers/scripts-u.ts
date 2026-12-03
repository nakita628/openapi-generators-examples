import { os } from '@orpc/server'
import { type } from 'arktype'

export const getScriptsUTokenedRawWorkspaceTokenPath = os
  .route({
    method: 'GET',
    path: '/scripts_u/tokened_raw/{workspace}/{token}/{path}',
    tags: ['script'],
    summary:
      'raw script by path with a token (mostly used by lsp to be used with import maps to resolve scripts)',
    successDescription: 'script content',
  })
  .input(type({ workspace: type('string'), token: type('string'), path: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
