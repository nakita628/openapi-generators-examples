import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      params: type('string'),
      options: type('string'),
      nonce: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(Example1Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
