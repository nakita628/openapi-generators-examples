import { os } from '@orpc/server'
import { type } from 'arktype'
import { IblSchema } from '../components'

export const getCategories = os
  .route({
    method: 'GET',
    path: '/categories',
    tags: ['Categories'],
    summary: 'Get categories',
    description: 'Get the list of all the categories in TV & iPlayer.',
    successDescription: 'Default response',
  })
  .input(type({ lang: type("'en' | 'cy' | 'ga' | 'gd' | 'pi'") }))
  .output(IblSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCategoriesCategory = os
  .route({
    method: 'GET',
    path: '/categories/{category}',
    tags: ['Categories'],
    summary: 'Get sub-categories',
    description: 'Get sub-categories',
    successDescription: 'Default response',
  })
  .input(type({ category: type('string'), lang: type("'en' | 'cy' | 'ga' | 'gd' | 'pi'") }))
  .output(IblSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCategoriesCategoryEpisodes = os
  .route({
    method: 'GET',
    path: '/categories/{category}/episodes',
    tags: ['Episodes'],
    summary: 'List all the episodes for a category.',
    description: 'Get the list of all the episodes for a given category in TV & iPlayer.',
    successDescription: 'Default response',
  })
  .input(
    type({
      category: type('string'),
      lang: type("'en' | 'cy' | 'ga' | 'gd' | 'pi'"),
      rights: type("'mobile' | 'tv' | 'web'"),
      availability: type("'all' | 'available'"),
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
      'sort?': type("'recent' | 'popular'"),
    }),
  )
  .output(IblSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCategoriesCategoryHighlights = os
  .route({
    method: 'GET',
    path: '/categories/{category}/highlights',
    tags: ['Programmes (TLEOs)'],
    summary: 'List the highlights for a category.',
    description: 'Get the editorial highlights of a given category in TV & iPlayer.',
    successDescription: 'Default response',
  })
  .input(
    type({
      category: type('string'),
      lang: type("'en' | 'cy' | 'ga' | 'gd' | 'pi'"),
      rights: type("'mobile' | 'tv' | 'web'"),
      availability: type("'all' | 'available'"),
      'mixin?': type("'live' | 'promotions'"),
    }),
  )
  .output(IblSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCategoriesCategoryProgrammes = os
  .route({
    method: 'GET',
    path: '/categories/{category}/programmes',
    tags: ['Programmes (TLEOs)'],
    summary: 'List all the programmes for a category.',
    description: 'Get the list of all the Programmes (TLEOs) for a given category in TV & iPlayer.',
    successDescription: 'Default response',
  })
  .input(
    type({
      category: type('string'),
      lang: type("'en' | 'cy' | 'ga' | 'gd' | 'pi'"),
      rights: type("'mobile' | 'tv' | 'web'"),
      availability: type("'all' | 'available'"),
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
    }),
  )
  .output(IblSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
