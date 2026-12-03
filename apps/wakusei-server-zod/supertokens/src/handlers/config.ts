import { os } from '@orpc/server'
import * as z from 'zod'
import { StatusOKSchema } from '../components'

export const getConfig = os
  .route({
    method: 'GET',
    path: '/config',
    tags: ['Core'],
    description: 'Get path to the loaded config file\n',
    successDescription: 'get api version',
  })
  .input(
    z.object({
      pid: z
        .string()
        .meta({ examples: [21307] })
        .exactOptional(),
    }),
  )
  .output(
    z.xor([
      z.object({
        status: StatusOKSchema.exactOptional(),
        path: z
          .string()
          .meta({ examples: ['/usr/lib/supertokens/config.yaml'] })
          .exactOptional(),
      }),
      z.object({ status: z.literal('NOT_ALLOWED').exactOptional() }),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
