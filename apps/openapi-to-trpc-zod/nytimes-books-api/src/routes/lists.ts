import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const listsRouter = t.router({
  getListsBestSellersHistoryJson: t.procedure
    .input(
      z.object({
        'age-group': z.string().exactOptional(),
        author: z.string().exactOptional(),
        contributor: z.string().exactOptional(),
        isbn: z.string().exactOptional(),
        price: z.string().exactOptional(),
        publisher: z.string().exactOptional(),
        title: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        copyright: z.string().exactOptional(),
        num_results: z.int().exactOptional(),
        results: z
          .array(
            z.object({
              age_group: z.string().exactOptional(),
              author: z.string().exactOptional(),
              contributor: z.string().exactOptional(),
              contributor_note: z.string().exactOptional(),
              description: z.string().exactOptional(),
              isbns: z
                .array(
                  z.object({
                    isbn10: z.string().exactOptional(),
                    isbn13: z.string().exactOptional(),
                  }),
                )
                .exactOptional(),
              price: z.int().exactOptional(),
              publisher: z.string().exactOptional(),
              ranks_history: z
                .array(
                  z.object({
                    asterisk: z.int().exactOptional(),
                    bestsellers_date: z.string().exactOptional(),
                    dagger: z.int().exactOptional(),
                    display_name: z.string().exactOptional(),
                    list_name: z.string().exactOptional(),
                    primary_isbn10: z.string().exactOptional(),
                    primary_isbn13: z.string().exactOptional(),
                    published_date: z.string().exactOptional(),
                    rank: z.int().exactOptional(),
                    ranks_last_week: z.any().nullable().exactOptional(),
                    weeks_on_list: z.int().exactOptional(),
                  }),
                )
                .exactOptional(),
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
              title: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        status: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsNamesFormat: t.procedure
    .input(z.object({ format: z.enum(['json', 'jsonp']), 'api-key': z.string().exactOptional() }))
    .output(
      z.object({
        copyright: z.string().exactOptional(),
        num_results: z.int().exactOptional(),
        results: z
          .array(
            z.object({
              display_name: z.string().exactOptional(),
              list_name: z.string().exactOptional(),
              list_name_encoded: z.string().exactOptional(),
              newest_published_date: z.string().exactOptional(),
              oldest_published_date: z.string().exactOptional(),
              updated: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        status: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsOverviewFormat: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'jsonp']),
        published_date: z.string().exactOptional(),
        'api-key': z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        copyright: z.string().exactOptional(),
        num_results: z.int().exactOptional(),
        results: z
          .object({
            bestsellers_date: z.string().exactOptional(),
            lists: z
              .array(
                z.object({
                  books: z
                    .array(
                      z.object({
                        age_group: z.string().exactOptional(),
                        author: z.string().exactOptional(),
                        contributor: z.string().exactOptional(),
                        contributor_note: z.string().exactOptional(),
                        created_date: z.string().exactOptional(),
                        description: z.string().exactOptional(),
                        price: z.int().exactOptional(),
                        primary_isbn10: z.string().exactOptional(),
                        primary_isbn13: z.string().exactOptional(),
                        publisher: z.string().exactOptional(),
                        rank: z.int().exactOptional(),
                        title: z.string().exactOptional(),
                        updated_date: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  display_name: z.string().exactOptional(),
                  list_id: z.int().exactOptional(),
                  list_image: z.string().exactOptional(),
                  list_name: z.string().exactOptional(),
                  updated: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
            published_date: z.string().exactOptional(),
          })
          .exactOptional(),
        status: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsDateListJson: t.procedure
    .input(
      z.object({
        date: z.string(),
        list: z.string(),
        isbn: z.int().exactOptional(),
        'list-name': z.string().exactOptional(),
        'published-date': z.iso.datetime({ offset: true }).exactOptional(),
        'bestsellers-date': z.string().exactOptional(),
        'weeks-on-list': z.int().exactOptional(),
        rank: z.string().exactOptional(),
        'rank-last-week': z.int().exactOptional(),
        offset: z.int().multipleOf(20).exactOptional(),
        'sort-order': z.enum(['ASC', 'DESC']).exactOptional(),
      }),
    )
    .output(
      z.object({
        copyright: z.string().exactOptional(),
        last_modified: z.string().exactOptional(),
        num_results: z.int().exactOptional(),
        results: z
          .object({
            bestsellers_date: z.string().exactOptional(),
            books: z
              .array(
                z.object({
                  age_group: z.string().exactOptional(),
                  amazon_product_url: z.string().exactOptional(),
                  article_chapter_link: z.string().exactOptional(),
                  asterisk: z.int().exactOptional(),
                  author: z.string().exactOptional(),
                  book_image: z.string().exactOptional(),
                  book_review_link: z.string().exactOptional(),
                  contributor: z.string().exactOptional(),
                  contributor_note: z.string().exactOptional(),
                  dagger: z.int().exactOptional(),
                  description: z.string().exactOptional(),
                  first_chapter_link: z.string().exactOptional(),
                  isbns: z
                    .array(
                      z.object({
                        isbn10: z.string().exactOptional(),
                        isbn13: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  price: z.int().exactOptional(),
                  primary_isbn10: z.string().exactOptional(),
                  primary_isbn13: z.string().exactOptional(),
                  publisher: z.string().exactOptional(),
                  rank: z.int().exactOptional(),
                  rank_last_week: z.int().exactOptional(),
                  sunday_review_link: z.string().exactOptional(),
                  title: z.string().exactOptional(),
                  weeks_on_list: z.int().exactOptional(),
                }),
              )
              .exactOptional(),
            corrections: z.array(z.object({})).exactOptional(),
            display_name: z.string().exactOptional(),
            list_name: z.string().exactOptional(),
            normal_list_ends_at: z.int().exactOptional(),
            published_date: z.string().exactOptional(),
            updated: z.string().exactOptional(),
          })
          .exactOptional(),
        status: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
