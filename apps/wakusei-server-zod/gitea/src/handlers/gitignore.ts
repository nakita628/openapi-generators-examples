import { os } from '@orpc/server'
import * as z from 'zod'
import { GitignoreTemplateInfoSchema } from '../components'

export const getGitignoreTemplates = os
  .route({
    method: 'GET',
    path: '/gitignore/templates',
    tags: ['miscellaneous'],
    summary: 'Returns a list of all gitignore templates',
    successDescription: 'GitignoreTemplateList',
  })
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGitignoreTemplatesName = os
  .route({
    method: 'GET',
    path: '/gitignore/templates/{name}',
    tags: ['miscellaneous'],
    summary: 'Returns information about a gitignore template',
    successDescription: 'GitignoreTemplateInfo',
  })
  .input(z.object({ name: z.string() }))
  .output(GitignoreTemplateInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
