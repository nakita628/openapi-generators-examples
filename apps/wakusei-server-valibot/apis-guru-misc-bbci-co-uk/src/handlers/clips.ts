import { os } from '@orpc/server'
import * as v from 'valibot'
import { IblSchema } from '../components'

export const getClipsPid = os
  .route({
    method: 'GET',
    path: '/clips/{pid}',
    tags: ['Episodes'],
    summary: 'Get Clips',
    description: 'Get Clips',
    successDescription: 'Default response',
  })
  .input(
    v.object({
      pid: v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
      rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
      availability: v.optional(v.picklist(['all', 'available']), 'available'),
    }),
  )
  .output(IblSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
