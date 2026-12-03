import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getListsFormat: oc
    .route({ method: 'GET', path: '/lists.{format}', summary: 'Best Seller List' })
    .input(
      z.object({
        format: z.enum(['json', 'jsonp']),
        list: z.string().exactOptional(),
        'weeks-on-list': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'bestsellers-date': z.iso.datetime({ offset: true }).exactOptional(),
        date: z.string().exactOptional(),
        isbn: z.string().exactOptional(),
        'published-date': z.string().exactOptional(),
        rank: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'rank-last-week': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
  getListsBestSellersHistoryJson: oc
    .route({
      method: 'GET',
      path: '/lists/best-sellers/history.json',
      summary: 'Best Seller History List',
    })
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
    ),
  getListsNamesFormat: oc
    .route({ method: 'GET', path: '/lists/names.{format}', summary: 'Best Seller List Names' })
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
    ),
  getListsOverviewFormat: oc
    .route({
      method: 'GET',
      path: '/lists/overview.{format}',
      summary: 'Best Seller List Overview',
    })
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
    ),
  getListsDateListJson: oc
    .route({
      method: 'GET',
      path: '/lists/{date}/{list}.json',
      summary: 'Best Seller List by Date',
    })
    .input(
      z.object({
        date: z.string(),
        list: z.string(),
        isbn: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'list-name': z.string().exactOptional(),
        'published-date': z.iso.datetime({ offset: true }).exactOptional(),
        'bestsellers-date': z.string().exactOptional(),
        'weeks-on-list': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        rank: z.string().exactOptional(),
        'rank-last-week': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
  getReviewsFormat: oc
    .route({ method: 'GET', path: '/reviews.{format}', summary: 'Reviews' })
    .input(
      z.object({
        format: z.enum(['json', 'jsonp']),
        isbn: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        title: z.string().exactOptional(),
        author: z.string().exactOptional(),
        'api-key': z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        copyright: z.string().exactOptional(),
        num_results: z.int().exactOptional(),
        results: z
          .array(
            z.object({
              book_author: z.string().exactOptional(),
              book_title: z.string().exactOptional(),
              byline: z.string().exactOptional(),
              isbn13: z.array(z.string()).exactOptional(),
              publication_dt: z.string().exactOptional(),
              summary: z.string().exactOptional(),
              url: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        status: z.string().exactOptional(),
      }),
    ),
}
