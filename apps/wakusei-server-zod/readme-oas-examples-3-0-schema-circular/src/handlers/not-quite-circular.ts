import { os } from '@orpc/server'
import * as z from 'zod'
import { ZoneRulesSchema } from '../components'

export const postNotQuiteCircular = os
  .route({
    method: 'POST',
    path: '/not-quite-circular',
    description:
      'This is a schema that is technically circular, but not in a way that will cause infinite recursion when processing it.',
    successDescription: 'successful operation',
  })
  .input(z.object({ rules: ZoneRulesSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
