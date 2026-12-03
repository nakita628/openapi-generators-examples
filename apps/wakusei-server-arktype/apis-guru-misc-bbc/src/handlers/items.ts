import { os } from '@orpc/server'
import { type } from 'arktype'
import { NitroSchema } from '../components'

export const getItems = os
  .route({
    method: 'GET',
    path: '/items',
    tags: ['feeds'],
    summary: 'Look inside programmes to find segments: chapters, tracks and more',
    description: 'Look inside programmes to find segments: chapters, tracks and more',
    successDescription: 'Nitro response',
  })
  .input(
    type({
      'sort?': type("'pid'"),
      'sort_direction?': type("'descending'"),
      'mixin?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'contributions' | 'images' | 'offset' | 'play_event'").array(),
      ),
      'authority?': type('string'),
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'id_type?': type('string'),
      'item_type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'chapter' | 'highlight' | 'music' | 'speech' | 'other'").array(),
      ),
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
      'people?': type('string'),
      'pid?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
      ),
      'programme?': type('string')
        .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
        .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
      'q?': type('string'),
      'segment_event?': type('string'),
    }),
  )
  .output(NitroSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
