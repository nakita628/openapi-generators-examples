import { os } from '@orpc/server'
import * as v from 'valibot'
import { PlanSchema } from '../components'

export const getPlansId = os
  .route({
    method: 'GET',
    path: '/plans/{id}',
    tags: ['content'],
    description: 'Returns the details of a Plan with the specified id.',
    successDescription: 'The Plan requested.',
  })
  .input(
    v.object({
      id: v.string(),
      device: v.optional(v.optional(v.string(), 'web_browser')),
      sub: v.optional(v.string()),
      segments: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      ff: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
        ),
      ),
      lang: v.optional(v.string()),
    }),
  )
  .output(PlanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
