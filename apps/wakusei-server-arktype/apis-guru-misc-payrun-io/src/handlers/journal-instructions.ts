import { os } from '@orpc/server'
import { LinkCollectionSchema, LinkSchema } from '../components'

export const getJournalInstructions = os
  .route({
    method: 'GET',
    path: '/JournalInstructions',
    tags: ['Journals'],
    summary: 'Gets the Journal instructions templates for the application',
    description: 'Get links to all journal instruction templates for the application',
    successDescription: 'The link collection object.',
  })
  .output(LinkCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postJournalInstructions = os
  .route({
    method: 'POST',
    path: '/JournalInstructions',
    tags: ['Journals'],
    summary: 'Creates a new Journal Instruction template',
    description: 'Creates a new Journal instruction teamplte object',
    successStatus: 201,
    successDescription: 'The link object.',
  })
  .output(LinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
