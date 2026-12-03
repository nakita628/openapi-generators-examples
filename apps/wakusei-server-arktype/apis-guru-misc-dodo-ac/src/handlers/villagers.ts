import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'name?': type('string'),
      'species?': type.enumerated(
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
      ),
      'personality?': type(
        "'lazy' | 'jock' | 'cranky' | 'smug' | 'normal' | 'peppy' | 'snooty' | 'sisterly'",
      ),
      'game?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'DNM' | 'AC' | 'E_PLUS' | 'WW' | 'CF' | 'NL' | 'WA' | 'NH' | 'FILM' | 'HHD' | 'PC'",
        ).array(),
      ),
      'birthmonth?': type('string'),
      'birthday?': type('string'),
      'nhdetails?': type('string'),
      'excludedetails?': type('string'),
      'thumbsize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(VillagerSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
