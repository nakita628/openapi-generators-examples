import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AquiferDemandSchema,
  AquiferMaterialSchema,
  AquiferProductivitySchema,
  AquiferSchema,
  AquiferSerializerBasicSchema,
  AquiferSubtypeSchema,
  AquiferVulnerabilitySchema,
  CityListSchema,
  PersonListSchema,
  PersonNameSchema,
  QualityConcernSchema,
  SurveySchema,
  WaterUseSchema,
  WellDetailSchema,
  WellListSchema,
  WellTagSearchSchema,
} from './components'

export const contract = {
  getAquiferCodesDemand: oc
    .route({
      method: 'GET',
      path: '/aquifer-codes/demand/',
      tags: ['aquifer-codes'],
      description: 'return a list of aquifer demand codes',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().exactOptional(),
        previous: z.url().exactOptional(),
        results: z.array(AquiferDemandSchema),
      }),
    ),
  getAquiferCodesMaterials: oc
    .route({
      method: 'GET',
      path: '/aquifer-codes/materials/',
      tags: ['aquifer-codes'],
      description: 'return a list of aquifer material codes',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().exactOptional(),
        previous: z.url().exactOptional(),
        results: z.array(AquiferMaterialSchema),
      }),
    ),
  getAquiferCodesProductivity: oc
    .route({
      method: 'GET',
      path: '/aquifer-codes/productivity/',
      tags: ['aquifer-codes'],
      description: 'return a list of aquifer productivity codes',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().exactOptional(),
        previous: z.url().exactOptional(),
        results: z.array(AquiferProductivitySchema),
      }),
    ),
  getAquiferCodesQualityConcerns: oc
    .route({
      method: 'GET',
      path: '/aquifer-codes/quality-concerns/',
      tags: ['aquifer-codes'],
      description: 'return a list of quality concern codes',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().exactOptional(),
        previous: z.url().exactOptional(),
        results: z.array(QualityConcernSchema),
      }),
    ),
  getAquiferCodesSubtypes: oc
    .route({
      method: 'GET',
      path: '/aquifer-codes/subtypes/',
      tags: ['aquifer-codes'],
      description: 'return a list of aquifer subtype codes',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().exactOptional(),
        previous: z.url().exactOptional(),
        results: z.array(AquiferSubtypeSchema),
      }),
    ),
  getAquiferCodesVulnerability: oc
    .route({
      method: 'GET',
      path: '/aquifer-codes/vulnerability/',
      tags: ['aquifer-codes'],
      description: 'return a list of aquifer vulnerability codes',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().exactOptional(),
        previous: z.url().exactOptional(),
        results: z.array(AquiferVulnerabilitySchema),
      }),
    ),
  getAquiferCodesWaterUse: oc
    .route({
      method: 'GET',
      path: '/aquifer-codes/water-use/',
      tags: ['aquifer-codes'],
      description: 'return a list of water use codes',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().exactOptional(),
        previous: z.url().exactOptional(),
        results: z.array(WaterUseSchema),
      }),
    ),
  getAquifers: oc
    .route({
      method: 'GET',
      path: '/aquifers/',
      tags: ['aquifers'],
      description: 'return a list of aquifers',
    })
    .input(
      z.object({
        aquifer_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        ordering: z.string().exactOptional(),
        search: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().exactOptional(),
        previous: z.url().exactOptional(),
        results: z.array(AquiferSchema),
      }),
    ),
  getAquifersNames: oc
    .route({
      method: 'GET',
      path: '/aquifers/names/',
      tags: ['aquifers'],
      description: 'List all aquifers in a simplified format',
    })
    .input(z.object({ search: z.string().exactOptional() }))
    .output(z.array(AquiferSerializerBasicSchema)),
  getAquifersAquiferId: oc
    .route({
      method: 'GET',
      path: '/aquifers/{aquifer_id}/',
      tags: ['aquifers'],
      description: 'return details of aquifers',
    })
    .input(
      z.object({
        aquifer_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(AquiferSchema),
  getAquifersAquiferIdFiles: oc
    .route({
      method: 'GET',
      path: '/aquifers/{aquifer_id}/files',
      tags: ['aquifers'],
      description: 'list files found for the aquifer identified in the uri',
    })
    .input(z.object({ aquifer_id: z.string() }))
    .output(
      z.object({
        private: z
          .array(z.object({ name: z.string().exactOptional(), url: z.string().exactOptional() }))
          .exactOptional(),
        public: z
          .array(z.object({ name: z.string().exactOptional(), url: z.string().exactOptional() }))
          .exactOptional(),
      }),
    ),
  getCitiesDrillers: oc
    .route({
      method: 'GET',
      path: '/cities/drillers/',
      tags: ['cities'],
      description:
        'returns a list of cities with a qualified, registered operator (driller or installer)',
    })
    .output(z.array(CityListSchema)),
  getCitiesInstallers: oc
    .route({
      method: 'GET',
      path: '/cities/installers/',
      tags: ['cities'],
      description:
        'returns a list of cities with a qualified, registered operator (driller or installer)',
    })
    .output(z.array(CityListSchema)),
  getConfig: oc.route({
    method: 'GET',
    path: '/config',
    tags: ['config'],
    description: 'serves general configuration',
  }),
  getDrillers: oc
    .route({
      method: 'GET',
      path: '/drillers/',
      tags: ['drillers'],
      description: 'Returns a list of all person records',
    })
    .input(
      z.object({
        search: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(PersonListSchema)),
  getDrillersNames: oc
    .route({
      method: 'GET',
      path: '/drillers/names/',
      tags: ['drillers'],
      description: 'Search for a person in the Register',
    })
    .input(z.object({ search: z.string().exactOptional() }))
    .output(z.array(PersonNameSchema)),
  getDrillersPersonGuidFiles: oc
    .route({
      method: 'GET',
      path: '/drillers/{person_guid}/files/',
      tags: ['drillers'],
      description: 'list files found for the aquifer identified in the uri',
    })
    .input(z.object({ person_guid: z.string() }))
    .output(
      z.object({
        private: z
          .array(z.object({ name: z.string().exactOptional(), url: z.string().exactOptional() }))
          .exactOptional(),
        public: z
          .array(z.object({ name: z.string().exactOptional(), url: z.string().exactOptional() }))
          .exactOptional(),
      }),
    ),
  getKeycloak: oc.route({
    method: 'GET',
    path: '/keycloak',
    tags: ['keycloak'],
    description: 'serves keycloak config',
  }),
  getSubmissionsOptions: oc.route({
    method: 'GET',
    path: '/submissions/options/',
    tags: ['submissions'],
    description: 'Options required for submitting activity report forms',
  }),
  getSurveys: oc
    .route({
      method: 'GET',
      path: '/surveys/',
      tags: ['surveys'],
      description: 'returns a list of active surveys',
    })
    .output(z.array(SurveySchema)),
  getWells: oc
    .route({
      method: 'GET',
      path: '/wells/',
      tags: ['wells'],
      description: 'returns a list of wells',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().exactOptional(),
        previous: z.url().exactOptional(),
        results: z.array(WellListSchema),
      }),
    ),
  getWellsTags: oc
    .route({
      method: 'GET',
      path: '/wells/tags/',
      tags: ['wells'],
      description: 'seach for wells by tag or owner',
    })
    .input(z.object({ search: z.string().exactOptional(), ordering: z.string().exactOptional() }))
    .output(z.array(WellTagSearchSchema)),
  getWellsTagFiles: oc
    .route({
      method: 'GET',
      path: '/wells/{tag}/files',
      tags: ['wells'],
      description: 'list files found for the well identified in the uri',
    })
    .input(z.object({ tag: z.string() }))
    .output(
      z.object({
        private: z
          .array(z.object({ name: z.string().exactOptional(), url: z.string().exactOptional() }))
          .exactOptional(),
        public: z
          .array(z.object({ name: z.string().exactOptional(), url: z.string().exactOptional() }))
          .exactOptional(),
      }),
    ),
  getWellsWellTagNumber: oc
    .route({
      method: 'GET',
      path: '/wells/{well_tag_number}',
      tags: ['wells'],
      description: 'Return well detail.\nThis view is open to all, and has no permissions.',
    })
    .input(
      z.object({
        well_tag_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(WellDetailSchema),
}
