import { os } from '@orpc/server'
import * as v from 'valibot'
import { VillagerSchema } from '../components'

export const getVillagers = os
  .route({
    method: 'GET',
    path: '/villagers',
    summary: 'Villagers',
    description:
      'This endpoint retrieves villager information from the entire *Animal Crossing* series, with the option to filter by species, personality, game, and/or birthday. Filters use the AND operator (e.g. asking for villagers who have species `frog` and personality `smug` will return all smug frogs). Note that villagers only include the animals that act as residents. Special characters, such as Tom Nook and Isabelle, are not accessed through this endpoint.',
    successDescription: 'A JSON array of villagers.',
  })
  .input(
    v.object({
      name: v.optional(v.string()),
      species: v.optional(
        v.picklist([
          'alligator',
          'anteater',
          'bear',
          'bird',
          'bull',
          'cat',
          'cub',
          'chicken',
          'cow',
          'deer',
          'dog',
          'duck',
          'eagle',
          'elephant',
          'frog',
          'goat',
          'gorilla',
          'hamster',
          'hippo',
          'horse',
          'koala',
          'kangaroo',
          'lion',
          'monkey',
          'mouse',
          'octopus',
          'ostrich',
          'penguin',
          'pig',
          'rabbit',
          'rhino',
          'sheep',
          'squirrel',
          'tiger',
          'wolf',
        ]),
      ),
      personality: v.optional(
        v.picklist(['lazy', 'jock', 'cranky', 'smug', 'normal', 'peppy', 'snooty', 'sisterly']),
      ),
      game: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist(['DNM', 'AC', 'E_PLUS', 'WW', 'CF', 'NL', 'WA', 'NH', 'FILM', 'HHD', 'PC']),
          ),
        ),
      ),
      birthmonth: v.optional(v.string()),
      birthday: v.optional(v.string()),
      nhdetails: v.optional(v.string()),
      excludedetails: v.optional(v.string()),
      thumbsize: v.optional(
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
  .output(v.array(VillagerSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
