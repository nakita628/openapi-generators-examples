import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  get: oc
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
    ),
}
