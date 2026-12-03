import { os } from '@orpc/server'
import { type } from 'arktype'

export const getGetCurationTagsByName = os
  .route({
    method: 'GET',
    path: '/getCurationTagsByName',
    tags: ['All functions', 'Pathway list', 'Curation tags'],
    description:
      'getCurationTagsByNameGet all curation tags for the given tag name. Use this method if you want to find all pathways that are tagged with a specific curation tag.',
    successDescription: 'everything ok',
  })
  .input(
    type({
      tagName: type('string'),
      'format?': type("'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
