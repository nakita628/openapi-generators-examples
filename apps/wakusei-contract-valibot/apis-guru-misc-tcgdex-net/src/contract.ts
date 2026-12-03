import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
    .output(v.array(CardResumeSchema)),
  getCardsCardId: oc
    .route({
      method: 'GET',
      path: '/cards/{cardId}',
      tags: ['cards'],
      summary: 'Finds Card by Global ID',
      description: 'Find a defined card thatusing its global id',
      successDescription: 'successful operation',
    })
    .input(v.object({ cardId: v.string() }))
    .output(CardSchema),
  getCategories: oc
    .route({
      method: 'GET',
      path: '/categories',
      tags: ['filters'],
      successDescription: 'List cards categories',
    })
    .output(v.array(v.string())),
  getCategoriesCategory: oc
    .route({
      method: 'GET',
      path: '/categories/{category}',
      tags: ['filters'],
      successDescription: 'List cards with the category',
    })
    .input(v.object({ category: v.string() }))
    .output(StringEndpointSchema),
  getDexIds: oc
    .route({
      method: 'GET',
      path: '/dex-ids',
      tags: ['filters'],
      successDescription: 'List all possible Pokemon(s) Pokédex Ids that appeared in the TCG',
    })
    .output(v.array(v.string())),
  getDexIdsDexId: oc
    .route({
      method: 'GET',
      path: '/dex-ids/{dexId}',
      tags: ['filters'],
      successDescription: 'Get the cards containing the specified dexId',
    })
    .input(v.object({ dexId: v.string() }))
    .output(v.array(CardResumeSchema)),
  getEnergyTypes: oc
    .route({
      method: 'GET',
      path: '/energy-types',
      tags: ['filters'],
      successDescription: 'list the different Energy types an Energy card can have',
    })
    .output(v.array(v.string())),
  getEnergyTypesEnergyType: oc
    .route({
      method: 'GET',
      path: '/energy-types/{energy-type}',
      tags: ['filters'],
      successDescription: 'Get the Energy cards containing the specified energy-type',
    })
    .input(v.object({ 'energy-type': v.string() }))
    .output(v.array(CardResumeSchema)),
  getHp: oc
    .route({
      method: 'GET',
      path: '/hp',
      tags: ['filters'],
      successDescription: 'List all different possibilities number of HP a card can have',
    })
    .output(v.array(v.string())),
  getHpHp: oc
    .route({
      method: 'GET',
      path: '/hp/{hp}',
      tags: ['filters'],
      successDescription: 'Get the Pokémon cards containing specified number of HP',
    })
    .input(v.object({ hp: v.string() }))
    .output(StringEndpointSchema),
  getIllustrators: oc
    .route({
      method: 'GET',
      path: '/illustrators',
      tags: ['filters'],
      successDescription: 'Get all the Pokémon cards illustrators',
    })
    .output(v.array(v.string())),
  getIllustratorsIllustrator: oc
    .route({
      method: 'GET',
      path: '/illustrators/{illustrator}',
      tags: ['filters'],
      successDescription: 'Get the cards containing the specified illustrator',
    })
    .input(v.object({ illustrator: v.string() }))
    .output(StringEndpointSchema),
  getRarities: oc
    .route({
      method: 'GET',
      path: '/rarities',
      tags: ['filters'],
      successDescription: 'List cards rarities',
    })
    .output(v.array(v.string())),
  getRaritiesRarity: oc
    .route({
      method: 'GET',
      path: '/rarities/{rarity}',
      tags: ['filters'],
      successDescription: 'Get the cards containing the specified rarity',
    })
    .input(v.object({ rarity: v.string() }))
    .output(StringEndpointSchema),
  getRegulationMarks: oc
    .route({
      method: 'GET',
      path: '/regulation-marks',
      tags: ['filters'],
      successDescription: 'List the current regulation marks',
    })
    .output(v.array(v.string())),
  getRegulationMarksRegulationMark: oc
    .route({
      method: 'GET',
      path: '/regulation-marks/{regulation-mark}',
      tags: ['filters'],
      successDescription: 'Get every cards respecting the specified regulation-mark',
    })
    .input(v.object({ 'regulation-mark': v.string() }))
    .output(v.array(CardResumeSchema)),
  getRetreats: oc
    .route({
      method: 'GET',
      path: '/retreats',
      tags: ['filters'],
      successDescription: 'return the different number of retreats count',
    })
    .output(v.array(v.string())),
  getRetreatsRetreat: oc
    .route({
      method: 'GET',
      path: '/retreats/{retreat}',
      tags: ['filters'],
      successDescription: 'Get the cards containing the specified retreat count',
    })
    .input(v.object({ retreat: v.string() }))
    .output(StringEndpointSchema),
  getSeries: oc
    .route({
      method: 'GET',
      path: '/series',
      tags: ['filters'],
      successDescription: 'Successful request',
    })
    .output(v.array(SerieResumeSchema)),
  getSeriesSerie: oc
    .route({
      method: 'GET',
      path: '/series/{serie}',
      tags: ['filters'],
      successDescription: 'Success',
    })
    .input(v.object({ serie: v.string() }))
    .output(SerieSchema),
  getSets: oc
    .route({
      method: 'GET',
      path: '/sets',
      tags: ['filters'],
      successDescription: 'Successful request',
    })
    .output(v.array(SetResumeSchema)),
  getSetsSet: oc
    .route({ method: 'GET', path: '/sets/{set}', tags: ['filters'], successDescription: 'Success' })
    .input(v.object({ set: v.string() }))
    .output(SetSchema),
  getSetsSetCardLocalId: oc
    .route({
      method: 'GET',
      path: '/sets/{set}/{cardLocalId}',
      tags: ['cards'],
      successDescription: 'Success',
    })
    .input(v.object({ set: v.string(), cardLocalId: v.string() }))
    .output(CardSchema),
  getStages: oc
    .route({
      method: 'GET',
      path: '/stages',
      tags: ['filters'],
      successDescription: 'Get all the possible stages a Pokémon card can have',
    })
    .output(v.array(v.string())),
  getStagesStage: oc
    .route({
      method: 'GET',
      path: '/stages/{stage}',
      tags: ['filters'],
      successDescription: 'Get all the cards having the specified stage',
    })
    .input(v.object({ stage: v.string() }))
    .output(v.array(CardResumeSchema)),
  getSuffixes: oc
    .route({
      method: 'GET',
      path: '/suffixes',
      tags: ['filters'],
      successDescription: 'Get all the cards having the specified suffix',
    })
    .output(v.array(v.string())),
  getSuffixesSuffix: oc
    .route({
      method: 'GET',
      path: '/suffixes/{suffix}',
      tags: ['filters'],
      successDescription: 'Get all the cards having the specified stage suffix',
    })
    .input(v.object({ suffix: v.string() }))
    .output(v.array(CardResumeSchema)),
  getTrainerTypes: oc
    .route({
      method: 'GET',
      path: '/trainer-types',
      tags: ['filters'],
      successDescription: 'Get the different trainer-types',
    })
    .output(v.array(v.string())),
  getTrainerTypesTrainerType: oc
    .route({
      method: 'GET',
      path: '/trainer-types/{trainer-type}',
      tags: ['filters'],
      successDescription: 'Get the cards containing with the specified trainer-type',
    })
    .input(v.object({ 'trainer-type': v.string() }))
    .output(v.array(CardResumeSchema)),
  getTypes: oc
    .route({
      method: 'GET',
      path: '/types',
      tags: ['filters'],
      successDescription: 'List all possible cards types',
    })
    .output(v.array(v.string())),
  getTypesType: oc
    .route({
      method: 'GET',
      path: '/types/{type}',
      tags: ['filters'],
      successDescription: 'Get the cards containing the specified type',
    })
    .input(v.object({ type: v.string() }))
    .output(v.array(CardResumeSchema)),
  getVariants: oc
    .route({
      method: 'GET',
      path: '/variants',
      tags: ['filters'],
      successDescription: 'Get the different variants available',
    })
    .output(v.array(v.string())),
  getVariantsVariant: oc
    .route({
      method: 'GET',
      path: '/variants/{variant}',
      tags: ['filters'],
      successDescription: 'Get the cards available in the specified variant',
    })
    .input(v.object({ variant: v.string() }))
    .output(v.array(CardResumeSchema)),
}
