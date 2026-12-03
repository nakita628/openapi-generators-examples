import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { VillagerSchema } from '../components'

const t = initTRPC.create()

export const villagersRouter = t.router({
  getVillagers: t.procedure
    .input(
      v.partial(
        v.object({
          name: v.string(),
          species: v.picklist([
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
          personality: v.picklist([
            'lazy',
            'jock',
            'cranky',
            'smug',
            'normal',
            'peppy',
            'snooty',
            'sisterly',
          ]),
          game: v.array(
            v.picklist(['DNM', 'AC', 'E_PLUS', 'WW', 'CF', 'NL', 'WA', 'NH', 'FILM', 'HHD', 'PC']),
          ),
          birthmonth: v.string(),
          birthday: v.string(),
          nhdetails: v.string(),
          excludedetails: v.string(),
          thumbsize: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(v.array(VillagerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
