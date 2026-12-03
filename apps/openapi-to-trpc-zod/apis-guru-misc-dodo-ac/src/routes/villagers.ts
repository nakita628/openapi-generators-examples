import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { VillagerSchema } from '../components'

const t = initTRPC.create()

export const villagersRouter = t.router({
  getVillagers: t.procedure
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
          .array(z.enum(['DNM', 'AC', 'E_PLUS', 'WW', 'CF', 'NL', 'WA', 'NH', 'FILM', 'HHD', 'PC']))
          .exactOptional(),
        birthmonth: z.string().exactOptional(),
        birthday: z.string().exactOptional(),
        nhdetails: z.string().exactOptional(),
        excludedetails: z.string().exactOptional(),
        thumbsize: z.int().exactOptional(),
      }),
    )
    .output(z.array(VillagerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
