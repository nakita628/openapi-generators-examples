import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ArticleSchema,
  ProjectCompleteSchema,
  ProjectSchema,
  ProjectsSearchSchema,
} from '../components'

export const getProjects = os
  .route({
    method: 'GET',
    path: '/projects',
    tags: ['projects'],
    summary: 'Public Projects',
    description: 'Returns a list of public projects',
    successDescription: 'OK. An array of projects',
  })
  .input(
    z.object({
      page: z.coerce.bigint().pipe(z.int64().min(1n).max(5000n)).exactOptional(),
      page_size: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).default(10n).exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).exactOptional(),
      offset: z.coerce.bigint().pipe(z.int64().min(0n).max(5000n)).exactOptional(),
      order: z
        .enum(['published_date', 'modified_date', 'views'])
        .default('published_date')
        .exactOptional(),
      order_direction: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      institution: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      published_since: z.string().exactOptional(),
      group: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    }),
  )
  .output(z.array(ProjectSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsSearch = os
  .route({
    method: 'POST',
    path: '/projects/search',
    tags: ['projects'],
    summary: 'Public Projects Search',
    description: 'Returns a list of public articles',
    successDescription: 'OK. An array of projects',
  })
  .input(ProjectsSearchSchema)
  .output(z.array(ProjectSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectId = os
  .route({
    method: 'GET',
    path: '/projects/{project_id}',
    tags: ['projects'],
    summary: 'Public Project',
    description: 'View a project',
    successDescription: 'OK. Project representation',
  })
  .input(z.object({ project_id: z.coerce.bigint().pipe(z.int64().min(1n)) }))
  .output(ProjectCompleteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdArticles = os
  .route({
    method: 'GET',
    path: '/projects/{project_id}/articles',
    tags: ['projects'],
    summary: 'Public Project Articles',
    description: 'List articles in project',
    successDescription: 'OK. Project articles list',
  })
  .input(z.object({ project_id: z.coerce.bigint().pipe(z.int64().min(1n)) }))
  .output(z.array(ArticleSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
