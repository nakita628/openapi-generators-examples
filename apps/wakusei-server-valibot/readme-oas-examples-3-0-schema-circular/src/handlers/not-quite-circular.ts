import { os } from '@orpc/server'
import * as v from 'valibot'
import { ZoneRulesSchema } from '../components'

export const postNotQuiteCircular = os
  .route({
    method: 'POST',
    path: '/not-quite-circular',
    description:
      'This is a schema that is technically circular, but not in a way that will cause infinite recursion when processing it.',
    successDescription: 'successful operation',
  })
  .input(v.partial(v.object({ rules: ZoneRulesSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
