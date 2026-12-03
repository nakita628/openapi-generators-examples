import { oc } from '@orpc/contract'
import * as z from 'zod'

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
      z.object({
        developer: z
          .string()
          .meta({ description: "Full name of the API's developer", examples: ['Nishu Jain'] })
          .exactOptional(),
        documentation: z
          .string()
          .meta({
            description: "Link to the Medium API's documentation",
            examples: ['https://docs.mediumapi.com'],
          })
          .exactOptional(),
        email: z
          .string()
          .meta({ description: 'Email ID of the developer', examples: ['nishu@mediumapi.com'] })
          .exactOptional(),
        linkedin: z
          .string()
          .meta({
            description: 'LinkedIn Page URL',
            examples: ['https://www.linkedin.com/company/medium-api'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Full name of the API', examples: ['Medium API'] })
          .exactOptional(),
        twitter: z
          .string()
          .meta({
            description: 'Twitter Profile URL',
            examples: ['https://twitter.com/medium_api'],
          })
          .exactOptional(),
        website: z
          .string()
          .meta({
            description: "Link to the Medium API's website",
            examples: ['https://mediumapi.com'],
          })
          .exactOptional(),
      }),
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
    .input(z.object({ article_id: z.string().meta({ examples: ['f06086080568'] }) }))
    .output(
      z.object({
        author: z
          .string()
          .meta({ examples: ['1985b61817c3'] })
          .exactOptional(),
        claps: z
          .int32()
          .meta({ examples: [53] })
          .exactOptional(),
        id: z
          .string()
          .meta({ examples: ['f06086080568'] })
          .exactOptional(),
        image_url: z
          .string()
          .meta({ examples: ['https://miro.medium.com/1*W0wM9xIeeIR3_Oo0E_thaA.png'] })
          .exactOptional(),
        is_locked: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        is_series: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        lang: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
        last_modified_at: z
          .string()
          .meta({ examples: ['2021-05-28 04:22:48'] })
          .exactOptional(),
        publication_id: z
          .string()
          .meta({ examples: ['e7040e67514c'] })
          .exactOptional(),
        published_at: z
          .string()
          .meta({ examples: ['2020-08-25 11:08:18'] })
          .exactOptional(),
        reading_time: z
          .number()
          .meta({ examples: [3.5720125786164] })
          .exactOptional(),
        responses_count: z
          .int32()
          .meta({ examples: [10] })
          .exactOptional(),
        subtitle: z
          .string()
          .meta({ examples: ['Re-energize your relationship in the midst of a crisis'] })
          .exactOptional(),
        tags: z.array(z.string().meta({ examples: ['relationships'] })).exactOptional(),
        title: z
          .string()
          .meta({ examples: ['4 Tips to Strengthen Your Bonds — Now'] })
          .exactOptional(),
        topics: z.array(z.string().meta({ examples: ['mental-health'] })).exactOptional(),
        url: z
          .string()
          .meta({
            examples: [
              'https://medium.com/age-of-awareness/re-energizing-your-relationship-in-the-midst-of-a-crisis-f06086080568',
            ],
          })
          .exactOptional(),
        voters: z
          .int32()
          .meta({ examples: [3] })
          .exactOptional(),
        word_count: z
          .int32()
          .meta({ examples: [845] })
          .exactOptional(),
      }),
    ),
  getArticleArticleIdContent: oc
    .route({
      method: 'GET',
      path: '/article/{article_id}/content',
      tags: ['Article'],
      summary: "Get Article's Content",
      description: 'Returns the content of an article/story, for the corresponding `article_id`\n',
    })
    .input(z.object({ article_id: z.string().meta({ examples: ['562c5821b5f0'] }) }))
    .output(
      z.object({
        content: z
          .string()
          .meta({ examples: ['Article title\nArticle Subtitle\nArticle Content ....\n'] })
          .exactOptional(),
      }),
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
    .input(z.object({ article_id: z.string().meta({ examples: ['67fa62fc1971'] }) }))
    .output(
      z.object({
        article_id: z
          .string()
          .meta({ examples: ['67fa62fc1971'] })
          .exactOptional(),
        count: z
          .int32()
          .meta({ examples: [145] })
          .exactOptional(),
        voters: z.array(z.string().meta({ examples: ['fa40650a485'] })).exactOptional(),
      }),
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
    .input(z.object({ article_id: z.string().meta({ examples: ['67fa62fc1971'] }) }))
    .output(
      z.object({
        markdown: z
          .string()
          .meta({
            examples: [
              '# Article title\n## Article Subtitle\nArticle **Content** with lot of _markups_ ....\n![Images Alt](Image URL)\n',
            ],
          })
          .exactOptional(),
      }),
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
    .input(z.object({ article_id: z.string().meta({ examples: ['67fa62fc1971'] }) }))
    .output(
      z.object({
        id: z
          .string()
          .meta({ examples: ['67fa62fc1971'] })
          .exactOptional(),
        related_articles: z.array(z.string().meta({ examples: ['f393206c6626'] })).exactOptional(),
      }),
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
    .input(z.object({ article_id: z.string().meta({ examples: ['67fa62fc1971'] }) }))
    .output(
      z.object({
        id: z
          .string()
          .meta({ examples: ['67fa62fc1971'] })
          .exactOptional(),
        responses: z.array(z.string().meta({ examples: ['a9bbc22aa1e6'] })).exactOptional(),
      }),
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
    .input(z.object({ topic_slug: z.string().meta({ examples: ['artificial-intelligence'] }) }))
    .output(
      z.object({
        latestposts: z.array(z.string().meta({ examples: ['67fa62fc1971'] })).exactOptional(),
      }),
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
    .input(z.object({ list_id: z.string().meta({ examples: ['38f9e0f9bea6'] }) }))
    .output(
      z.object({
        author: z
          .string()
          .meta({ description: '`user_id` of the author', examples: ['1985b61817c3'] })
          .exactOptional(),
        claps: z
          .int32()
          .meta({ examples: [48] })
          .exactOptional(),
        count: z
          .int32()
          .meta({ description: 'Number of articles in the list', examples: [18] })
          .exactOptional(),
        created_at: z
          .string()
          .meta({ examples: ['2023-03-12 06:46:46'] })
          .exactOptional(),
        description: z
          .string()
          .meta({
            examples: ['Collections of all the articles and resources related to Medium API'],
          })
          .exactOptional(),
        id: z
          .string()
          .meta({ examples: ['38f9e0f9bea6'] })
          .exactOptional(),
        last_item_inserted_at: z
          .string()
          .meta({ examples: ['2023-03-12 06:53:02'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Medium API'] })
          .exactOptional(),
        responses_count: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        thumbnail: z
          .string()
          .meta({
            description: 'Image URL',
            examples: ['https://miro.medium.com/0*8f634a2860234802375db89fbfcccb5cc717f3fd.jpeg'],
          })
          .exactOptional(),
        voters: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    ),
  getListListIdArticles: oc
    .route({
      method: 'GET',
      path: '/list/{list_id}/articles',
      tags: ['List'],
      summary: 'Get List Articles',
      description: 'Returns an array of `articles_ids` present in the given Medium List.\n',
    })
    .input(z.object({ list_id: z.string().meta({ examples: ['38f9e0f9bea6'] }) }))
    .output(
      z.object({
        id: z
          .string()
          .meta({ examples: ['38f9e0f9bea6'] })
          .exactOptional(),
        list_articles: z.array(z.string().meta({ examples: ['90a01549d8db'] })).exactOptional(),
      }),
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
    .input(z.object({ list_id: z.string().meta({ examples: ['38f9e0f9bea6'] }) }))
    .output(
      z.object({
        id: z
          .string()
          .meta({ examples: ['38f9e0f9bea6'] })
          .exactOptional(),
        responses: z.array(z.string().meta({ examples: ['f31a257b42e8'] })).exactOptional(),
      }),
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
    .input(z.object({ publication_slug: z.string().meta({ examples: ['codex'] }) }))
    .output(
      z.object({
        publication_id: z
          .string()
          .meta({ description: 'Unique hash id of the publication.', examples: ['29038077e4c6'] })
          .exactOptional(),
        publication_slug: z
          .string()
          .meta({
            description: 'Same publication slug that you passed in the path parameters.',
            examples: ['codex'],
          })
          .exactOptional(),
      }),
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
    .input(z.object({ publication_id: z.string().meta({ examples: ['98111c9905da'] }) }))
    .output(
      z.object({
        creator: z
          .string()
          .meta({ examples: ['8a819983d566'] })
          .exactOptional(),
        description: z
          .string()
          .meta({
            examples: [
              "Towards AI is the world's leading AI and technology publication. Publishing unbiased AI and technology-related articles. Read by thought-leaders and decision-makers around the world.",
            ],
          })
          .exactOptional(),
        editors: z.array(z.string().meta({ examples: ['aea8a19ea239'] })).exactOptional(),
        facebook_pagename: z
          .string()
          .meta({ examples: ['towardsAl'] })
          .exactOptional(),
        followers: z
          .int32()
          .meta({ examples: [25260] })
          .exactOptional(),
        id: z
          .string()
          .meta({ examples: ['98111c9905da'] })
          .exactOptional(),
        instagram_username: z
          .string()
          .meta({ examples: ['towards_ai'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Towards AI'] })
          .exactOptional(),
        slug: z
          .string()
          .meta({ examples: ['towards-artificial-intelligence'] })
          .exactOptional(),
        tagline: z
          .string()
          .meta({ examples: ["The World's Leading AI and Technology Publication"] })
          .exactOptional(),
        tags: z.array(z.string().meta({ examples: ['ARTIFICIAL INTELLIGENCE'] })).exactOptional(),
        twitter_username: z
          .string()
          .meta({ examples: ['towards_AI'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['pub.towardsai.net'] })
          .exactOptional(),
      }),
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
      z.object({
        publication_id: z.string().meta({ examples: ['98111c9905da'] }),
        from: z
          .string()
          .meta({ examples: ['2023-01-31T13:10:00'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        publication_articles: z
          .array(z.string().meta({ examples: ['67fa62fc1971'] }))
          .exactOptional(),
      }),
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
    .input(z.object({ publication_id: z.string().meta({ examples: ['98111c9905da'] }) }))
    .output(
      z.object({
        creator_id: z
          .string()
          .meta({ examples: ['aea8a19ea239'] })
          .exactOptional(),
        description: z
          .string()
          .meta({
            examples: [
              'We have moved our newsletter. Subscribe → https://ws.towardsai.net/subscribe',
            ],
          })
          .exactOptional(),
        id: z
          .string()
          .meta({ examples: ['d710a73cd042'] })
          .exactOptional(),
        image: z
          .string()
          .meta({ examples: ['https://miro.medium.com/1*j2OVd7j2o2FHeE7T8TzpXw.png'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['This AI newsletter is all you need'] })
          .exactOptional(),
        slug: z
          .string()
          .meta({ examples: ['this-ai-newsletter-is-all-you-need'] })
          .exactOptional(),
        subscribers: z
          .int32()
          .meta({ examples: [6752] })
          .exactOptional(),
      }),
    ),
  getRelatedTagsTag: oc
    .route({
      method: 'GET',
      path: '/related_tags/{tag}',
      tags: ['Misc'],
      summary: 'Get Related Tags',
      description: 'Returns a list of `related_tags` for the given `tag`.\n',
    })
    .input(z.object({ tag: z.string().meta({ examples: ['blockchain'] }) }))
    .output(
      z.object({
        given_tag: z
          .string()
          .meta({ examples: ['blockchain'] })
          .exactOptional(),
        related_tags: z.array(z.string().meta({ examples: ['cryptocurrency'] })).exactOptional(),
      }),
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
    .input(z.object({ query: z.string().meta({ examples: ['startup'] }) }))
    .output(
      z.object({
        articles: z.array(z.string().meta({ examples: ['6556feb21311'] })).exactOptional(),
        search_query: z
          .string()
          .meta({ examples: ['startup'] })
          .exactOptional(),
      }),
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
    .input(z.object({ query: z.string().meta({ examples: ['artificial intelligence'] }) }))
    .output(
      z.object({
        lists: z.array(z.string().meta({ examples: ['a8266c175cda'] })).exactOptional(),
        search_query: z
          .string()
          .meta({ examples: ['artificial intelligence'] })
          .exactOptional(),
      }),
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
    .input(z.object({ query: z.string().meta({ examples: ['mental health'] }) }))
    .output(
      z.object({
        publications: z.array(z.string().meta({ examples: ['8d6b8a439e32'] })).exactOptional(),
        search_query: z
          .string()
          .meta({ examples: ['mental health'] })
          .exactOptional(),
      }),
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
    .input(z.object({ query: z.string().meta({ examples: ['blockchain'] }) }))
    .output(
      z.object({
        search_query: z
          .string()
          .meta({ examples: ['blockchain'] })
          .exactOptional(),
        tags: z.array(z.string().meta({ examples: ['blockchain-technology'] })).exactOptional(),
      }),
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
    .input(z.object({ query: z.string().meta({ examples: ['data engineer'] }) }))
    .output(
      z.object({
        search_query: z
          .string()
          .meta({ examples: ['data engineer'] })
          .exactOptional(),
        users: z.array(z.string().meta({ examples: ['1985b61817c3'] })).exactOptional(),
      }),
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
      z.object({
        topic_slug: z.string().meta({ examples: ['relationships'] }),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        top_writers: z.array(z.string().meta({ examples: ['1985b61817c3'] })).exactOptional(),
      }),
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
      z.object({
        tag: z.string().meta({ examples: ['artificial-intelligence'] }),
        mode: z.string().meta({ examples: ['new'] }),
        after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .meta({ examples: [10] })
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(25)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        topfeeds: z.array(z.string().meta({ examples: ['b2076afc4930'] })).exactOptional(),
      }),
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
    .input(z.object({ username: z.string().meta({ examples: ['nishu-jain'] }) }))
    .output(
      z.object({
        id: z
          .string()
          .meta({ description: 'Unique hash id of the user.', examples: ['1985b61817c3'] })
          .exactOptional(),
      }),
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
    .input(z.object({ user_id: z.string().meta({ examples: ['1985b61817c3'] }) }))
    .output(
      z.object({
        allow_notes: z.boolean().exactOptional(),
        bio: z
          .string()
          .meta({
            examples: [
              'Obsessed with Tech Biz Arts &amp; Words; Does NOT dumb down the writing; Skilled Wordsmith; Delivers the best',
            ],
          })
          .exactOptional(),
        followers_count: z
          .int32()
          .meta({ examples: [450] })
          .exactOptional(),
        following_count: z
          .int32()
          .meta({ examples: [4] })
          .exactOptional(),
        fullname: z
          .string()
          .meta({ examples: ['Nishu Jain'] })
          .exactOptional(),
        has_list: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        id: z
          .string()
          .meta({ examples: ['1985b61817c3'] })
          .exactOptional(),
        image_url: z
          .string()
          .meta({ examples: ['https://miro.medium.com/1*C92Hx7k9nRM7TPlrmhgW9w.jpeg'] })
          .exactOptional(),
        is_book_author: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        is_suspended: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        is_writer_program_enrolled: z.boolean().exactOptional(),
        medium_member_at: z
          .string()
          .meta({ examples: ['2020-06-24 16:05:46'] })
          .exactOptional(),
        top_writer_in: z.array(z.string().meta({ examples: ['programming'] })).exactOptional(),
        twitter_username: z
          .string()
          .meta({ examples: ['one_anachronism'] })
          .exactOptional(),
        username: z
          .string()
          .meta({ examples: ['nishu-jain'] })
          .exactOptional(),
      }),
    ),
  getUserUserIdArticles: oc
    .route({
      method: 'GET',
      path: '/user/{user_id}/articles',
      tags: ['User'],
      summary: "Get User's Articles",
      description: 'Returns the list of articles (`article_ids`) written by the user.\n',
    })
    .input(z.object({ user_id: z.string().meta({ examples: ['1985b61817c3'] }) }))
    .output(
      z.object({
        associated_articles: z
          .array(z.string().meta({ examples: ['562c5821b5f0'] }))
          .exactOptional(),
      }),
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
      z.object({
        user_id: z.string().meta({ examples: ['1985b61817c3'] }),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        followers: z.array(z.string().meta({ examples: ['105e6602fb79'] })).exactOptional(),
        id: z
          .string()
          .meta({ examples: ['14d5c41e0264'] })
          .exactOptional(),
      }),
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
      z.object({
        user_id: z.string().meta({ examples: ['14d5c41e0264'] }),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        following: z.array(z.string().meta({ examples: ['c61f93eeb8a5'] })).exactOptional(),
        id: z
          .string()
          .meta({ examples: ['14d5c41e0264'] })
          .exactOptional(),
      }),
    ),
  getUserUserIdInterests: oc
    .route({
      method: 'GET',
      path: '/user/{user_id}/interests',
      tags: ['User'],
      summary: "Get User's Interests",
      description: 'Returns a list of tags that the given user follows.\n',
    })
    .input(z.object({ user_id: z.string().meta({ examples: ['1985b61817c3'] }) }))
    .output(
      z.object({
        tags_followed: z
          .array(z.string().meta({ examples: ['software-engineering'] }))
          .exactOptional(),
      }),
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
    .input(z.object({ user_id: z.string().meta({ examples: ['5142451174a3'] }) }))
    .output(
      z.object({
        lists: z.array(z.string().meta({ examples: ['95b41261bee0'] })).exactOptional(),
        user_id: z
          .string()
          .meta({ examples: ['5142451174a3'] })
          .exactOptional(),
      }),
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
    .input(z.object({ user_id: z.string().meta({ examples: ['14d5c41e0264'] }) }))
    .output(
      z.object({
        publications: z.array(z.string().meta({ examples: ['bff2346ccdf1'] })).exactOptional(),
        user_id: z
          .string()
          .meta({ examples: ['14d5c41e0264'] })
          .exactOptional(),
      }),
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
    .input(z.object({ user_id: z.string().meta({ examples: ['1985b61817c3'] }) }))
    .output(
      z.object({
        associated_articles: z
          .array(z.string().meta({ examples: ['562c5821b5f0'] }))
          .exactOptional(),
      }),
    ),
}
