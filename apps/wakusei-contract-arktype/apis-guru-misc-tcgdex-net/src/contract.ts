import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  CardResumeSchema,
  CardSchema,
  SerieResumeSchema,
  SerieSchema,
  SetResumeSchema,
  SetSchema,
  StringEndpointSchema,
} from './components'

export const contract = {
  getCards: oc
    .route({
      method: 'GET',
      path: '/cards',
      tags: ['cards'],
      summary: 'fetch the list of cards',
      description: 'desc',
    })
    .output(type(CardResumeSchema).array()),
  getCardsCardId: oc
    .route({
      method: 'GET',
      path: '/cards/{cardId}',
      tags: ['cards'],
      summary: 'Finds Card by Global ID',
      description: 'Find a defined card thatusing its global id',
      successDescription: 'successful operation',
    })
    .input(type({ cardId: type('string') }))
    .output(CardSchema),
  getCategories: oc
    .route({
      method: 'GET',
      path: '/categories',
      tags: ['filters'],
      successDescription: 'List cards categories',
    })
    .output(type('string[]')),
  getCategoriesCategory: oc
    .route({
      method: 'GET',
      path: '/categories/{category}',
      tags: ['filters'],
      successDescription: 'List cards with the category',
    })
    .input(type({ category: type('string') }))
    .output(StringEndpointSchema),
  getDexIds: oc
    .route({
      method: 'GET',
      path: '/dex-ids',
      tags: ['filters'],
      successDescription: 'List all possible Pokemon(s) Pokédex Ids that appeared in the TCG',
    })
    .output(type('string[]')),
  getDexIdsDexId: oc
    .route({
      method: 'GET',
      path: '/dex-ids/{dexId}',
      tags: ['filters'],
      successDescription: 'Get the cards containing the specified dexId',
    })
    .input(type({ dexId: type('string') }))
    .output(type(CardResumeSchema).array()),
  getEnergyTypes: oc
    .route({
      method: 'GET',
      path: '/energy-types',
      tags: ['filters'],
      successDescription: 'list the different Energy types an Energy card can have',
    })
    .output(type('string[]')),
  getEnergyTypesEnergyType: oc
    .route({
      method: 'GET',
      path: '/energy-types/{energy-type}',
      tags: ['filters'],
      successDescription: 'Get the Energy cards containing the specified energy-type',
    })
    .input(type({ 'energy-type': type('string') }))
    .output(type(CardResumeSchema).array()),
  getHp: oc
    .route({
      method: 'GET',
      path: '/hp',
      tags: ['filters'],
      successDescription: 'List all different possibilities number of HP a card can have',
    })
    .output(type('string[]')),
  getHpHp: oc
    .route({
      method: 'GET',
      path: '/hp/{hp}',
      tags: ['filters'],
      successDescription: 'Get the Pokémon cards containing specified number of HP',
    })
    .input(type({ hp: type('string') }))
    .output(StringEndpointSchema),
  getIllustrators: oc
    .route({
      method: 'GET',
      path: '/illustrators',
      tags: ['filters'],
      successDescription: 'Get all the Pokémon cards illustrators',
    })
    .output(type('string[]')),
  getIllustratorsIllustrator: oc
    .route({
      method: 'GET',
      path: '/illustrators/{illustrator}',
      tags: ['filters'],
      successDescription: 'Get the cards containing the specified illustrator',
    })
    .input(type({ illustrator: type('string') }))
    .output(StringEndpointSchema),
  getRarities: oc
    .route({
      method: 'GET',
      path: '/rarities',
      tags: ['filters'],
      successDescription: 'List cards rarities',
    })
    .output(type('string[]')),
  getRaritiesRarity: oc
    .route({
      method: 'GET',
      path: '/rarities/{rarity}',
      tags: ['filters'],
      successDescription: 'Get the cards containing the specified rarity',
    })
    .input(type({ rarity: type('string') }))
    .output(StringEndpointSchema),
  getRegulationMarks: oc
    .route({
      method: 'GET',
      path: '/regulation-marks',
      tags: ['filters'],
      successDescription: 'List the current regulation marks',
    })
    .output(type('string[]')),
  getRegulationMarksRegulationMark: oc
    .route({
      method: 'GET',
      path: '/regulation-marks/{regulation-mark}',
      tags: ['filters'],
      successDescription: 'Get every cards respecting the specified regulation-mark',
    })
    .input(type({ 'regulation-mark': type('string') }))
    .output(type(CardResumeSchema).array()),
  getRetreats: oc
    .route({
      method: 'GET',
      path: '/retreats',
      tags: ['filters'],
      successDescription: 'return the different number of retreats count',
    })
    .output(type('string[]')),
  getRetreatsRetreat: oc
    .route({
      method: 'GET',
      path: '/retreats/{retreat}',
      tags: ['filters'],
      successDescription: 'Get the cards containing the specified retreat count',
    })
    .input(type({ retreat: type('string') }))
    .output(StringEndpointSchema),
  getSeries: oc
    .route({
      method: 'GET',
      path: '/series',
      tags: ['filters'],
      successDescription: 'Successful request',
    })
    .output(type(SerieResumeSchema).array()),
  getSeriesSerie: oc
    .route({
      method: 'GET',
      path: '/series/{serie}',
      tags: ['filters'],
      successDescription: 'Success',
    })
    .input(type({ serie: type('string') }))
    .output(SerieSchema),
  getSets: oc
    .route({
      method: 'GET',
      path: '/sets',
      tags: ['filters'],
      successDescription: 'Successful request',
    })
    .output(type(SetResumeSchema).array()),
  getSetsSet: oc
    .route({ method: 'GET', path: '/sets/{set}', tags: ['filters'], successDescription: 'Success' })
    .input(type({ set: type('string') }))
    .output(SetSchema),
  getSetsSetCardLocalId: oc
    .route({
      method: 'GET',
      path: '/sets/{set}/{cardLocalId}',
      tags: ['cards'],
      successDescription: 'Success',
    })
    .input(type({ set: type('string'), cardLocalId: type('string') }))
    .output(CardSchema),
  getStages: oc
    .route({
      method: 'GET',
      path: '/stages',
      tags: ['filters'],
      successDescription: 'Get all the possible stages a Pokémon card can have',
    })
    .output(type('string[]')),
  getStagesStage: oc
    .route({
      method: 'GET',
      path: '/stages/{stage}',
      tags: ['filters'],
      successDescription: 'Get all the cards having the specified stage',
    })
    .input(type({ stage: type('string') }))
    .output(type(CardResumeSchema).array()),
  getSuffixes: oc
    .route({
      method: 'GET',
      path: '/suffixes',
      tags: ['filters'],
      successDescription: 'Get all the cards having the specified suffix',
    })
    .output(type('string[]')),
  getSuffixesSuffix: oc
    .route({
      method: 'GET',
      path: '/suffixes/{suffix}',
      tags: ['filters'],
      successDescription: 'Get all the cards having the specified stage suffix',
    })
    .input(type({ suffix: type('string') }))
    .output(type(CardResumeSchema).array()),
  getTrainerTypes: oc
    .route({
      method: 'GET',
      path: '/trainer-types',
      tags: ['filters'],
      successDescription: 'Get the different trainer-types',
    })
    .output(type('string[]')),
  getTrainerTypesTrainerType: oc
    .route({
      method: 'GET',
      path: '/trainer-types/{trainer-type}',
      tags: ['filters'],
      successDescription: 'Get the cards containing with the specified trainer-type',
    })
    .input(type({ 'trainer-type': type('string') }))
    .output(type(CardResumeSchema).array()),
  getTypes: oc
    .route({
      method: 'GET',
      path: '/types',
      tags: ['filters'],
      successDescription: 'List all possible cards types',
    })
    .output(type('string[]')),
  getTypesType: oc
    .route({
      method: 'GET',
      path: '/types/{type}',
      tags: ['filters'],
      successDescription: 'Get the cards containing the specified type',
    })
    .input(type({ type: type('string') }))
    .output(type(CardResumeSchema).array()),
  getVariants: oc
    .route({
      method: 'GET',
      path: '/variants',
      tags: ['filters'],
      successDescription: 'Get the different variants available',
    })
    .output(type('string[]')),
  getVariantsVariant: oc
    .route({
      method: 'GET',
      path: '/variants/{variant}',
      tags: ['filters'],
      successDescription: 'Get the cards available in the specified variant',
    })
    .input(type({ variant: type('string') }))
    .output(type(CardResumeSchema).array()),
}
