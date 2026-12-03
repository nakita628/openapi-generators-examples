import { os } from '@orpc/server'
import * as z from 'zod'

export const getListsFormat = os
  .route({ method: 'GET', path: '/lists.{format}', summary: 'Best Seller List' })
  .input(
    z.object({
      format: z.enum(['json', 'jsonp']),
      list: z.string().exactOptional(),
      'weeks-on-list': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      'bestsellers-date': z.iso.datetime({ offset: true }).exactOptional(),
      date: z.string().exactOptional(),
      isbn: z.string().exactOptional(),
      'published-date': z.string().exactOptional(),
      rank: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      'rank-last-week': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().multipleOf(20),
        )
        .exactOptional(),
      'sort-order': z.enum(['ASC', 'DESC']).exactOptional(),
    }),
  )
  .output(
    z.object({
      copyright: z.string().exactOptional(),
      last_modified: z.string().exactOptional(),
      num_results: z.int().exactOptional(),
      results: z
        .array(
          z.object({
            amazon_product_url: z.string().exactOptional(),
            asterisk: z.int().exactOptional(),
            bestsellers_date: z.string().exactOptional(),
            book_details: z
              .array(
                z.object({
                  age_group: z.string().exactOptional(),
                  author: z.string().exactOptional(),
                  contributor: z.string().exactOptional(),
                  contributor_note: z.string().exactOptional(),
                  description: z.string().exactOptional(),
                  price: z.int().exactOptional(),
                  primary_isbn10: z.string().exactOptional(),
                  primary_isbn13: z.string().exactOptional(),
                  publisher: z.string().exactOptional(),
                  title: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
            dagger: z.int().exactOptional(),
            display_name: z.string().exactOptional(),
            isbns: z
              .array(
                z.object({
                  isbn10: z.string().exactOptional(),
                  isbn13: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
            list_name: z.string().exactOptional(),
            published_date: z.string().exactOptional(),
            rank: z.int().exactOptional(),
            rank_last_week: z.int().exactOptional(),
            reviews: z
              .array(
                z.object({
                  article_chapter_link: z.string().exactOptional(),
                  book_review_link: z.string().exactOptional(),
                  first_chapter_link: z.string().exactOptional(),
                  sunday_review_link: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
            weeks_on_list: z.int().exactOptional(),
          }),
        )
        .exactOptional(),
      status: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
