import { oc } from '@orpc/contract'
import * as z from 'zod'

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
      z.object({
        gpml: z.string(),
        auth: z.string(),
        username: z.string(),
        format: z
          .enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf'])
          .default('xml')
          .exactOptional(),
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
      z.object({
        query: z.string(),
        format: z
          .enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf'])
          .default('xml')
          .exactOptional(),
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
      z.object({
        query: z.string(),
        format: z
          .enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf'])
          .default('xml')
          .exactOptional(),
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
      z.object({
        query: z.string(),
        species: z.string().exactOptional(),
        format: z
          .enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf'])
          .default('xml')
          .exactOptional(),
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
      z.object({
        ids: z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.any()),
          ),
        ),
        codes: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.any()),
            ),
          )
          .exactOptional(),
        format: z
          .enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf'])
          .default('xml')
          .exactOptional(),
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
      z.object({
        pwId: z.string(),
        revision: z.string(),
        graphId: z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.any()),
          ),
        ),
        color: z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.any()),
          ),
        ),
        fileType: z.string(),
        format: z
          .enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf'])
          .default('xml')
          .exactOptional(),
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
      z.object({
        pwId: z.string(),
        timestamp: z.string().exactOptional(),
        format: z
          .enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf'])
          .default('xml')
          .exactOptional(),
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
      z.object({
        pwId: z.string(),
        format: z
          .enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf'])
          .default('xml')
          .exactOptional(),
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
      z.object({
        tagName: z.string(),
        format: z
          .enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf'])
          .default('xml')
          .exactOptional(),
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
      z.object({
        pwId: z.string(),
        format: z
          .enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf'])
          .default('xml')
          .exactOptional(),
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
      z.object({
        pwId: z.string(),
        revision: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        format: z
          .enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf'])
          .default('xml')
          .exactOptional(),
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
      z.object({
        fileType: z.string(),
        pwId: z.string(),
        revision: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        format: z
          .enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf'])
          .default('xml')
          .exactOptional(),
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
      z.object({
        pwId: z.string(),
        timestamp: z.string(),
        format: z
          .enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf'])
          .default('xml')
          .exactOptional(),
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
      z.object({
        pwId: z.string(),
        format: z
          .enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf'])
          .default('xml')
          .exactOptional(),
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
      z.object({
        term: z.string(),
        format: z
          .enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf'])
          .default('xml')
          .exactOptional(),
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
      z.object({
        term: z.string(),
        format: z
          .enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf'])
          .default('xml')
          .exactOptional(),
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
      z.object({
        timestamp: z.string(),
        format: z
          .enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf'])
          .default('xml')
          .exactOptional(),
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
      z.object({
        orcid: z.string(),
        format: z
          .enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf'])
          .default('xml')
          .exactOptional(),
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
      z.object({
        pwId: z.string(),
        code: z.string(),
        format: z
          .enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf'])
          .default('xml')
          .exactOptional(),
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
      z.object({
        format: z
          .enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf'])
          .default('xml')
          .exactOptional(),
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
      z.object({
        organism: z.string().exactOptional(),
        format: z
          .enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf'])
          .default('xml')
          .exactOptional(),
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
      z.object({
        name: z.string(),
        pass: z.string(),
        format: z
          .enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf'])
          .default('xml')
          .exactOptional(),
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
      z.object({
        pwId: z.string(),
        tagName: z.string(),
        auth: z.string(),
        username: z.string(),
        format: z
          .enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf'])
          .default('xml')
          .exactOptional(),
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
      z.object({
        pwId: z.string(),
        termId: z.string(),
        auth: z.string(),
        user: z.string(),
        format: z
          .enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf'])
          .default('xml')
          .exactOptional(),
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
      z.object({
        pwId: z.string(),
        tagName: z.string(),
        text: z.string(),
        revision: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        auth: z.string(),
        username: z.string(),
        format: z
          .enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf'])
          .default('xml')
          .exactOptional(),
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
      z.object({
        pwId: z.string(),
        term: z.string(),
        termId: z.string(),
        auth: z.string(),
        user: z.string(),
        format: z
          .enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf'])
          .default('xml')
          .exactOptional(),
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
      z.object({
        pwId: z.string(),
        description: z.string(),
        gpml: z.string(),
        revision: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        auth: z.string(),
        username: z.string(),
        format: z
          .enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf'])
          .default('xml')
          .exactOptional(),
      }),
    ),
}
