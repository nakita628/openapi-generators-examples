import { os } from '@orpc/server'
import { type } from 'arktype'

export const getListsFormat = os
  .route({ method: 'GET', path: '/lists.{format}', summary: 'Best Seller List' })
  .input(
    type({
      format: type("'json' | 'jsonp'"),
      'list?': type('string'),
      'weeks-on-list?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'bestsellers-date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'date?': type('string'),
      'isbn?': type('string'),
      'published-date?': type('string'),
      'rank?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'rank-last-week?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer % 20'),
      'sort-order?': type("'ASC' | 'DESC'"),
    }),
  )
  .output(
    type({
      'copyright?': 'string',
      'last_modified?': 'string',
      'num_results?': 'number.integer',
      'results?': type(
        type({
          'amazon_product_url?': 'string',
          'asterisk?': 'number.integer',
          'bestsellers_date?': 'string',
          'book_details?': type(
            type({
              'age_group?': 'string',
              'author?': 'string',
              'contributor?': 'string',
              'contributor_note?': 'string',
              'description?': 'string',
              'price?': 'number.integer',
              'primary_isbn10?': 'string',
              'primary_isbn13?': 'string',
              'publisher?': 'string',
              'title?': 'string',
            }),
          ).array(),
          'dagger?': 'number.integer',
          'display_name?': 'string',
          'isbns?': type(type({ 'isbn10?': 'string', 'isbn13?': 'string' })).array(),
          'list_name?': 'string',
          'published_date?': 'string',
          'rank?': 'number.integer',
          'rank_last_week?': 'number.integer',
          'reviews?': type(
            type({
              'article_chapter_link?': 'string',
              'book_review_link?': 'string',
              'first_chapter_link?': 'string',
              'sunday_review_link?': 'string',
            }),
          ).array(),
          'weeks_on_list?': 'number.integer',
        }),
      ).array(),
      'status?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
