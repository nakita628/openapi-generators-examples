import { os } from '@orpc/server'
import { type } from 'arktype'

export const getContentAspectId = os
  .route({
    method: 'GET',
    path: '/content/{aspectId}',
    tags: ['content'],
    summary:
      "Describes the documents and directories available within a specific 'aspect' (content group) of the BCLaws library",
    successDescription: 'List documents and directories within the aspect.',
  })
  .input(
    type({
      aspectId: type(
        "'complete' | 'corpreg' | 'bcgaz1' | 'bcgaz2' | 'oic' | 'psl' | 'ecb' | 'hscr' | 'arch_oic'",
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContentAspectIdCivixDocumentId = os
  .route({
    method: 'GET',
    path: '/content/{aspectId}/{civixDocumentId}',
    tags: ['content'],
    summary:
      'Lists the metadata available for the specified index or directory from the BCLaws legislative respository',
    successDescription: 'List documents and directories within the aspect.',
  })
  .input(
    type({
      aspectId: type(
        "'complete' | 'corpreg' | 'bcgaz1' | 'bcgaz2' | 'oic' | 'psl' | 'ecb' | 'hscr' | 'arch_oic'",
      ),
      civixDocumentId: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
