import { os } from '@orpc/server'
import { type } from 'arktype'
import { TemplateSchema } from '../components'

export const getDefaultTemplates = os
  .route({
    method: 'GET',
    path: '/default-templates',
    tags: ['templates'],
    summary: 'List default templates',
    description:
      "Lists the platform's default templates, ordered by template ID. Deleted templates are left out. Templates that are not public are listed only to their own team and to admin callers. The build, resources and envd version are those of the newest ready build tagged `default`, the one a sandbox started from the template runs, and are zero or empty when there is none; `buildStatus` describes the newest build tagged `default` in any state. Usage fields (`spawnCount`, `buildCount`, `lastSpawnedAt`, `createdBy`) are reported only for the caller's own templates and to admin callers.\n",
    successDescription: 'Successfully returned the default templates',
  })
  .output(type(TemplateSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
