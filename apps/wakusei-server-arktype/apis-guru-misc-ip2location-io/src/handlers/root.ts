import { os } from '@orpc/server'
import { type } from 'arktype'

export const get = os
  .route({
    method: 'GET',
    path: '/',
    description: "Geolocate user's location information via IP address",
    successDescription: 'Get response from IP lookup',
  })
  .input(
    type({
      key: type('string'),
      ip: type('string'),
      'format?': type("'json' | 'xml'"),
      'lang?': type.enumerated(
        'ar',
        'cs',
        'da',
        'de',
        'en',
        'es',
        'et',
        'fi',
        'fr',
        'ga',
        'it',
        'ja',
        'ko',
        'ms',
        'nl',
        'pt',
        'ru',
        'sv',
        'tr',
        'vi',
        'zh-cn',
        'zh-tw',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
