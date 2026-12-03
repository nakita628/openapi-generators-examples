import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      name: z.string().exactOptional(),
      species: z
        .enum([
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
        ])
        .exactOptional(),
      personality: z
        .enum(['lazy', 'jock', 'cranky', 'smug', 'normal', 'peppy', 'snooty', 'sisterly'])
        .exactOptional(),
      game: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.enum(['DNM', 'AC', 'E_PLUS', 'WW', 'CF', 'NL', 'WA', 'NH', 'FILM', 'HHD', 'PC']),
          ),
        )
        .exactOptional(),
      birthmonth: z.string().exactOptional(),
      birthday: z.string().exactOptional(),
      nhdetails: z.string().exactOptional(),
      excludedetails: z.string().exactOptional(),
      thumbsize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(VillagerSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
