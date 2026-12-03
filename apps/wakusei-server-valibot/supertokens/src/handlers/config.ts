import { os } from '@orpc/server'
import * as v from 'valibot'
import { StatusOKSchema } from '../components'

export const getConfig = os
  .route({
    method: 'GET',
    path: '/config',
    tags: ['Core'],
    description: 'Get path to the loaded config file\n',
    successDescription: 'get api version',
  })
  .input(v.object({ pid: v.optional(v.pipe(v.string(), v.metadata({ examples: [21307] }))) }))
  .output(
    v.union([
      v.partial(
        v.object({
          status: StatusOKSchema,
          path: v.pipe(v.string(), v.metadata({ examples: ['/usr/lib/supertokens/config.yaml'] })),
        }),
      ),
      v.partial(v.object({ status: v.literal('NOT_ALLOWED') })),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
