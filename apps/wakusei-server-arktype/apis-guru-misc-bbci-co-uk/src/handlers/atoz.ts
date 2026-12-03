import { os } from '@orpc/server'
import { type } from 'arktype'
import { IblSchema } from '../components'

export const getAtozLetterProgrammes = os
  .route({
    method: 'GET',
    path: '/atoz/{letter}/programmes',
    tags: ['A to Z'],
    summary: 'Programmes by initial title character',
    description: 'Get the Programmes whose title begins with the given initial character.',
    successDescription: 'Default response',
  })
  .input(
    type({
      letter: type('string').and(/[a-z](0-9)/),
      rights: type("'mobile' | 'tv' | 'web'"),
      page: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      per_page: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      initial_child_count: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 4'),
      sort: type("'title'"),
      sort_direction: type("'asc' | 'desc'"),
      availability: type("'all' | 'available'"),
    }),
  )
  .output(IblSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
