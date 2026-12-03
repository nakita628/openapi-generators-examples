import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      aspectId: v.optional(
        v.picklist([
          'complete',
          'corpreg',
          'bcgaz1',
          'bcgaz2',
          'oic',
          'psl',
          'ecb',
          'hscr',
          'arch_oic',
        ]),
        'complete',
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
    v.object({
      aspectId: v.optional(
        v.picklist([
          'complete',
          'corpreg',
          'bcgaz1',
          'bcgaz2',
          'oic',
          'psl',
          'ecb',
          'hscr',
          'arch_oic',
        ]),
        'complete',
      ),
      civixDocumentId: v.optional(v.string(), 'statreg'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
