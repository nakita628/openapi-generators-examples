import { os } from '@orpc/server'
import * as z from 'zod'

export const getDocumentIdAspectIdCivixIndexIdCivixDocumentId = os
  .route({
    method: 'GET',
    path: '/document/id/{aspectId}/{civixIndexId}/{civixDocumentId}',
    tags: ['document'],
    summary: 'Retrieves a specific document from the BCLaws legislative repository (HTML format)',
    description:
      'The /document API allows you to retrieve actual documents from the BCLaws legislative repository. To retrieve a document from the repository you need the aspect identifier and two other specific pieces of information about the document: the index identifier and the document identifier. These unique identifiers can be retrieved from the /content API.',
    successDescription: 'List documents and directories within the aspect.',
  })
  .input(
    z.object({
      aspectId: z
        .enum(['complete', 'corpreg', 'bcgaz1', 'bcgaz2', 'oic', 'psl', 'ecb', 'hscr', 'arch_oic'])
        .default('complete'),
      civixIndexId: z.string().default('statreg'),
      civixDocumentId: z.string().default('01009_01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDocumentIdAspectIdCivixIndexIdCivixDocumentIdSearchSearchString = os
  .route({
    method: 'GET',
    path: '/document/id/{aspectId}/{civixIndexId}/{civixDocumentId}/search/{searchString}',
    tags: ['document'],
    summary:
      'Retrieves a specific document from the BCLaws legislative repository with search text highlighted (HTML format)',
    description:
      'The /document API allows you to retrieve actual documents from the BCLaws legislative repository. To retrieve a document from the repository you need the aspect identifier and two other specific pieces of information about the document: the index identifier and the document identifier. These unique identifiers can be retrieved from the /content API.',
    successDescription: 'List documents and directories within the aspect.',
  })
  .input(
    z.object({
      aspectId: z
        .enum(['complete', 'corpreg', 'bcgaz1', 'bcgaz2', 'oic', 'psl', 'ecb', 'hscr', 'arch_oic'])
        .default('complete'),
      civixIndexId: z.string().default('statreg'),
      civixDocumentId: z.string().default('01009_01'),
      searchString: z.string().default('water'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDocumentIdAspectIdCivixIndexIdCivixDocumentIdXml = os
  .route({
    method: 'GET',
    path: '/document/id/{aspectId}/{civixIndexId}/{civixDocumentId}/xml',
    tags: ['document'],
    summary: 'Retrieves a specific document from the BCLaws legislative repository (XML format)',
    description:
      'The /document API allows you to retrieve actual documents from the BCLaws legislative repository. To retrieve a document from the repository you need the aspect identifier and two other specific pieces of information about the document: the index identifier and the document identifier. These unique identifiers can be retrieved from the /content API.',
    successDescription: 'List documents and directories within the aspect.',
  })
  .input(
    z.object({
      aspectId: z
        .enum(['complete', 'corpreg', 'bcgaz1', 'bcgaz2', 'oic', 'psl', 'ecb', 'hscr', 'arch_oic'])
        .default('complete'),
      civixIndexId: z.string().default('statreg'),
      civixDocumentId: z.string().default('01009_01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDocumentIdAspectIdCivixIndexIdCivixDocumentIdXmlSearchSearchString = os
  .route({
    method: 'GET',
    path: '/document/id/{aspectId}/{civixIndexId}/{civixDocumentId}/xml/search/{searchString}',
    tags: ['document'],
    summary:
      'Retrieves a specific document from the BCLaws legislative repository with search text highlighted (XML format)',
    description:
      'The /document API allows you to retrieve actual documents from the BCLaws legislative repository. To retrieve a document from the repository you need the aspect identifier and two other specific pieces of information about the document: the index identifier and the document identifier. These unique identifiers can be retrieved from the /content API.',
    successDescription: 'List documents and directories within the aspect.',
  })
  .input(
    z.object({
      aspectId: z
        .enum(['complete', 'corpreg', 'bcgaz1', 'bcgaz2', 'oic', 'psl', 'ecb', 'hscr', 'arch_oic'])
        .default('complete'),
      civixIndexId: z.string().default('statreg'),
      civixDocumentId: z.string().default('01009_01'),
      searchString: z.string().default('water'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
