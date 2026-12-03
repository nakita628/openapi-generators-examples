import { os } from '@orpc/server'
import * as v from 'valibot'
import { Example1Schema } from '../components'

export const getEurekaInfo = os
  .route({
    method: 'GET',
    path: '/eureka_info',
    tags: ['Device Info'],
    summary: 'Eureka Info',
    description:
      'This gives most of the device info. The GET parameter `param` is a comma separated list of json keys to fetch. Currently, these params are known: `version,audio,name,build_info,detail,device_info,net,wifi,setup,settings,opt_in,opencast,multizone,proxy,night_mode_params,user_eq,room_equalizer,sign,aogh,ultrasound,mesh`\n\nNested items can also be filtered using the dot notation. Example: `audio.digital`\n\nThe `options` GET parameter is always set to `detail` or `detail,sign`. `sign` signs the `nonce` and returns some value.\n\nThe `nonce` GET parameter is an integer value signed with needed (see `option` parameter above).',
  })
  .input(
    v.object({
      params: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'version,audio,name,build_info,detail,device_info,net,wifi,setup,settings,opt_in,opencast,multizone,proxy,night_mode_params,user_eq,room_equalizer,sign,aogh,ultrasound,mesh',
          ],
        }),
      ),
      options: v.pipe(v.string(), v.metadata({ examples: ['detail,sign'] })),
      nonce: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [1234512345] }),
      ),
    }),
  )
  .output(Example1Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
