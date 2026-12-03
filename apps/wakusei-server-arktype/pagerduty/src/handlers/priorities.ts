import { os } from '@orpc/server'
import { type } from 'arktype'
import { PaginationSchema, PrioritySchema } from '../components'

export const getPriorities = os
  .route({
    method: 'GET',
    path: '/priorities',
    tags: ['Priorities'],
    summary: 'List priorities',
    description:
      'List existing priorities, in order (most to least severe).\n\nA priority is a label representing the importance and impact of an incident.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#priorities)\n\nScoped OAuth requires: `priorities.read`\n',
    successDescription: 'A paginated array of priorities.',
  })
  .input(
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(PaginationSchema).and(type({ priorities: type(PrioritySchema).array() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
