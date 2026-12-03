import { os } from '@orpc/server'
import { type } from 'arktype'
import { GitignoreTemplateInfoSchema } from '../components'

export const getGitignoreTemplates = os
  .route({
    method: 'GET',
    path: '/gitignore/templates',
    tags: ['miscellaneous'],
    summary: 'Returns a list of all gitignore templates',
    successDescription: 'GitignoreTemplateList',
  })
  .output(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGitignoreTemplatesName = os
  .route({
    method: 'GET',
    path: '/gitignore/templates/{name}',
    tags: ['miscellaneous'],
    summary: 'Returns information about a gitignore template',
    successDescription: 'GitignoreTemplateInfo',
  })
  .input(type({ name: type('string') }))
  .output(GitignoreTemplateInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
