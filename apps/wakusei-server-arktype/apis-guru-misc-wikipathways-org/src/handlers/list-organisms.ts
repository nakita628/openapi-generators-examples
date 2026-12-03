import { os } from '@orpc/server'
import { type } from 'arktype'

export const getListOrganisms = os
  .route({
    method: 'GET',
    path: '/listOrganisms',
    tags: ['Organism list', 'All functions'],
    description: 'listOrganisms',
    successDescription: 'everything ok',
  })
  .input(type({ 'format?': type("'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
