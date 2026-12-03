import { os } from '@orpc/server'
import { type } from 'arktype'
import { NitroSchema } from '../components'

export const getGroups = os
  .route({
    method: 'GET',
    path: '/groups',
    tags: ['feeds'],
    summary: 'Find metadata for curated groups: seasons, collections, galleries or franchises',
    description:
      'Long-lived curated collections of programmes and more, including Collections, Seasons, Franchises and Galleries',
    successDescription: 'Nitro response',
  })
  .input(
    type({
      'sort?': type("'pid'"),
      'sort_direction?': type("'descending'"),
      'mixin?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'alternate_images' | 'group_for' | 'images' | 'related_links'").array(),
      ),
      'for_descendants_of?': type('string')
        .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
        .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
      'for_programme?': type('string')
        .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
        .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
      'group?': type('string')
        .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
        .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
      'group_type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'collection' | 'franchise' | 'gallery' | 'season'").array(),
      ),
      'member?': type('string')
        .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
        .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 300'),
      'partner_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
      ),
      'partner_pid?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
      ),
      'pid?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
      ),
      'q?': type('string'),
      'embargoed?': type("'include' | 'exclude' | 'only'"),
    }),
  )
  .output(NitroSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
