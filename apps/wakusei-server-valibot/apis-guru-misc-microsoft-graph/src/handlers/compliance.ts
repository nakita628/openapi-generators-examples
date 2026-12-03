import { os } from '@orpc/server'
import * as v from 'valibot'
import { MicrosoftGraphComplianceSchema } from '../components'

export const getCompliance = os
  .route({
    method: 'GET',
    path: '/compliance',
    tags: ['compliance.compliance'],
    summary: 'Get compliance',
  })
  .input(
    v.object({
      $select: v.optional(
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
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCompliance = os
  .route({
    method: 'PATCH',
    path: '/compliance',
    tags: ['compliance.compliance'],
    summary: 'Update compliance',
  })
  .input(MicrosoftGraphComplianceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
