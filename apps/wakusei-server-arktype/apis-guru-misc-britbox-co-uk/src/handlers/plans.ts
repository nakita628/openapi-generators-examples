import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      id: type('string'),
      'device?': type('string'),
      'sub?': type('string'),
      'segments?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'ff?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        ),
      ),
      'lang?': type('string'),
    }),
  )
  .output(PlanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
