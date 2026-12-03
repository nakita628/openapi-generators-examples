import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  get: oc
    .route({
      method: 'GET',
      path: '/',
      description: "Geolocate user's location information via IP address",
      successDescription: 'Get response from IP lookup',
    })
    .input(
      z.object({
        key: z.string(),
        ip: z.string().meta({ examples: ['8.8.8.8'] }),
        format: z.enum(['json', 'xml']).exactOptional(),
        lang: z
          .enum([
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
          ])
          .exactOptional(),
      }),
    ),
}
