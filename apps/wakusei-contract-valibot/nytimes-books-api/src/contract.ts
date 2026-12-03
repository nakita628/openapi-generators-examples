import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  getListsFormat: oc
    .route({ method: 'GET', path: '/lists.{format}', summary: 'Best Seller List' })
    .input(
      v.object({
        format: v.picklist(['json', 'jsonp']),
        list: v.optional(v.string()),
        'weeks-on-list': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        'bestsellers-date': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        date: v.optional(v.string()),
        isbn: v.optional(v.string()),
        'published-date': v.optional(v.string()),
        rank: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        'rank-last-week': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', multipleOf: 20 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.multipleOf(20),
          ),
        ),
        'sort-order': v.optional(v.picklist(['ASC', 'DESC'])),
      }),
    )
    .output(
      v.partial(
        v.object({
          copyright: v.string(),
          last_modified: v.string(),
          num_results: v.pipe(v.number(), v.integer()),
          results: v.array(
            v.partial(
              v.object({
                amazon_product_url: v.string(),
                asterisk: v.pipe(v.number(), v.integer()),
                bestsellers_date: v.string(),
                book_details: v.array(
                  v.partial(
                    v.object({
                      age_group: v.string(),
                      author: v.string(),
                      contributor: v.string(),
                      contributor_note: v.string(),
                      description: v.string(),
                      price: v.pipe(v.number(), v.integer()),
                      primary_isbn10: v.string(),
                      primary_isbn13: v.string(),
                      publisher: v.string(),
                      title: v.string(),
                    }),
                  ),
                ),
                dagger: v.pipe(v.number(), v.integer()),
                display_name: v.string(),
                isbns: v.array(v.partial(v.object({ isbn10: v.string(), isbn13: v.string() }))),
                list_name: v.string(),
                published_date: v.string(),
                rank: v.pipe(v.number(), v.integer()),
                rank_last_week: v.pipe(v.number(), v.integer()),
                reviews: v.array(
                  v.partial(
                    v.object({
                      article_chapter_link: v.string(),
                      book_review_link: v.string(),
                      first_chapter_link: v.string(),
                      sunday_review_link: v.string(),
                    }),
                  ),
                ),
                weeks_on_list: v.pipe(v.number(), v.integer()),
              }),
            ),
          ),
          status: v.string(),
        }),
      ),
    ),
  getListsBestSellersHistoryJson: oc
    .route({
      method: 'GET',
      path: '/lists/best-sellers/history.json',
      summary: 'Best Seller History List',
    })
    .input(
      v.object({
        'age-group': v.optional(v.string()),
        author: v.optional(v.string()),
        contributor: v.optional(v.string()),
        isbn: v.optional(v.string()),
        price: v.optional(v.string()),
        publisher: v.optional(v.string()),
        title: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          copyright: v.string(),
          num_results: v.pipe(v.number(), v.integer()),
          results: v.array(
            v.partial(
              v.object({
                age_group: v.string(),
                author: v.string(),
                contributor: v.string(),
                contributor_note: v.string(),
                description: v.string(),
                isbns: v.array(v.partial(v.object({ isbn10: v.string(), isbn13: v.string() }))),
                price: v.pipe(v.number(), v.integer()),
                publisher: v.string(),
                ranks_history: v.array(
                  v.partial(
                    v.object({
                      asterisk: v.pipe(v.number(), v.integer()),
                      bestsellers_date: v.string(),
                      dagger: v.pipe(v.number(), v.integer()),
                      display_name: v.string(),
                      list_name: v.string(),
                      primary_isbn10: v.string(),
                      primary_isbn13: v.string(),
                      published_date: v.string(),
                      rank: v.pipe(v.number(), v.integer()),
                      ranks_last_week: v.nullable(v.any()),
                      weeks_on_list: v.pipe(v.number(), v.integer()),
                    }),
                  ),
                ),
                reviews: v.array(
                  v.partial(
                    v.object({
                      article_chapter_link: v.string(),
                      book_review_link: v.string(),
                      first_chapter_link: v.string(),
                      sunday_review_link: v.string(),
                    }),
                  ),
                ),
                title: v.string(),
              }),
            ),
          ),
          status: v.string(),
        }),
      ),
    ),
  getListsNamesFormat: oc
    .route({ method: 'GET', path: '/lists/names.{format}', summary: 'Best Seller List Names' })
    .input(v.object({ format: v.picklist(['json', 'jsonp']), 'api-key': v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          copyright: v.string(),
          num_results: v.pipe(v.number(), v.integer()),
          results: v.array(
            v.partial(
              v.object({
                display_name: v.string(),
                list_name: v.string(),
                list_name_encoded: v.string(),
                newest_published_date: v.string(),
                oldest_published_date: v.string(),
                updated: v.string(),
              }),
            ),
          ),
          status: v.string(),
        }),
      ),
    ),
  getListsOverviewFormat: oc
    .route({
      method: 'GET',
      path: '/lists/overview.{format}',
      summary: 'Best Seller List Overview',
    })
    .input(
      v.object({
        format: v.picklist(['json', 'jsonp']),
        published_date: v.optional(v.string()),
        'api-key': v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          copyright: v.string(),
          num_results: v.pipe(v.number(), v.integer()),
          results: v.partial(
            v.object({
              bestsellers_date: v.string(),
              lists: v.array(
                v.partial(
                  v.object({
                    books: v.array(
                      v.partial(
                        v.object({
                          age_group: v.string(),
                          author: v.string(),
                          contributor: v.string(),
                          contributor_note: v.string(),
                          created_date: v.string(),
                          description: v.string(),
                          price: v.pipe(v.number(), v.integer()),
                          primary_isbn10: v.string(),
                          primary_isbn13: v.string(),
                          publisher: v.string(),
                          rank: v.pipe(v.number(), v.integer()),
                          title: v.string(),
                          updated_date: v.string(),
                        }),
                      ),
                    ),
                    display_name: v.string(),
                    list_id: v.pipe(v.number(), v.integer()),
                    list_image: v.string(),
                    list_name: v.string(),
                    updated: v.string(),
                  }),
                ),
              ),
              published_date: v.string(),
            }),
          ),
          status: v.string(),
        }),
      ),
    ),
  getListsDateListJson: oc
    .route({
      method: 'GET',
      path: '/lists/{date}/{list}.json',
      summary: 'Best Seller List by Date',
    })
    .input(
      v.object({
        date: v.string(),
        list: v.string(),
        isbn: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        'list-name': v.optional(v.string()),
        'published-date': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'bestsellers-date': v.optional(v.string()),
        'weeks-on-list': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        rank: v.optional(v.string()),
        'rank-last-week': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', multipleOf: 20 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.multipleOf(20),
          ),
        ),
        'sort-order': v.optional(v.picklist(['ASC', 'DESC'])),
      }),
    )
    .output(
      v.partial(
        v.object({
          copyright: v.string(),
          last_modified: v.string(),
          num_results: v.pipe(v.number(), v.integer()),
          results: v.partial(
            v.object({
              bestsellers_date: v.string(),
              books: v.array(
                v.partial(
                  v.object({
                    age_group: v.string(),
                    amazon_product_url: v.string(),
                    article_chapter_link: v.string(),
                    asterisk: v.pipe(v.number(), v.integer()),
                    author: v.string(),
                    book_image: v.string(),
                    book_review_link: v.string(),
                    contributor: v.string(),
                    contributor_note: v.string(),
                    dagger: v.pipe(v.number(), v.integer()),
                    description: v.string(),
                    first_chapter_link: v.string(),
                    isbns: v.array(v.partial(v.object({ isbn10: v.string(), isbn13: v.string() }))),
                    price: v.pipe(v.number(), v.integer()),
                    primary_isbn10: v.string(),
                    primary_isbn13: v.string(),
                    publisher: v.string(),
                    rank: v.pipe(v.number(), v.integer()),
                    rank_last_week: v.pipe(v.number(), v.integer()),
                    sunday_review_link: v.string(),
                    title: v.string(),
                    weeks_on_list: v.pipe(v.number(), v.integer()),
                  }),
                ),
              ),
              corrections: v.array(v.partial(v.object({}))),
              display_name: v.string(),
              list_name: v.string(),
              normal_list_ends_at: v.pipe(v.number(), v.integer()),
              published_date: v.string(),
              updated: v.string(),
            }),
          ),
          status: v.string(),
        }),
      ),
    ),
  getReviewsFormat: oc
    .route({ method: 'GET', path: '/reviews.{format}', summary: 'Reviews' })
    .input(
      v.object({
        format: v.picklist(['json', 'jsonp']),
        isbn: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        title: v.optional(v.string()),
        author: v.optional(v.string()),
        'api-key': v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          copyright: v.string(),
          num_results: v.pipe(v.number(), v.integer()),
          results: v.array(
            v.partial(
              v.object({
                book_author: v.string(),
                book_title: v.string(),
                byline: v.string(),
                isbn13: v.array(v.string()),
                publication_dt: v.string(),
                summary: v.string(),
                url: v.string(),
              }),
            ),
          ),
          status: v.string(),
        }),
      ),
    ),
}
