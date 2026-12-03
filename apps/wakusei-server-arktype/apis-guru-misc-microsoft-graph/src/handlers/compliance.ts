import { os } from '@orpc/server'
import { type } from 'arktype'
import { MicrosoftGraphComplianceSchema } from '../components'

export const getCompliance = os
  .route({
    method: 'GET',
    path: '/compliance',
    tags: ['compliance.compliance'],
    summary: 'Get compliance',
  })
  .input(
    type({
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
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
