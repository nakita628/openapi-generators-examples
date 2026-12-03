import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { VillagerSchema } from '../components'

const t = initTRPC.create()

export const villagersRouter = t.router({
  getVillagers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          species: Schema.optionalKey(
            Schema.Literals([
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
          personality: Schema.optionalKey(
            Schema.Literals([
              'lazy',
              'jock',
              'cranky',
              'smug',
              'normal',
              'peppy',
              'snooty',
              'sisterly',
            ]),
          ),
          game: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'DNM',
                'AC',
                'E_PLUS',
                'WW',
                'CF',
                'NL',
                'WA',
                'NH',
                'FILM',
                'HHD',
                'PC',
              ]),
            ),
          ),
          birthmonth: Schema.optionalKey(Schema.String),
          birthday: Schema.optionalKey(Schema.String),
          nhdetails: Schema.optionalKey(Schema.String),
          excludedetails: Schema.optionalKey(Schema.String),
          thumbsize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(VillagerSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
