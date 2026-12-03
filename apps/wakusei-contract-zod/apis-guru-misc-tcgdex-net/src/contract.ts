import { oc } from '@orpc/contract'
import * as z from 'zod'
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
    .output(z.array(CardResumeSchema)),
  getCardsCardId: oc
    .route({
      method: 'GET',
      path: '/cards/{cardId}',
      tags: ['cards'],
      summary: 'Finds Card by Global ID',
      description: 'Find a defined card thatusing its global id',
      successDescription: 'successful operation',
    })
    .input(z.object({ cardId: z.string() }))
    .output(CardSchema),
  getCategories: oc
    .route({
      method: 'GET',
      path: '/categories',
      tags: ['filters'],
      successDescription: 'List cards categories',
    })
    .output(z.array(z.string())),
  getCategoriesCategory: oc
    .route({
      method: 'GET',
      path: '/categories/{category}',
      tags: ['filters'],
      successDescription: 'List cards with the category',
    })
    .input(z.object({ category: z.string() }))
    .output(StringEndpointSchema),
  getDexIds: oc
    .route({
      method: 'GET',
      path: '/dex-ids',
      tags: ['filters'],
      successDescription: 'List all possible Pokemon(s) Pokédex Ids that appeared in the TCG',
    })
    .output(z.array(z.string())),
  getDexIdsDexId: oc
    .route({
      method: 'GET',
      path: '/dex-ids/{dexId}',
      tags: ['filters'],
      successDescription: 'Get the cards containing the specified dexId',
    })
    .input(z.object({ dexId: z.string() }))
    .output(z.array(CardResumeSchema)),
  getEnergyTypes: oc
    .route({
      method: 'GET',
      path: '/energy-types',
      tags: ['filters'],
      successDescription: 'list the different Energy types an Energy card can have',
    })
    .output(z.array(z.string())),
  getEnergyTypesEnergyType: oc
    .route({
      method: 'GET',
      path: '/energy-types/{energy-type}',
      tags: ['filters'],
      successDescription: 'Get the Energy cards containing the specified energy-type',
    })
    .input(z.object({ 'energy-type': z.string() }))
    .output(z.array(CardResumeSchema)),
  getHp: oc
    .route({
      method: 'GET',
      path: '/hp',
      tags: ['filters'],
      successDescription: 'List all different possibilities number of HP a card can have',
    })
    .output(z.array(z.string())),
  getHpHp: oc
    .route({
      method: 'GET',
      path: '/hp/{hp}',
      tags: ['filters'],
      successDescription: 'Get the Pokémon cards containing specified number of HP',
    })
    .input(z.object({ hp: z.string() }))
    .output(StringEndpointSchema),
  getIllustrators: oc
    .route({
      method: 'GET',
      path: '/illustrators',
      tags: ['filters'],
      successDescription: 'Get all the Pokémon cards illustrators',
    })
    .output(z.array(z.string())),
  getIllustratorsIllustrator: oc
    .route({
      method: 'GET',
      path: '/illustrators/{illustrator}',
      tags: ['filters'],
      successDescription: 'Get the cards containing the specified illustrator',
    })
    .input(z.object({ illustrator: z.string() }))
    .output(StringEndpointSchema),
  getRarities: oc
    .route({
      method: 'GET',
      path: '/rarities',
      tags: ['filters'],
      successDescription: 'List cards rarities',
    })
    .output(z.array(z.string())),
  getRaritiesRarity: oc
    .route({
      method: 'GET',
      path: '/rarities/{rarity}',
      tags: ['filters'],
      successDescription: 'Get the cards containing the specified rarity',
    })
    .input(z.object({ rarity: z.string() }))
    .output(StringEndpointSchema),
  getRegulationMarks: oc
    .route({
      method: 'GET',
      path: '/regulation-marks',
      tags: ['filters'],
      successDescription: 'List the current regulation marks',
    })
    .output(z.array(z.string())),
  getRegulationMarksRegulationMark: oc
    .route({
      method: 'GET',
      path: '/regulation-marks/{regulation-mark}',
      tags: ['filters'],
      successDescription: 'Get every cards respecting the specified regulation-mark',
    })
    .input(z.object({ 'regulation-mark': z.string() }))
    .output(z.array(CardResumeSchema)),
  getRetreats: oc
    .route({
      method: 'GET',
      path: '/retreats',
      tags: ['filters'],
      successDescription: 'return the different number of retreats count',
    })
    .output(z.array(z.string())),
  getRetreatsRetreat: oc
    .route({
      method: 'GET',
      path: '/retreats/{retreat}',
      tags: ['filters'],
      successDescription: 'Get the cards containing the specified retreat count',
    })
    .input(z.object({ retreat: z.string() }))
    .output(StringEndpointSchema),
  getSeries: oc
    .route({
      method: 'GET',
      path: '/series',
      tags: ['filters'],
      successDescription: 'Successful request',
    })
    .output(z.array(SerieResumeSchema)),
  getSeriesSerie: oc
    .route({
      method: 'GET',
      path: '/series/{serie}',
      tags: ['filters'],
      successDescription: 'Success',
    })
    .input(z.object({ serie: z.string() }))
    .output(SerieSchema),
  getSets: oc
    .route({
      method: 'GET',
      path: '/sets',
      tags: ['filters'],
      successDescription: 'Successful request',
    })
    .output(z.array(SetResumeSchema)),
  getSetsSet: oc
    .route({ method: 'GET', path: '/sets/{set}', tags: ['filters'], successDescription: 'Success' })
    .input(z.object({ set: z.string() }))
    .output(SetSchema),
  getSetsSetCardLocalId: oc
    .route({
      method: 'GET',
      path: '/sets/{set}/{cardLocalId}',
      tags: ['cards'],
      successDescription: 'Success',
    })
    .input(z.object({ set: z.string(), cardLocalId: z.string() }))
    .output(CardSchema),
  getStages: oc
    .route({
      method: 'GET',
      path: '/stages',
      tags: ['filters'],
      successDescription: 'Get all the possible stages a Pokémon card can have',
    })
    .output(z.array(z.string())),
  getStagesStage: oc
    .route({
      method: 'GET',
      path: '/stages/{stage}',
      tags: ['filters'],
      successDescription: 'Get all the cards having the specified stage',
    })
    .input(z.object({ stage: z.string() }))
    .output(z.array(CardResumeSchema)),
  getSuffixes: oc
    .route({
      method: 'GET',
      path: '/suffixes',
      tags: ['filters'],
      successDescription: 'Get all the cards having the specified suffix',
    })
    .output(z.array(z.string())),
  getSuffixesSuffix: oc
    .route({
      method: 'GET',
      path: '/suffixes/{suffix}',
      tags: ['filters'],
      successDescription: 'Get all the cards having the specified stage suffix',
    })
    .input(z.object({ suffix: z.string() }))
    .output(z.array(CardResumeSchema)),
  getTrainerTypes: oc
    .route({
      method: 'GET',
      path: '/trainer-types',
      tags: ['filters'],
      successDescription: 'Get the different trainer-types',
    })
    .output(z.array(z.string())),
  getTrainerTypesTrainerType: oc
    .route({
      method: 'GET',
      path: '/trainer-types/{trainer-type}',
      tags: ['filters'],
      successDescription: 'Get the cards containing with the specified trainer-type',
    })
    .input(z.object({ 'trainer-type': z.string() }))
    .output(z.array(CardResumeSchema)),
  getTypes: oc
    .route({
      method: 'GET',
      path: '/types',
      tags: ['filters'],
      successDescription: 'List all possible cards types',
    })
    .output(z.array(z.string())),
  getTypesType: oc
    .route({
      method: 'GET',
      path: '/types/{type}',
      tags: ['filters'],
      successDescription: 'Get the cards containing the specified type',
    })
    .input(z.object({ type: z.string() }))
    .output(z.array(CardResumeSchema)),
  getVariants: oc
    .route({
      method: 'GET',
      path: '/variants',
      tags: ['filters'],
      successDescription: 'Get the different variants available',
    })
    .output(z.array(z.string())),
  getVariantsVariant: oc
    .route({
      method: 'GET',
      path: '/variants/{variant}',
      tags: ['filters'],
      successDescription: 'Get the cards available in the specified variant',
    })
    .input(z.object({ variant: z.string() }))
    .output(z.array(CardResumeSchema)),
}
