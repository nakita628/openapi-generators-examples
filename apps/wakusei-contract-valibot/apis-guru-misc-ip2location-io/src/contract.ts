import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  get: oc
    .route({
      method: 'GET',
      path: '/',
      description: "Geolocate user's location information via IP address",
      successDescription: 'Get response from IP lookup',
    })
    .input(
      v.object({
        key: v.string(),
        ip: v.pipe(v.string(), v.metadata({ examples: ['8.8.8.8'] })),
        format: v.optional(v.picklist(['json', 'xml'])),
        lang: v.optional(
          v.picklist([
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
          ]),
        ),
      }),
    ),
}
