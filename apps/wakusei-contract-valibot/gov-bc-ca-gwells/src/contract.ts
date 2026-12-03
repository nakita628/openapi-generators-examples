import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.pipe(v.string(), v.url())),
        previous: v.optional(v.pipe(v.string(), v.url())),
        results: v.array(AquiferDemandSchema),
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
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.pipe(v.string(), v.url())),
        previous: v.optional(v.pipe(v.string(), v.url())),
        results: v.array(AquiferMaterialSchema),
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
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.pipe(v.string(), v.url())),
        previous: v.optional(v.pipe(v.string(), v.url())),
        results: v.array(AquiferProductivitySchema),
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
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.pipe(v.string(), v.url())),
        previous: v.optional(v.pipe(v.string(), v.url())),
        results: v.array(QualityConcernSchema),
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
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.pipe(v.string(), v.url())),
        previous: v.optional(v.pipe(v.string(), v.url())),
        results: v.array(AquiferSubtypeSchema),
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
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.pipe(v.string(), v.url())),
        previous: v.optional(v.pipe(v.string(), v.url())),
        results: v.array(AquiferVulnerabilitySchema),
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
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.pipe(v.string(), v.url())),
        previous: v.optional(v.pipe(v.string(), v.url())),
        results: v.array(WaterUseSchema),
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
      v.object({
        aquifer_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        ordering: v.optional(v.string()),
        search: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.pipe(v.string(), v.url())),
        previous: v.optional(v.pipe(v.string(), v.url())),
        results: v.array(AquiferSchema),
      }),
    ),
  getAquifersNames: oc
    .route({
      method: 'GET',
      path: '/aquifers/names/',
      tags: ['aquifers'],
      description: 'List all aquifers in a simplified format',
    })
    .input(v.object({ search: v.optional(v.string()) }))
    .output(v.array(AquiferSerializerBasicSchema)),
  getAquifersAquiferId: oc
    .route({
      method: 'GET',
      path: '/aquifers/{aquifer_id}/',
      tags: ['aquifers'],
      description: 'return details of aquifers',
    })
    .input(
      v.object({
        aquifer_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
    .input(v.object({ aquifer_id: v.string() }))
    .output(
      v.partial(
        v.object({
          private: v.array(v.partial(v.object({ name: v.string(), url: v.string() }))),
          public: v.array(v.partial(v.object({ name: v.string(), url: v.string() }))),
        }),
      ),
    ),
  getCitiesDrillers: oc
    .route({
      method: 'GET',
      path: '/cities/drillers/',
      tags: ['cities'],
      description:
        'returns a list of cities with a qualified, registered operator (driller or installer)',
    })
    .output(v.array(CityListSchema)),
  getCitiesInstallers: oc
    .route({
      method: 'GET',
      path: '/cities/installers/',
      tags: ['cities'],
      description:
        'returns a list of cities with a qualified, registered operator (driller or installer)',
    })
    .output(v.array(CityListSchema)),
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
      v.object({
        search: v.optional(v.string()),
        ordering: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(v.array(PersonListSchema)),
  getDrillersNames: oc
    .route({
      method: 'GET',
      path: '/drillers/names/',
      tags: ['drillers'],
      description: 'Search for a person in the Register',
    })
    .input(v.object({ search: v.optional(v.string()) }))
    .output(v.array(PersonNameSchema)),
  getDrillersPersonGuidFiles: oc
    .route({
      method: 'GET',
      path: '/drillers/{person_guid}/files/',
      tags: ['drillers'],
      description: 'list files found for the aquifer identified in the uri',
    })
    .input(v.object({ person_guid: v.string() }))
    .output(
      v.partial(
        v.object({
          private: v.array(v.partial(v.object({ name: v.string(), url: v.string() }))),
          public: v.array(v.partial(v.object({ name: v.string(), url: v.string() }))),
        }),
      ),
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
    .output(v.array(SurveySchema)),
  getWells: oc
    .route({
      method: 'GET',
      path: '/wells/',
      tags: ['wells'],
      description: 'returns a list of wells',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.pipe(v.string(), v.url())),
        previous: v.optional(v.pipe(v.string(), v.url())),
        results: v.array(WellListSchema),
      }),
    ),
  getWellsTags: oc
    .route({
      method: 'GET',
      path: '/wells/tags/',
      tags: ['wells'],
      description: 'seach for wells by tag or owner',
    })
    .input(v.object({ search: v.optional(v.string()), ordering: v.optional(v.string()) }))
    .output(v.array(WellTagSearchSchema)),
  getWellsTagFiles: oc
    .route({
      method: 'GET',
      path: '/wells/{tag}/files',
      tags: ['wells'],
      description: 'list files found for the well identified in the uri',
    })
    .input(v.object({ tag: v.string() }))
    .output(
      v.partial(
        v.object({
          private: v.array(v.partial(v.object({ name: v.string(), url: v.string() }))),
          public: v.array(v.partial(v.object({ name: v.string(), url: v.string() }))),
        }),
      ),
    ),
  getWellsWellTagNumber: oc
    .route({
      method: 'GET',
      path: '/wells/{well_tag_number}',
      tags: ['wells'],
      description: 'Return well detail.\nThis view is open to all, and has no permissions.',
    })
    .input(
      v.object({
        well_tag_number: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(WellDetailSchema),
}
