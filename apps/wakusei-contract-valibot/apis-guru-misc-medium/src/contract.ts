import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  get: oc
    .route({
      method: 'GET',
      path: '/',
      tags: ['Welcome'],
      summary: 'Get Welcome',
      description: '**Test Endpoint**\nReturns the information about the Medium API\n',
    })
    .output(
      v.partial(
        v.object({
          developer: v.pipe(
            v.string(),
            v.description("Full name of the API's developer"),
            v.metadata({ examples: ['Nishu Jain'] }),
          ),
          documentation: v.pipe(
            v.string(),
            v.description("Link to the Medium API's documentation"),
            v.metadata({ examples: ['https://docs.mediumapi.com'] }),
          ),
          email: v.pipe(
            v.string(),
            v.description('Email ID of the developer'),
            v.metadata({ examples: ['nishu@mediumapi.com'] }),
          ),
          linkedin: v.pipe(
            v.string(),
            v.description('LinkedIn Page URL'),
            v.metadata({ examples: ['https://www.linkedin.com/company/medium-api'] }),
          ),
          name: v.pipe(
            v.string(),
            v.description('Full name of the API'),
            v.metadata({ examples: ['Medium API'] }),
          ),
          twitter: v.pipe(
            v.string(),
            v.description('Twitter Profile URL'),
            v.metadata({ examples: ['https://twitter.com/medium_api'] }),
          ),
          website: v.pipe(
            v.string(),
            v.description("Link to the Medium API's website"),
            v.metadata({ examples: ['https://mediumapi.com'] }),
          ),
        }),
      ),
    ),
  getArticleArticleId: oc
    .route({
      method: 'GET',
      path: '/article/{article_id}',
      tags: ['Article'],
      summary: 'Get Article Info',
      description:
        'Returns the article related information such as *Title, Subtitle, Tags,  Topics* (assigned by Medium), *Publication, Published date and time,  Clap Count, Voter Count, Word Count, Reading Time, Language, etc…*\n',
    })
    .input(v.object({ article_id: v.pipe(v.string(), v.metadata({ examples: ['f06086080568'] })) }))
    .output(
      v.partial(
        v.object({
          author: v.pipe(v.string(), v.metadata({ examples: ['1985b61817c3'] })),
          claps: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [53] }),
          ),
          id: v.pipe(v.string(), v.metadata({ examples: ['f06086080568'] })),
          image_url: v.pipe(
            v.string(),
            v.metadata({ examples: ['https://miro.medium.com/1*W0wM9xIeeIR3_Oo0E_thaA.png'] }),
          ),
          is_locked: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          is_series: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          lang: v.pipe(v.string(), v.metadata({ examples: ['en'] })),
          last_modified_at: v.pipe(v.string(), v.metadata({ examples: ['2021-05-28 04:22:48'] })),
          publication_id: v.pipe(v.string(), v.metadata({ examples: ['e7040e67514c'] })),
          published_at: v.pipe(v.string(), v.metadata({ examples: ['2020-08-25 11:08:18'] })),
          reading_time: v.pipe(v.number(), v.metadata({ examples: [3.5720125786164] })),
          responses_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [10] }),
          ),
          subtitle: v.pipe(
            v.string(),
            v.metadata({ examples: ['Re-energize your relationship in the midst of a crisis'] }),
          ),
          tags: v.array(v.pipe(v.string(), v.metadata({ examples: ['relationships'] }))),
          title: v.pipe(
            v.string(),
            v.metadata({ examples: ['4 Tips to Strengthen Your Bonds — Now'] }),
          ),
          topics: v.array(v.pipe(v.string(), v.metadata({ examples: ['mental-health'] }))),
          url: v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'https://medium.com/age-of-awareness/re-energizing-your-relationship-in-the-midst-of-a-crisis-f06086080568',
              ],
            }),
          ),
          voters: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [3] }),
          ),
          word_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [845] }),
          ),
        }),
      ),
    ),
  getArticleArticleIdContent: oc
    .route({
      method: 'GET',
      path: '/article/{article_id}/content',
      tags: ['Article'],
      summary: "Get Article's Content",
      description: 'Returns the content of an article/story, for the corresponding `article_id`\n',
    })
    .input(v.object({ article_id: v.pipe(v.string(), v.metadata({ examples: ['562c5821b5f0'] })) }))
    .output(
      v.partial(
        v.object({
          content: v.pipe(
            v.string(),
            v.metadata({ examples: ['Article title\nArticle Subtitle\nArticle Content ....\n'] }),
          ),
        }),
      ),
    ),
  getArticleArticleIdFans: oc
    .route({
      method: 'GET',
      path: '/article/{article_id}/fans',
      tags: ['Article'],
      summary: 'Get Article Fans',
      description:
        'Returns a list of `user_ids` of the people who clapped on the article (a.k.a `voters`).\n',
    })
    .input(v.object({ article_id: v.pipe(v.string(), v.metadata({ examples: ['67fa62fc1971'] })) }))
    .output(
      v.partial(
        v.object({
          article_id: v.pipe(v.string(), v.metadata({ examples: ['67fa62fc1971'] })),
          count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [145] }),
          ),
          voters: v.array(v.pipe(v.string(), v.metadata({ examples: ['fa40650a485'] }))),
        }),
      ),
    ),
  getArticleArticleIdMarkdown: oc
    .route({
      method: 'GET',
      path: '/article/{article_id}/markdown',
      tags: ['Article'],
      summary: "Get Article's Markdown",
      description:
        'Returns the markdown of an article/story from Medium, for the corresponding `article_id`\n',
    })
    .input(v.object({ article_id: v.pipe(v.string(), v.metadata({ examples: ['67fa62fc1971'] })) }))
    .output(
      v.partial(
        v.object({
          markdown: v.pipe(
            v.string(),
            v.metadata({
              examples: [
                '# Article title\n## Article Subtitle\nArticle **Content** with lot of _markups_ ....\n![Images Alt](Image URL)\n',
              ],
            }),
          ),
        }),
      ),
    ),
  getArticleArticleIdRelated: oc
    .route({
      method: 'GET',
      path: '/article/{article_id}/related',
      tags: ['Article'],
      summary: 'Get Related Articles',
      description:
        'Returns a list of `article_ids` of the related posts. (Length = 5)\n\n**Note:** If the given article is self-published, related posts will belong to the same author,  else related posts will belong to the publication in which the article is published.\n',
    })
    .input(v.object({ article_id: v.pipe(v.string(), v.metadata({ examples: ['67fa62fc1971'] })) }))
    .output(
      v.partial(
        v.object({
          id: v.pipe(v.string(), v.metadata({ examples: ['67fa62fc1971'] })),
          related_articles: v.array(v.pipe(v.string(), v.metadata({ examples: ['f393206c6626'] }))),
        }),
      ),
    ),
  getArticleArticleIdResponses: oc
    .route({
      method: 'GET',
      path: '/article/{article_id}/responses',
      tags: ['Article'],
      summary: 'Get Article Responses',
      description:
        'Returns a list of responses (`response_ids`, same as `article_ids`) for a given article (`article_id`)\nNote: To see the content of the response, use the "Get Article\'s Content" endpoint\n',
    })
    .input(v.object({ article_id: v.pipe(v.string(), v.metadata({ examples: ['67fa62fc1971'] })) }))
    .output(
      v.partial(
        v.object({
          id: v.pipe(v.string(), v.metadata({ examples: ['67fa62fc1971'] })),
          responses: v.array(v.pipe(v.string(), v.metadata({ examples: ['a9bbc22aa1e6'] }))),
        }),
      ),
    ),
  getLatestpostsTopicSlug: oc
    .route({
      method: 'GET',
      path: '/latestposts/{topic_slug}',
      tags: ['Misc'],
      summary: 'Get Latest Posts',
      description:
        'Returns a list of latest posts (`article_ids`) for a topic/niche (as classified by the Medium platform). Example of a topic/niche can be:\n* blockchain\n* relationships\n* mental-health, etc …\n\nThese are known as `topic_slugs`. At any given moment, this endpoint will return a list of 25 articles (`article_ids`).\n',
    })
    .input(
      v.object({
        topic_slug: v.pipe(v.string(), v.metadata({ examples: ['artificial-intelligence'] })),
      }),
    )
    .output(
      v.partial(
        v.object({
          latestposts: v.array(v.pipe(v.string(), v.metadata({ examples: ['67fa62fc1971'] }))),
        }),
      ),
    ),
  getListListId: oc
    .route({
      method: 'GET',
      path: '/list/{list_id}',
      tags: ['List'],
      summary: 'Get List Info',
      description:
        'Returns the list-related information such as *id, name, author, description,  thumbnail image url, creation datetime, last article inserted datetime,  number of articles in the list, claps, voters, and comments/responses*.\n',
    })
    .input(v.object({ list_id: v.pipe(v.string(), v.metadata({ examples: ['38f9e0f9bea6'] })) }))
    .output(
      v.partial(
        v.object({
          author: v.pipe(
            v.string(),
            v.description('`user_id` of the author'),
            v.metadata({ examples: ['1985b61817c3'] }),
          ),
          claps: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [48] }),
          ),
          count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of articles in the list'),
            v.metadata({ examples: [18] }),
          ),
          created_at: v.pipe(v.string(), v.metadata({ examples: ['2023-03-12 06:46:46'] })),
          description: v.pipe(
            v.string(),
            v.metadata({
              examples: ['Collections of all the articles and resources related to Medium API'],
            }),
          ),
          id: v.pipe(v.string(), v.metadata({ examples: ['38f9e0f9bea6'] })),
          last_item_inserted_at: v.pipe(
            v.string(),
            v.metadata({ examples: ['2023-03-12 06:53:02'] }),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: ['Medium API'] })),
          responses_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
          thumbnail: v.pipe(
            v.string(),
            v.description('Image URL'),
            v.metadata({
              examples: ['https://miro.medium.com/0*8f634a2860234802375db89fbfcccb5cc717f3fd.jpeg'],
            }),
          ),
          voters: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        }),
      ),
    ),
  getListListIdArticles: oc
    .route({
      method: 'GET',
      path: '/list/{list_id}/articles',
      tags: ['List'],
      summary: 'Get List Articles',
      description: 'Returns an array of `articles_ids` present in the given Medium List.\n',
    })
    .input(v.object({ list_id: v.pipe(v.string(), v.metadata({ examples: ['38f9e0f9bea6'] })) }))
    .output(
      v.partial(
        v.object({
          id: v.pipe(v.string(), v.metadata({ examples: ['38f9e0f9bea6'] })),
          list_articles: v.array(v.pipe(v.string(), v.metadata({ examples: ['90a01549d8db'] }))),
        }),
      ),
    ),
  getListListIdResponses: oc
    .route({
      method: 'GET',
      path: '/list/{list_id}/responses',
      tags: ['List'],
      summary: 'Get List Responses',
      description:
        'Returns an array of `response_ids` of the comments (same as `article_ids`) on the given Medium List.\n',
    })
    .input(v.object({ list_id: v.pipe(v.string(), v.metadata({ examples: ['38f9e0f9bea6'] })) }))
    .output(
      v.partial(
        v.object({
          id: v.pipe(v.string(), v.metadata({ examples: ['38f9e0f9bea6'] })),
          responses: v.array(v.pipe(v.string(), v.metadata({ examples: ['f31a257b42e8'] }))),
        }),
      ),
    ),
  getPublicationIdForPublicationSlug: oc
    .route({
      method: 'GET',
      path: '/publication/id_for/{publication_slug}',
      tags: ['Publication'],
      summary: 'Get Publication ID',
      description:
        "Returns the unique `publication_id` for the given `publication_slug`.\n\n**Note:** You can find the `publication_slug` from the publication's homepage URL.\n- medium.com/**publication_slug**\n",
    })
    .input(v.object({ publication_slug: v.pipe(v.string(), v.metadata({ examples: ['codex'] })) }))
    .output(
      v.partial(
        v.object({
          publication_id: v.pipe(
            v.string(),
            v.description('Unique hash id of the publication.'),
            v.metadata({ examples: ['29038077e4c6'] }),
          ),
          publication_slug: v.pipe(
            v.string(),
            v.description('Same publication slug that you passed in the path parameters.'),
            v.metadata({ examples: ['codex'] }),
          ),
        }),
      ),
    ),
  getPublicationPublicationId: oc
    .route({
      method: 'GET',
      path: '/publication/{publication_id}',
      tags: ['Publication'],
      summary: 'Get Publication Info',
      description:
        'Returns the publication related information such as *Publication name, Tagline, Description, Tags, Followers Count, Twitter username, Instagram username, Facebook Page name, etc …*\n\n**Note:** If you don\'t know the `publication_id`, you can get it from any article published by it. Use endpoint "/article/{article_id}" to retrieve the `publication_id`.\n',
    })
    .input(
      v.object({ publication_id: v.pipe(v.string(), v.metadata({ examples: ['98111c9905da'] })) }),
    )
    .output(
      v.partial(
        v.object({
          creator: v.pipe(v.string(), v.metadata({ examples: ['8a819983d566'] })),
          description: v.pipe(
            v.string(),
            v.metadata({
              examples: [
                "Towards AI is the world's leading AI and technology publication. Publishing unbiased AI and technology-related articles. Read by thought-leaders and decision-makers around the world.",
              ],
            }),
          ),
          editors: v.array(v.pipe(v.string(), v.metadata({ examples: ['aea8a19ea239'] }))),
          facebook_pagename: v.pipe(v.string(), v.metadata({ examples: ['towardsAl'] })),
          followers: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [25260] }),
          ),
          id: v.pipe(v.string(), v.metadata({ examples: ['98111c9905da'] })),
          instagram_username: v.pipe(v.string(), v.metadata({ examples: ['towards_ai'] })),
          name: v.pipe(v.string(), v.metadata({ examples: ['Towards AI'] })),
          slug: v.pipe(v.string(), v.metadata({ examples: ['towards-artificial-intelligence'] })),
          tagline: v.pipe(
            v.string(),
            v.metadata({ examples: ["The World's Leading AI and Technology Publication"] }),
          ),
          tags: v.array(v.pipe(v.string(), v.metadata({ examples: ['ARTIFICIAL INTELLIGENCE'] }))),
          twitter_username: v.pipe(v.string(), v.metadata({ examples: ['towards_AI'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['pub.towardsai.net'] })),
        }),
      ),
    ),
  getPublicationPublicationIdArticles: oc
    .route({
      method: 'GET',
      path: '/publication/{publication_id}/articles',
      tags: ['Publication'],
      summary: 'Get Publication Articles',
      description:
        'Returns the list of `articles_ids`, of the latest 25 articles, posted in that publication.\n',
    })
    .input(
      v.object({
        publication_id: v.pipe(v.string(), v.metadata({ examples: ['98111c9905da'] })),
        from: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2023-01-31T13:10:00'] }))),
      }),
    )
    .output(
      v.partial(
        v.object({
          publication_articles: v.array(
            v.pipe(v.string(), v.metadata({ examples: ['67fa62fc1971'] })),
          ),
        }),
      ),
    ),
  getPublicationPublicationIdNewsletter: oc
    .route({
      method: 'GET',
      path: '/publication/{publication_id}/newsletter',
      tags: ['Publication'],
      summary: 'Get Publication Newsletter',
      description:
        'Returns the newsletter related information such as *id, name, description, slug, creator_id, subscribers, image_url, etc …*\n\n**Note:** If you don\'t know the `publication_id`, you can get it from any article published by it. Use endpoint "/article/{article_id}" to retrieve the `publication_id`.\n',
    })
    .input(
      v.object({ publication_id: v.pipe(v.string(), v.metadata({ examples: ['98111c9905da'] })) }),
    )
    .output(
      v.partial(
        v.object({
          creator_id: v.pipe(v.string(), v.metadata({ examples: ['aea8a19ea239'] })),
          description: v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'We have moved our newsletter. Subscribe → https://ws.towardsai.net/subscribe',
              ],
            }),
          ),
          id: v.pipe(v.string(), v.metadata({ examples: ['d710a73cd042'] })),
          image: v.pipe(
            v.string(),
            v.metadata({ examples: ['https://miro.medium.com/1*j2OVd7j2o2FHeE7T8TzpXw.png'] }),
          ),
          name: v.pipe(
            v.string(),
            v.metadata({ examples: ['This AI newsletter is all you need'] }),
          ),
          slug: v.pipe(
            v.string(),
            v.metadata({ examples: ['this-ai-newsletter-is-all-you-need'] }),
          ),
          subscribers: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [6752] }),
          ),
        }),
      ),
    ),
  getRelatedTagsTag: oc
    .route({
      method: 'GET',
      path: '/related_tags/{tag}',
      tags: ['Misc'],
      summary: 'Get Related Tags',
      description: 'Returns a list of `related_tags` for the given `tag`.\n',
    })
    .input(v.object({ tag: v.pipe(v.string(), v.metadata({ examples: ['blockchain'] })) }))
    .output(
      v.partial(
        v.object({
          given_tag: v.pipe(v.string(), v.metadata({ examples: ['blockchain'] })),
          related_tags: v.array(v.pipe(v.string(), v.metadata({ examples: ['cryptocurrency'] }))),
        }),
      ),
    ),
  getSearchArticlesQueryQuery: oc
    .route({
      method: 'GET',
      path: '/search/articles?query={query}',
      tags: ['Search'],
      summary: 'Search Articles',
      description:
        'Returns the list of `articles_ids` for the given search query results. (Max Length = 1000)\n',
    })
    .input(v.object({ query: v.pipe(v.string(), v.metadata({ examples: ['startup'] })) }))
    .output(
      v.partial(
        v.object({
          articles: v.array(v.pipe(v.string(), v.metadata({ examples: ['6556feb21311'] }))),
          search_query: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
        }),
      ),
    ),
  getSearchListsQueryQuery: oc
    .route({
      method: 'GET',
      path: '/search/lists?query={query}',
      tags: ['Search'],
      summary: 'Search Lists',
      description:
        'Returns an array of `list_ids` for the given search query results. (Max Length = 1000)\n',
    })
    .input(
      v.object({
        query: v.pipe(v.string(), v.metadata({ examples: ['artificial intelligence'] })),
      }),
    )
    .output(
      v.partial(
        v.object({
          lists: v.array(v.pipe(v.string(), v.metadata({ examples: ['a8266c175cda'] }))),
          search_query: v.pipe(v.string(), v.metadata({ examples: ['artificial intelligence'] })),
        }),
      ),
    ),
  getSearchPublicationsQueryQuery: oc
    .route({
      method: 'GET',
      path: '/search/publications?query={query}',
      tags: ['Search'],
      summary: 'Search Publications',
      description:
        'Returns the list of `publication_ids` for the given search query results. (Max Length = 1000)\n',
    })
    .input(v.object({ query: v.pipe(v.string(), v.metadata({ examples: ['mental health'] })) }))
    .output(
      v.partial(
        v.object({
          publications: v.array(v.pipe(v.string(), v.metadata({ examples: ['8d6b8a439e32'] }))),
          search_query: v.pipe(v.string(), v.metadata({ examples: ['mental health'] })),
        }),
      ),
    ),
  getSearchTagsQueryQuery: oc
    .route({
      method: 'GET',
      path: '/search/tags?query={query}',
      tags: ['Search'],
      summary: 'Search Tags',
      description:
        'Returns a list of `tags` for the given search query results. (Max Length = 1000)\n',
    })
    .input(v.object({ query: v.pipe(v.string(), v.metadata({ examples: ['blockchain'] })) }))
    .output(
      v.partial(
        v.object({
          search_query: v.pipe(v.string(), v.metadata({ examples: ['blockchain'] })),
          tags: v.array(v.pipe(v.string(), v.metadata({ examples: ['blockchain-technology'] }))),
        }),
      ),
    ),
  getSearchUsersQueryQuery: oc
    .route({
      method: 'GET',
      path: '/search/users?query={query}',
      tags: ['Search'],
      summary: 'Search Users',
      description:
        'Returns a list of `user_ids` for the given search query results. (Max Length = 1000)\n',
    })
    .input(v.object({ query: v.pipe(v.string(), v.metadata({ examples: ['data engineer'] })) }))
    .output(
      v.partial(
        v.object({
          search_query: v.pipe(v.string(), v.metadata({ examples: ['data engineer'] })),
          users: v.array(v.pipe(v.string(), v.metadata({ examples: ['1985b61817c3'] }))),
        }),
      ),
    ),
  getTopWriterTopicSlug: oc
    .route({
      method: 'GET',
      path: '/top_writer/{topic_slug}',
      tags: ['Misc'],
      summary: 'Get Top Writers',
      description:
        'Returns a list of top writers (`user_ids`) within a particular topic/niche (`topic_slug`). \ne.g. \n- blockchain\n- relationships\n- artificial-intelligence, etc ...\n\n**Note:** You can use optional `count` query parameter to limit the number of results.  The maximum number of top writers within a topic/niche will be 250.\n',
    })
    .input(
      v.object({
        topic_slug: v.pipe(v.string(), v.metadata({ examples: ['relationships'] })),
        count: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          top_writers: v.array(v.pipe(v.string(), v.metadata({ examples: ['1985b61817c3'] }))),
        }),
      ),
    ),
  getTopfeedsTagMode: oc
    .route({
      method: 'GET',
      path: '/topfeeds/{tag}/{mode}',
      tags: ['Misc'],
      summary: 'Get Topfeeds',
      description: 'Returns a list of `article_ids` (length: 25) for the given `tag` and `mode`.\n',
    })
    .input(
      v.object({
        tag: v.pipe(v.string(), v.metadata({ examples: ['artificial-intelligence'] })),
        mode: v.pipe(v.string(), v.metadata({ examples: ['new'] })),
        after: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ examples: [10], default: 0 }),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '25',
            ),
            v.metadata({ examples: [20], default: 25 }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          topfeeds: v.array(v.pipe(v.string(), v.metadata({ examples: ['b2076afc4930'] }))),
        }),
      ),
    ),
  getUserIdForUsername: oc
    .route({
      method: 'GET',
      path: '/user/id_for/{username}',
      tags: ['User'],
      summary: 'Get User ID',
      description:
        "Returns the unique `user_id` for the given `username`.\n\n**Note:** You can find the `username` from the user's/author's profile page URL. \n- **username**.medium.com\n- medium.com/@**username**\n",
    })
    .input(v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['nishu-jain'] })) }))
    .output(
      v.partial(
        v.object({
          id: v.pipe(
            v.string(),
            v.description('Unique hash id of the user.'),
            v.metadata({ examples: ['1985b61817c3'] }),
          ),
        }),
      ),
    ),
  getUserUserId: oc
    .route({
      method: 'GET',
      path: '/user/{user_id}',
      tags: ['User'],
      summary: 'Get User Info',
      description:
        "Returns user related information like *Full name, Bio, Followers count, Following count, Twitter username, Profile-image URL, User ID, etc...* \n\nIt takes `user_id` as the path parameter.\n\n**Note:** If you don't know the `user_id`, then you can get it from the endpoint\\\n'/user/id_for/{`username`}'.\n",
    })
    .input(v.object({ user_id: v.pipe(v.string(), v.metadata({ examples: ['1985b61817c3'] })) }))
    .output(
      v.partial(
        v.object({
          allow_notes: v.boolean(),
          bio: v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'Obsessed with Tech Biz Arts &amp; Words; Does NOT dumb down the writing; Skilled Wordsmith; Delivers the best',
              ],
            }),
          ),
          followers_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [450] }),
          ),
          following_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [4] }),
          ),
          fullname: v.pipe(v.string(), v.metadata({ examples: ['Nishu Jain'] })),
          has_list: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          id: v.pipe(v.string(), v.metadata({ examples: ['1985b61817c3'] })),
          image_url: v.pipe(
            v.string(),
            v.metadata({ examples: ['https://miro.medium.com/1*C92Hx7k9nRM7TPlrmhgW9w.jpeg'] }),
          ),
          is_book_author: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          is_suspended: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          is_writer_program_enrolled: v.boolean(),
          medium_member_at: v.pipe(v.string(), v.metadata({ examples: ['2020-06-24 16:05:46'] })),
          top_writer_in: v.array(v.pipe(v.string(), v.metadata({ examples: ['programming'] }))),
          twitter_username: v.pipe(v.string(), v.metadata({ examples: ['one_anachronism'] })),
          username: v.pipe(v.string(), v.metadata({ examples: ['nishu-jain'] })),
        }),
      ),
    ),
  getUserUserIdArticles: oc
    .route({
      method: 'GET',
      path: '/user/{user_id}/articles',
      tags: ['User'],
      summary: "Get User's Articles",
      description: 'Returns the list of articles (`article_ids`) written by the user.\n',
    })
    .input(v.object({ user_id: v.pipe(v.string(), v.metadata({ examples: ['1985b61817c3'] })) }))
    .output(
      v.partial(
        v.object({
          associated_articles: v.array(
            v.pipe(v.string(), v.metadata({ examples: ['562c5821b5f0'] })),
          ),
        }),
      ),
    ),
  getUserUserIdFollowers: oc
    .route({
      method: 'GET',
      path: '/user/{user_id}/followers',
      tags: ['User'],
      summary: 'Get User Followers',
      description:
        "Returns the list of `user_ids` of the user's followers.\n\n**Note:** The length of this followers' list might be different from what you get in  the \"Get User Info\" Endpoint. It's because, this list doesn't include Medium Users who  left the platform.\nIf you really need the exact followers' count, use this endpoint to get the followers'  list and take its length as the exact followers' count\n",
    })
    .input(
      v.object({
        user_id: v.pipe(v.string(), v.metadata({ examples: ['1985b61817c3'] })),
        count: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          followers: v.array(v.pipe(v.string(), v.metadata({ examples: ['105e6602fb79'] }))),
          id: v.pipe(v.string(), v.metadata({ examples: ['14d5c41e0264'] })),
        }),
      ),
    ),
  getUserUserIdFollowing: oc
    .route({
      method: 'GET',
      path: '/user/{user_id}/following',
      tags: ['User'],
      summary: 'Get User Following',
      description:
        "Returns the list of `user_ids` of the user's followings.\n\n**Note:** Currently, this list does not contain the `publication_ids` of the publications that the user is following.\n",
    })
    .input(
      v.object({
        user_id: v.pipe(v.string(), v.metadata({ examples: ['14d5c41e0264'] })),
        count: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          following: v.array(v.pipe(v.string(), v.metadata({ examples: ['c61f93eeb8a5'] }))),
          id: v.pipe(v.string(), v.metadata({ examples: ['14d5c41e0264'] })),
        }),
      ),
    ),
  getUserUserIdInterests: oc
    .route({
      method: 'GET',
      path: '/user/{user_id}/interests',
      tags: ['User'],
      summary: "Get User's Interests",
      description: 'Returns a list of tags that the given user follows.\n',
    })
    .input(v.object({ user_id: v.pipe(v.string(), v.metadata({ examples: ['1985b61817c3'] })) }))
    .output(
      v.partial(
        v.object({
          tags_followed: v.array(
            v.pipe(v.string(), v.metadata({ examples: ['software-engineering'] })),
          ),
        }),
      ),
    ),
  getUserUserIdLists: oc
    .route({
      method: 'GET',
      path: '/user/{user_id}/lists',
      tags: ['User'],
      summary: "Get User's Lists",
      description:
        'Returns an array of `list_ids` created by the user.\n\n**Note:** You can check whether the use has created lists or not beforehand. Check the  `has_list` attribute in the "Article Info" endpoint.\n',
    })
    .input(v.object({ user_id: v.pipe(v.string(), v.metadata({ examples: ['5142451174a3'] })) }))
    .output(
      v.partial(
        v.object({
          lists: v.array(v.pipe(v.string(), v.metadata({ examples: ['95b41261bee0'] }))),
          user_id: v.pipe(v.string(), v.metadata({ examples: ['5142451174a3'] })),
        }),
      ),
    ),
  getUserUserIdPublications: oc
    .route({
      method: 'GET',
      path: '/user/{user_id}/publications',
      tags: ['User'],
      summary: "Get User's Publications",
      description:
        'Returns a list of `publication_ids` where the user is the editor and/or creator.\n',
    })
    .input(v.object({ user_id: v.pipe(v.string(), v.metadata({ examples: ['14d5c41e0264'] })) }))
    .output(
      v.partial(
        v.object({
          publications: v.array(v.pipe(v.string(), v.metadata({ examples: ['bff2346ccdf1'] }))),
          user_id: v.pipe(v.string(), v.metadata({ examples: ['14d5c41e0264'] })),
        }),
      ),
    ),
  getUserUserIdTopArticles: oc
    .route({
      method: 'GET',
      path: '/user/{user_id}/top_articles',
      tags: ['User'],
      summary: "Get User's Top Articles",
      description:
        "Returns a list of `article_ids` of the top 10 articles on the user's profile, for a given `user_id`.\n",
    })
    .input(v.object({ user_id: v.pipe(v.string(), v.metadata({ examples: ['1985b61817c3'] })) }))
    .output(
      v.partial(
        v.object({
          associated_articles: v.array(
            v.pipe(v.string(), v.metadata({ examples: ['562c5821b5f0'] })),
          ),
        }),
      ),
    ),
}
