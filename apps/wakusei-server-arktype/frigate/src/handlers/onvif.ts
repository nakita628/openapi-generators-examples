import { os } from '@orpc/server'
import { type } from 'arktype'

export const getOnvifProbe = os
  .route({
    method: 'GET',
    path: '/onvif/probe',
    tags: ['Camera'],
    summary: 'Probe ONVIF device',
    description:
      '**Access:** Admin role required.\n\nProbe an ONVIF device to determine capabilities and optionally test available stream URIs. Query params: host (required), port (default 80), username, password, test (boolean), auth_type (basic or digest, default basic).',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      'host?': type('string'),
      'port?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'username?': type('string'),
      'password?': type('string'),
      'test?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'auth_type?': type('string'),
    }),
  )
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
