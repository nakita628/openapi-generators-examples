import { oc } from '@orpc/contract'
import { type } from 'arktype'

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
      type({
        gpml: type('string'),
        auth: type('string'),
        username: type('string'),
        'format?': type("'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'"),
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
      type({
        query: type('string'),
        'format?': type("'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'"),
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
      type({
        query: type('string'),
        'format?': type("'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'"),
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
      type({
        query: type('string'),
        'species?': type('string'),
        'format?': type("'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'"),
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
      type({
        ids: type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('unknown[]'),
        ),
        'codes?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('unknown[]'),
        ),
        'format?': type("'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'"),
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
      type({
        pwId: type('string'),
        revision: type('string'),
        graphId: type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('unknown[]'),
        ),
        color: type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('unknown[]'),
        ),
        fileType: type('string'),
        'format?': type("'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'"),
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
      type({
        pwId: type('string'),
        'timestamp?': type('string'),
        'format?': type("'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'"),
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
      type({
        pwId: type('string'),
        'format?': type("'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'"),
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
      type({
        tagName: type('string'),
        'format?': type("'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'"),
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
      type({
        pwId: type('string'),
        'format?': type("'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'"),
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
      type({
        pwId: type('string'),
        'revision?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'format?': type("'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'"),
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
      type({
        fileType: type('string'),
        pwId: type('string'),
        'revision?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'format?': type("'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'"),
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
      type({
        pwId: type('string'),
        timestamp: type('string'),
        'format?': type("'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'"),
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
      type({
        pwId: type('string'),
        'format?': type("'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'"),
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
      type({
        term: type('string'),
        'format?': type("'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'"),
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
      type({
        term: type('string'),
        'format?': type("'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'"),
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
      type({
        timestamp: type('string'),
        'format?': type("'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'"),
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
      type({
        orcid: type('string'),
        'format?': type("'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'"),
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
      type({
        pwId: type('string'),
        code: type('string'),
        'format?': type("'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'"),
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
    .input(type({ 'format?': type("'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'") })),
  getListPathways: oc
    .route({
      method: 'GET',
      path: '/listPathways',
      tags: ['Pathway list', 'All functions'],
      description: 'listPathways',
      successDescription: 'everything ok',
    })
    .input(
      type({
        'organism?': type('string'),
        'format?': type("'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'"),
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
      type({
        name: type('string'),
        pass: type('string'),
        'format?': type("'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'"),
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
      type({
        pwId: type('string'),
        tagName: type('string'),
        auth: type('string'),
        username: type('string'),
        'format?': type("'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'"),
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
      type({
        pwId: type('string'),
        termId: type('string'),
        auth: type('string'),
        user: type('string'),
        'format?': type("'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'"),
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
      type({
        pwId: type('string'),
        tagName: type('string'),
        text: type('string'),
        revision: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        auth: type('string'),
        username: type('string'),
        'format?': type("'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'"),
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
      type({
        pwId: type('string'),
        term: type('string'),
        termId: type('string'),
        auth: type('string'),
        user: type('string'),
        'format?': type("'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'"),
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
      type({
        pwId: type('string'),
        description: type('string'),
        gpml: type('string'),
        revision: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        auth: type('string'),
        username: type('string'),
        'format?': type("'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'"),
      }),
    ),
}
