import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const avatarsRouter = t.router({
  getAvatarsBrowsersCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.Literals([
            'aa',
            'an',
            'ch',
            'ci',
            'cm',
            'cr',
            'ff',
            'sf',
            'mf',
            'ps',
            'oi',
            'om',
            'op',
            'on',
          ]),
          width: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          height: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          quality: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(-1)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAvatarsCreditCardsCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.Literals([
            'amex',
            'argencard',
            'cabal',
            'cencosud',
            'diners',
            'discover',
            'elo',
            'hipercard',
            'jcb',
            'mastercard',
            'naranja',
            'targeta-shopping',
            'unionpay',
            'visa',
            'mir',
            'maestro',
            'rupay',
          ]),
          width: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          height: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          quality: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(-1)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAvatarsFavicon: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAvatarsFlagsCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.Literals([
            'af',
            'ao',
            'al',
            'ad',
            'ae',
            'ar',
            'am',
            'ag',
            'au',
            'at',
            'az',
            'bi',
            'be',
            'bj',
            'bf',
            'bd',
            'bg',
            'bh',
            'bs',
            'ba',
            'by',
            'bz',
            'bo',
            'br',
            'bb',
            'bn',
            'bt',
            'bw',
            'cf',
            'ca',
            'ch',
            'cl',
            'cn',
            'ci',
            'cm',
            'cd',
            'cg',
            'co',
            'km',
            'cv',
            'cr',
            'cu',
            'cy',
            'cz',
            'de',
            'dj',
            'dm',
            'dk',
            'do',
            'dz',
            'ec',
            'eg',
            'er',
            'es',
            'ee',
            'et',
            'fi',
            'fj',
            'fr',
            'fm',
            'ga',
            'gb',
            'ge',
            'gh',
            'gn',
            'gm',
            'gw',
            'gq',
            'gr',
            'gd',
            'gt',
            'gy',
            'hn',
            'hr',
            'ht',
            'hu',
            'id',
            'in',
            'ie',
            'ir',
            'iq',
            'is',
            'il',
            'it',
            'jm',
            'jo',
            'jp',
            'kz',
            'ke',
            'kg',
            'kh',
            'ki',
            'kn',
            'kr',
            'kw',
            'la',
            'lb',
            'lr',
            'ly',
            'lc',
            'li',
            'lk',
            'ls',
            'lt',
            'lu',
            'lv',
            'ma',
            'mc',
            'md',
            'mg',
            'mv',
            'mx',
            'mh',
            'mk',
            'ml',
            'mt',
            'mm',
            'me',
            'mn',
            'mz',
            'mr',
            'mu',
            'mw',
            'my',
            'na',
            'ne',
            'ng',
            'ni',
            'nl',
            'no',
            'np',
            'nr',
            'nz',
            'om',
            'pk',
            'pa',
            'pe',
            'ph',
            'pw',
            'pg',
            'pl',
            'pf',
            'kp',
            'pt',
            'py',
            'qa',
            'ro',
            'ru',
            'rw',
            'sa',
            'sd',
            'sn',
            'sg',
            'sb',
            'sl',
            'sv',
            'sm',
            'so',
            'rs',
            'ss',
            'st',
            'sr',
            'sk',
            'si',
            'se',
            'sz',
            'sc',
            'sy',
            'td',
            'tg',
            'th',
            'tj',
            'tm',
            'tl',
            'to',
            'tt',
            'tn',
            'tr',
            'tv',
            'tz',
            'ug',
            'ua',
            'uy',
            'us',
            'uz',
            'va',
            'vc',
            've',
            'vn',
            'vu',
            'ws',
            'ye',
            'za',
            'zm',
            'zw',
          ]),
          width: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          height: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          quality: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(-1)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAvatarsImage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          width: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(400)),
          ),
          height: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(400)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAvatarsInitials: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          width: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(500)),
          ),
          height: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(500)),
          ),
          background: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAvatarsQr: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          text: Schema.String,
          size: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(400)),
          ),
          margin: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          download: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
