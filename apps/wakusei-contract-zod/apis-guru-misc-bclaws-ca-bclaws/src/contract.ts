import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getContentAspectId: oc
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
          .enum([
            'complete',
            'corpreg',
            'bcgaz1',
            'bcgaz2',
            'oic',
            'psl',
            'ecb',
            'hscr',
            'arch_oic',
          ])
          .default('complete'),
      }),
    ),
  getContentAspectIdCivixDocumentId: oc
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
          .enum([
            'complete',
            'corpreg',
            'bcgaz1',
            'bcgaz2',
            'oic',
            'psl',
            'ecb',
            'hscr',
            'arch_oic',
          ])
          .default('complete'),
        civixDocumentId: z.string().default('statreg'),
      }),
    ),
  getDocumentIdAspectIdCivixIndexIdCivixDocumentId: oc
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
          .enum([
            'complete',
            'corpreg',
            'bcgaz1',
            'bcgaz2',
            'oic',
            'psl',
            'ecb',
            'hscr',
            'arch_oic',
          ])
          .default('complete'),
        civixIndexId: z.string().default('statreg'),
        civixDocumentId: z.string().default('01009_01'),
      }),
    ),
  getDocumentIdAspectIdCivixIndexIdCivixDocumentIdSearchSearchString: oc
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
          .enum([
            'complete',
            'corpreg',
            'bcgaz1',
            'bcgaz2',
            'oic',
            'psl',
            'ecb',
            'hscr',
            'arch_oic',
          ])
          .default('complete'),
        civixIndexId: z.string().default('statreg'),
        civixDocumentId: z.string().default('01009_01'),
        searchString: z.string().default('water'),
      }),
    ),
  getDocumentIdAspectIdCivixIndexIdCivixDocumentIdXml: oc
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
          .enum([
            'complete',
            'corpreg',
            'bcgaz1',
            'bcgaz2',
            'oic',
            'psl',
            'ecb',
            'hscr',
            'arch_oic',
          ])
          .default('complete'),
        civixIndexId: z.string().default('statreg'),
        civixDocumentId: z.string().default('01009_01'),
      }),
    ),
  getDocumentIdAspectIdCivixIndexIdCivixDocumentIdXmlSearchSearchString: oc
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
          .enum([
            'complete',
            'corpreg',
            'bcgaz1',
            'bcgaz2',
            'oic',
            'psl',
            'ecb',
            'hscr',
            'arch_oic',
          ])
          .default('complete'),
        civixIndexId: z.string().default('statreg'),
        civixDocumentId: z.string().default('01009_01'),
        searchString: z.string().default('water'),
      }),
    ),
  getSearchAspectIdFullsearch: oc
    .route({
      method: 'GET',
      path: '/search/{aspectId}/fullsearch',
      tags: ['search'],
      summary:
        'A listing of metadata available for the specified aspect and search term from the BCLaws legislative repository',
      successDescription: 'List of metadata available for the specified aspect and search term',
    })
    .input(
      z.object({
        aspectId: z
          .enum([
            'complete',
            'corpreg',
            'bcgaz1',
            'bcgaz2',
            'oic',
            'psl',
            'ecb',
            'hscr',
            'arch_oic',
          ])
          .default('complete'),
        q: z.string().default('water'),
        s: z.string().default('0'),
        e: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20),
        nFrag: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(5),
        lFrag: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100),
      }),
    ),
}
