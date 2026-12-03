import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      aspectId: z
        .enum(['complete', 'corpreg', 'bcgaz1', 'bcgaz2', 'oic', 'psl', 'ecb', 'hscr', 'arch_oic'])
        .default('complete'),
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
    z.object({
      aspectId: z
        .enum(['complete', 'corpreg', 'bcgaz1', 'bcgaz2', 'oic', 'psl', 'ecb', 'hscr', 'arch_oic'])
        .default('complete'),
      civixDocumentId: z.string().default('statreg'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
