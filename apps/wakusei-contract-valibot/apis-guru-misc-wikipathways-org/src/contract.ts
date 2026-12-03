import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  postCreatePathway: oc
    .route({
      method: 'POST',
      path: '/createPathway',
      tags: ['All functions', 'Write (create/update/delete)'],
      description:
        'createPathwayCreate a new pathway on the wiki with the given GPML code.<br>Note: To create/modify pathways via the web service, you need to have an account with web service write permissions. Please contact us to request write access for the web service.',
      successDescription: 'everything ok',
    })
    .input(
      v.object({
        gpml: v.string(),
        auth: v.string(),
        username: v.string(),
        format: v.optional(
          v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
        ),
      }),
    ),
  getFindInteractions: oc
    .route({
      method: 'GET',
      path: '/findInteractions',
      tags: ['Search', 'All functions'],
      description: 'findInteractionsFind interactions defined in WikiPathways pathways.',
      successDescription: 'everything ok',
    })
    .input(
      v.object({
        query: v.string(),
        format: v.optional(
          v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
        ),
      }),
    ),
  getFindPathwaysByLiterature: oc
    .route({
      method: 'GET',
      path: '/findPathwaysByLiterature',
      tags: ['Search', 'All functions'],
      description: 'findPathwaysByLiterature',
      successDescription: 'everything ok',
    })
    .input(
      v.object({
        query: v.string(),
        format: v.optional(
          v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
        ),
      }),
    ),
  getFindPathwaysByText: oc
    .route({
      method: 'GET',
      path: '/findPathwaysByText',
      tags: ['All functions', 'Search'],
      description: 'findPathwaysByText',
      successDescription: 'everything ok',
    })
    .input(
      v.object({
        query: v.string(),
        species: v.optional(v.string()),
        format: v.optional(
          v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
        ),
      }),
    ),
  getFindPathwaysByXref: oc
    .route({
      method: 'GET',
      path: '/findPathwaysByXref',
      tags: ['All functions', 'Search'],
      description: 'findPathwaysByXref',
      successDescription: 'everything ok',
    })
    .input(
      v.object({
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.any()),
        ),
        codes: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.any()),
          ),
        ),
        format: v.optional(
          v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
        ),
      }),
    ),
  getGetColoredPathway: oc
    .route({
      method: 'GET',
      path: '/getColoredPathway',
      tags: ['All functions', 'Download'],
      description: 'getColoredPathwayGet a colored image version of the pathway.',
      successDescription: 'everything ok',
    })
    .input(
      v.object({
        pwId: v.string(),
        revision: v.string(),
        graphId: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.any()),
        ),
        color: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.any()),
        ),
        fileType: v.string(),
        format: v.optional(
          v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
        ),
      }),
    ),
  getGetCurationTagHistory: oc
    .route({
      method: 'GET',
      path: '/getCurationTagHistory',
      tags: ['All functions', 'History', 'Curation tags'],
      description: 'getCurationTagHistory',
      successDescription: 'everything ok',
    })
    .input(
      v.object({
        pwId: v.string(),
        timestamp: v.optional(v.string()),
        format: v.optional(
          v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
        ),
      }),
    ),
  getGetCurationTags: oc
    .route({
      method: 'GET',
      path: '/getCurationTags',
      tags: ['All functions', 'Pathway information', 'Curation tags'],
      description:
        'getCurationTagsGet all curation tags for the given tag name. Use this method if you want to find all pathways that are tagged with a specific curation tag.',
      successDescription: 'everything ok',
    })
    .input(
      v.object({
        pwId: v.string(),
        format: v.optional(
          v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
        ),
      }),
    ),
  getGetCurationTagsByName: oc
    .route({
      method: 'GET',
      path: '/getCurationTagsByName',
      tags: ['All functions', 'Pathway list', 'Curation tags'],
      description:
        'getCurationTagsByNameGet all curation tags for the given tag name. Use this method if you want to find all pathways that are tagged with a specific curation tag.',
      successDescription: 'everything ok',
    })
    .input(
      v.object({
        tagName: v.string(),
        format: v.optional(
          v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
        ),
      }),
    ),
  getGetOntologyTermsByPathway: oc
    .route({
      method: 'GET',
      path: '/getOntologyTermsByPathway',
      tags: ['Pathway information', 'Curation tags', 'All functions'],
      description: 'getOntologyTermsByPathway',
      successDescription: 'everything ok',
    })
    .input(
      v.object({
        pwId: v.string(),
        format: v.optional(
          v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
        ),
      }),
    ),
  getGetPathway: oc
    .route({
      method: 'GET',
      path: '/getPathway',
      tags: ['Pathway information', 'All functions'],
      description: 'getPathway',
      successDescription: 'everything ok',
    })
    .input(
      v.object({
        pwId: v.string(),
        revision: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        format: v.optional(
          v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
        ),
      }),
    ),
  getGetPathwayAs: oc
    .route({
      method: 'GET',
      path: '/getPathwayAs',
      tags: ['Download', 'All functions'],
      description: 'getPathwayAsDownload a pathway in the specified file format.',
      successDescription: 'everything ok',
    })
    .input(
      v.object({
        fileType: v.string(),
        pwId: v.string(),
        revision: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        format: v.optional(
          v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
        ),
      }),
    ),
  getGetPathwayHistory: oc
    .route({
      method: 'GET',
      path: '/getPathwayHistory',
      tags: ['History', 'All functions'],
      description: 'getPathwayHistoryGet the revision history of a pathway.',
      successDescription: 'everything ok',
    })
    .input(
      v.object({
        pwId: v.string(),
        timestamp: v.string(),
        format: v.optional(
          v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
        ),
      }),
    ),
  getGetPathwayInfo: oc
    .route({
      method: 'GET',
      path: '/getPathwayInfo',
      tags: ['Pathway information', 'All functions'],
      description:
        'getPathwayInfoGet some general info about the pathway, such as the name, species, without downloading the GPML.',
      successDescription: 'everything ok',
    })
    .input(
      v.object({
        pwId: v.string(),
        format: v.optional(
          v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
        ),
      }),
    ),
  getGetPathwaysByOntologyTerm: oc
    .route({
      method: 'GET',
      path: '/getPathwaysByOntologyTerm',
      tags: ['Pathway list', 'Ontology tags', 'All functions'],
      description: 'getPathwaysByOntologyTerm',
      successDescription: 'everything ok',
    })
    .input(
      v.object({
        term: v.string(),
        format: v.optional(
          v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
        ),
      }),
    ),
  getGetPathwaysByParentOntologyTerm: oc
    .route({
      method: 'GET',
      path: '/getPathwaysByParentOntologyTerm',
      tags: ['Pathway list', 'Ontology tags', 'All functions'],
      description: 'getPathwaysByParentOntologyTerm',
      successDescription: 'everything ok',
    })
    .input(
      v.object({
        term: v.string(),
        format: v.optional(
          v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
        ),
      }),
    ),
  getGetRecentChanges: oc
    .route({
      method: 'GET',
      path: '/getRecentChanges',
      tags: ['History', 'All functions'],
      description:
        'getRecentChangesGet the recently changed pathways.<br>Note: the recent changes table only retains items for a limited time (2 months), so there is no guarantee that you will get all changes when the timestamp points to a date that is more than 2 months in the past.',
      successDescription: 'everything ok',
    })
    .input(
      v.object({
        timestamp: v.string(),
        format: v.optional(
          v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
        ),
      }),
    ),
  getGetUserByOrcid: oc
    .route({
      method: 'GET',
      path: '/getUserByOrcid',
      tags: ['User management', 'All functions'],
      description: 'getUserByOrcid',
      successDescription: 'everything ok',
    })
    .input(
      v.object({
        orcid: v.string(),
        format: v.optional(
          v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
        ),
      }),
    ),
  getGetXrefList: oc
    .route({
      method: 'GET',
      path: '/getXrefList',
      tags: ['Download', 'All functions'],
      description: 'getXrefList',
      successDescription: 'everything ok',
    })
    .input(
      v.object({
        pwId: v.string(),
        code: v.string(),
        format: v.optional(
          v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
        ),
      }),
    ),
  getListOrganisms: oc
    .route({
      method: 'GET',
      path: '/listOrganisms',
      tags: ['Organism list', 'All functions'],
      description: 'listOrganisms',
      successDescription: 'everything ok',
    })
    .input(
      v.object({
        format: v.optional(
          v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
        ),
      }),
    ),
  getListPathways: oc
    .route({
      method: 'GET',
      path: '/listPathways',
      tags: ['Pathway list', 'All functions'],
      description: 'listPathways',
      successDescription: 'everything ok',
    })
    .input(
      v.object({
        organism: v.optional(v.string()),
        format: v.optional(
          v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
        ),
      }),
    ),
  getLogin: oc
    .route({
      method: 'GET',
      path: '/login',
      tags: ['User management', 'All functions'],
      description:
        'loginStart a logged in session, using an existing WikiPathways account. This function will return an authentication code that can be used to excecute methods that need authentication (e.g. updatePathway).',
      successDescription: 'everything ok',
    })
    .input(
      v.object({
        name: v.string(),
        pass: v.string(),
        format: v.optional(
          v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
        ),
      }),
    ),
  getRemoveCurationTag: oc
    .route({
      method: 'GET',
      path: '/removeCurationTag',
      tags: ['All functions', 'Search'],
      description: 'removeCurationTagRemove a curation tag from a pathway.',
      successDescription: 'everything ok',
    })
    .input(
      v.object({
        pwId: v.string(),
        tagName: v.string(),
        auth: v.string(),
        username: v.string(),
        format: v.optional(
          v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
        ),
      }),
    ),
  getRemoveOntologyTag: oc
    .route({
      method: 'GET',
      path: '/removeOntologyTag',
      tags: ['Write (create/update/delete)', 'Ontology tags', 'All functions'],
      description: 'removeOntologyTag',
      successDescription: 'everything ok',
    })
    .input(
      v.object({
        pwId: v.string(),
        termId: v.string(),
        auth: v.string(),
        user: v.string(),
        format: v.optional(
          v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
        ),
      }),
    ),
  getSaveCurationTag: oc
    .route({
      method: 'GET',
      path: '/saveCurationTag',
      tags: ['All functions', 'Write (create/update/delete)', 'Curation tags'],
      description: 'saveCurationTag',
      successDescription: 'everything ok',
    })
    .input(
      v.object({
        pwId: v.string(),
        tagName: v.string(),
        text: v.string(),
        revision: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        auth: v.string(),
        username: v.string(),
        format: v.optional(
          v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
        ),
      }),
    ),
  getSaveOntologyTag: oc
    .route({
      method: 'GET',
      path: '/saveOntologyTag',
      tags: ['Write (create/update/delete)', 'Ontology tags', 'All functions'],
      description: 'saveOntologyTag',
      successDescription: 'everything ok',
    })
    .input(
      v.object({
        pwId: v.string(),
        term: v.string(),
        termId: v.string(),
        auth: v.string(),
        user: v.string(),
        format: v.optional(
          v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
        ),
      }),
    ),
  getUpdatePathway: oc
    .route({
      method: 'GET',
      path: '/updatePathway',
      tags: ['Write (create/update/delete)', 'All functions'],
      description:
        'updatePathwayUpdate a pathway on the wiki with the given GPML code.<br>Note: To create/modify pathways via the web service, you need to have an account with web service write permissions. Please contact us to request write access for the web service.',
      successDescription: 'everything ok',
    })
    .input(
      v.object({
        pwId: v.string(),
        description: v.string(),
        gpml: v.string(),
        revision: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        auth: v.string(),
        username: v.string(),
        format: v.optional(
          v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
        ),
      }),
    ),
}
