import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      pid: type('string')
        .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
        .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
      rights: type("'mobile' | 'tv' | 'web'"),
      availability: type("'all' | 'available'"),
    }),
  )
  .output(IblSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
