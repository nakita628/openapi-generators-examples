import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url',
        'previous?': 'string.url',
        results: type(AquiferDemandSchema).array(),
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
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url',
        'previous?': 'string.url',
        results: type(AquiferMaterialSchema).array(),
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
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url',
        'previous?': 'string.url',
        results: type(AquiferProductivitySchema).array(),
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
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url',
        'previous?': 'string.url',
        results: type(QualityConcernSchema).array(),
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
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url',
        'previous?': 'string.url',
        results: type(AquiferSubtypeSchema).array(),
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
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url',
        'previous?': 'string.url',
        results: type(AquiferVulnerabilitySchema).array(),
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
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url',
        'previous?': 'string.url',
        results: type(WaterUseSchema).array(),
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
      type({
        'aquifer_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'ordering?': type('string'),
        'search?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url',
        'previous?': 'string.url',
        results: type(AquiferSchema).array(),
      }),
    ),
  getAquifersNames: oc
    .route({
      method: 'GET',
      path: '/aquifers/names/',
      tags: ['aquifers'],
      description: 'List all aquifers in a simplified format',
    })
    .input(type({ 'search?': type('string') }))
    .output(type(AquiferSerializerBasicSchema).array()),
  getAquifersAquiferId: oc
    .route({
      method: 'GET',
      path: '/aquifers/{aquifer_id}/',
      tags: ['aquifers'],
      description: 'return details of aquifers',
    })
    .input(
      type({
        aquifer_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
    .input(type({ aquifer_id: type('string') }))
    .output(
      type({
        'private?': type(type({ 'name?': 'string', 'url?': 'string' })).array(),
        'public?': type(type({ 'name?': 'string', 'url?': 'string' })).array(),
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
    .output(type(CityListSchema).array()),
  getCitiesInstallers: oc
    .route({
      method: 'GET',
      path: '/cities/installers/',
      tags: ['cities'],
      description:
        'returns a list of cities with a qualified, registered operator (driller or installer)',
    })
    .output(type(CityListSchema).array()),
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
      type({
        'search?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(PersonListSchema).array()),
  getDrillersNames: oc
    .route({
      method: 'GET',
      path: '/drillers/names/',
      tags: ['drillers'],
      description: 'Search for a person in the Register',
    })
    .input(type({ 'search?': type('string') }))
    .output(type(PersonNameSchema).array()),
  getDrillersPersonGuidFiles: oc
    .route({
      method: 'GET',
      path: '/drillers/{person_guid}/files/',
      tags: ['drillers'],
      description: 'list files found for the aquifer identified in the uri',
    })
    .input(type({ person_guid: type('string') }))
    .output(
      type({
        'private?': type(type({ 'name?': 'string', 'url?': 'string' })).array(),
        'public?': type(type({ 'name?': 'string', 'url?': 'string' })).array(),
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
    .output(type(SurveySchema).array()),
  getWells: oc
    .route({
      method: 'GET',
      path: '/wells/',
      tags: ['wells'],
      description: 'returns a list of wells',
    })
    .input(
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url',
        'previous?': 'string.url',
        results: type(WellListSchema).array(),
      }),
    ),
  getWellsTags: oc
    .route({
      method: 'GET',
      path: '/wells/tags/',
      tags: ['wells'],
      description: 'seach for wells by tag or owner',
    })
    .input(type({ 'search?': type('string'), 'ordering?': type('string') }))
    .output(type(WellTagSearchSchema).array()),
  getWellsTagFiles: oc
    .route({
      method: 'GET',
      path: '/wells/{tag}/files',
      tags: ['wells'],
      description: 'list files found for the well identified in the uri',
    })
    .input(type({ tag: type('string') }))
    .output(
      type({
        'private?': type(type({ 'name?': 'string', 'url?': 'string' })).array(),
        'public?': type(type({ 'name?': 'string', 'url?': 'string' })).array(),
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
      type({
        well_tag_number: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(WellDetailSchema),
}
