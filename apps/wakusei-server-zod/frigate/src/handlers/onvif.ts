import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      host: z.string().exactOptional(),
      port: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(80)
        .exactOptional(),
      username: z.string().default('').exactOptional(),
      password: z.string().default('').exactOptional(),
      test: z.stringbool().default(false).exactOptional(),
      auth_type: z.string().default('basic').exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
