import { oc } from '@orpc/contract'
import { type } from 'arktype'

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
      type({
        'developer?': type('string').describe("Full name of the API's developer"),
        'documentation?': type('string').describe("Link to the Medium API's documentation"),
        'email?': type('string').describe('Email ID of the developer'),
        'linkedin?': type('string').describe('LinkedIn Page URL'),
        'name?': type('string').describe('Full name of the API'),
        'twitter?': type('string').describe('Twitter Profile URL'),
        'website?': type('string').describe("Link to the Medium API's website"),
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
    .input(type({ article_id: type('string') }))
    .output(
      type({
        'author?': 'string',
        'claps?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'id?': 'string',
        'image_url?': 'string',
        'is_locked?': 'boolean',
        'is_series?': 'boolean',
        'lang?': 'string',
        'last_modified_at?': 'string',
        'publication_id?': 'string',
        'published_at?': 'string',
        'reading_time?': 'number',
        'responses_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'subtitle?': 'string',
        'tags?': 'string[]',
        'title?': 'string',
        'topics?': 'string[]',
        'url?': 'string',
        'voters?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'word_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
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
    .input(type({ article_id: type('string') }))
    .output(type({ 'content?': 'string' })),
  getArticleArticleIdFans: oc
    .route({
      method: 'GET',
      path: '/article/{article_id}/fans',
      tags: ['Article'],
      summary: 'Get Article Fans',
      description:
        'Returns a list of `user_ids` of the people who clapped on the article (a.k.a `voters`).\n',
    })
    .input(type({ article_id: type('string') }))
    .output(
      type({
        'article_id?': 'string',
        'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'voters?': 'string[]',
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
    .input(type({ article_id: type('string') }))
    .output(type({ 'markdown?': 'string' })),
  getArticleArticleIdRelated: oc
    .route({
      method: 'GET',
      path: '/article/{article_id}/related',
      tags: ['Article'],
      summary: 'Get Related Articles',
      description:
        'Returns a list of `article_ids` of the related posts. (Length = 5)\n\n**Note:** If the given article is self-published, related posts will belong to the same author,  else related posts will belong to the publication in which the article is published.\n',
    })
    .input(type({ article_id: type('string') }))
    .output(type({ 'id?': 'string', 'related_articles?': 'string[]' })),
  getArticleArticleIdResponses: oc
    .route({
      method: 'GET',
      path: '/article/{article_id}/responses',
      tags: ['Article'],
      summary: 'Get Article Responses',
      description:
        'Returns a list of responses (`response_ids`, same as `article_ids`) for a given article (`article_id`)\nNote: To see the content of the response, use the "Get Article\'s Content" endpoint\n',
    })
    .input(type({ article_id: type('string') }))
    .output(type({ 'id?': 'string', 'responses?': 'string[]' })),
  getLatestpostsTopicSlug: oc
    .route({
      method: 'GET',
      path: '/latestposts/{topic_slug}',
      tags: ['Misc'],
      summary: 'Get Latest Posts',
      description:
        'Returns a list of latest posts (`article_ids`) for a topic/niche (as classified by the Medium platform). Example of a topic/niche can be:\n* blockchain\n* relationships\n* mental-health, etc …\n\nThese are known as `topic_slugs`. At any given moment, this endpoint will return a list of 25 articles (`article_ids`).\n',
    })
    .input(type({ topic_slug: type('string') }))
    .output(type({ 'latestposts?': 'string[]' })),
  getListListId: oc
    .route({
      method: 'GET',
      path: '/list/{list_id}',
      tags: ['List'],
      summary: 'Get List Info',
      description:
        'Returns the list-related information such as *id, name, author, description,  thumbnail image url, creation datetime, last article inserted datetime,  number of articles in the list, claps, voters, and comments/responses*.\n',
    })
    .input(type({ list_id: type('string') }))
    .output(
      type({
        'author?': type('string').describe('`user_id` of the author'),
        'claps?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Number of articles in the list',
        ),
        'created_at?': 'string',
        'description?': 'string',
        'id?': 'string',
        'last_item_inserted_at?': 'string',
        'name?': 'string',
        'responses_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'thumbnail?': type('string').describe('Image URL'),
        'voters?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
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
    .input(type({ list_id: type('string') }))
    .output(type({ 'id?': 'string', 'list_articles?': 'string[]' })),
  getListListIdResponses: oc
    .route({
      method: 'GET',
      path: '/list/{list_id}/responses',
      tags: ['List'],
      summary: 'Get List Responses',
      description:
        'Returns an array of `response_ids` of the comments (same as `article_ids`) on the given Medium List.\n',
    })
    .input(type({ list_id: type('string') }))
    .output(type({ 'id?': 'string', 'responses?': 'string[]' })),
  getPublicationIdForPublicationSlug: oc
    .route({
      method: 'GET',
      path: '/publication/id_for/{publication_slug}',
      tags: ['Publication'],
      summary: 'Get Publication ID',
      description:
        "Returns the unique `publication_id` for the given `publication_slug`.\n\n**Note:** You can find the `publication_slug` from the publication's homepage URL.\n- medium.com/**publication_slug**\n",
    })
    .input(type({ publication_slug: type('string') }))
    .output(
      type({
        'publication_id?': type('string').describe('Unique hash id of the publication.'),
        'publication_slug?': type('string').describe(
          'Same publication slug that you passed in the path parameters.',
        ),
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
    .input(type({ publication_id: type('string') }))
    .output(
      type({
        'creator?': 'string',
        'description?': 'string',
        'editors?': 'string[]',
        'facebook_pagename?': 'string',
        'followers?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'id?': 'string',
        'instagram_username?': 'string',
        'name?': 'string',
        'slug?': 'string',
        'tagline?': 'string',
        'tags?': 'string[]',
        'twitter_username?': 'string',
        'url?': 'string',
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
    .input(type({ publication_id: type('string'), 'from?': type('string') }))
    .output(type({ 'publication_articles?': 'string[]' })),
  getPublicationPublicationIdNewsletter: oc
    .route({
      method: 'GET',
      path: '/publication/{publication_id}/newsletter',
      tags: ['Publication'],
      summary: 'Get Publication Newsletter',
      description:
        'Returns the newsletter related information such as *id, name, description, slug, creator_id, subscribers, image_url, etc …*\n\n**Note:** If you don\'t know the `publication_id`, you can get it from any article published by it. Use endpoint "/article/{article_id}" to retrieve the `publication_id`.\n',
    })
    .input(type({ publication_id: type('string') }))
    .output(
      type({
        'creator_id?': 'string',
        'description?': 'string',
        'id?': 'string',
        'image?': 'string',
        'name?': 'string',
        'slug?': 'string',
        'subscribers?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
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
    .input(type({ tag: type('string') }))
    .output(type({ 'given_tag?': 'string', 'related_tags?': 'string[]' })),
  getSearchArticlesQueryQuery: oc
    .route({
      method: 'GET',
      path: '/search/articles?query={query}',
      tags: ['Search'],
      summary: 'Search Articles',
      description:
        'Returns the list of `articles_ids` for the given search query results. (Max Length = 1000)\n',
    })
    .input(type({ query: type('string') }))
    .output(type({ 'articles?': 'string[]', 'search_query?': 'string' })),
  getSearchListsQueryQuery: oc
    .route({
      method: 'GET',
      path: '/search/lists?query={query}',
      tags: ['Search'],
      summary: 'Search Lists',
      description:
        'Returns an array of `list_ids` for the given search query results. (Max Length = 1000)\n',
    })
    .input(type({ query: type('string') }))
    .output(type({ 'lists?': 'string[]', 'search_query?': 'string' })),
  getSearchPublicationsQueryQuery: oc
    .route({
      method: 'GET',
      path: '/search/publications?query={query}',
      tags: ['Search'],
      summary: 'Search Publications',
      description:
        'Returns the list of `publication_ids` for the given search query results. (Max Length = 1000)\n',
    })
    .input(type({ query: type('string') }))
    .output(type({ 'publications?': 'string[]', 'search_query?': 'string' })),
  getSearchTagsQueryQuery: oc
    .route({
      method: 'GET',
      path: '/search/tags?query={query}',
      tags: ['Search'],
      summary: 'Search Tags',
      description:
        'Returns a list of `tags` for the given search query results. (Max Length = 1000)\n',
    })
    .input(type({ query: type('string') }))
    .output(type({ 'search_query?': 'string', 'tags?': 'string[]' })),
  getSearchUsersQueryQuery: oc
    .route({
      method: 'GET',
      path: '/search/users?query={query}',
      tags: ['Search'],
      summary: 'Search Users',
      description:
        'Returns a list of `user_ids` for the given search query results. (Max Length = 1000)\n',
    })
    .input(type({ query: type('string') }))
    .output(type({ 'search_query?': 'string', 'users?': 'string[]' })),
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
      type({
        topic_slug: type('string'),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type({ 'top_writers?': 'string[]' })),
  getTopfeedsTagMode: oc
    .route({
      method: 'GET',
      path: '/topfeeds/{tag}/{mode}',
      tags: ['Misc'],
      summary: 'Get Topfeeds',
      description: 'Returns a list of `article_ids` (length: 25) for the given `tag` and `mode`.\n',
    })
    .input(
      type({
        tag: type('string'),
        mode: type('string'),
        'after?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type({ 'topfeeds?': 'string[]' })),
  getUserIdForUsername: oc
    .route({
      method: 'GET',
      path: '/user/id_for/{username}',
      tags: ['User'],
      summary: 'Get User ID',
      description:
        "Returns the unique `user_id` for the given `username`.\n\n**Note:** You can find the `username` from the user's/author's profile page URL. \n- **username**.medium.com\n- medium.com/@**username**\n",
    })
    .input(type({ username: type('string') }))
    .output(type({ 'id?': type('string').describe('Unique hash id of the user.') })),
  getUserUserId: oc
    .route({
      method: 'GET',
      path: '/user/{user_id}',
      tags: ['User'],
      summary: 'Get User Info',
      description:
        "Returns user related information like *Full name, Bio, Followers count, Following count, Twitter username, Profile-image URL, User ID, etc...* \n\nIt takes `user_id` as the path parameter.\n\n**Note:** If you don't know the `user_id`, then you can get it from the endpoint\\\n'/user/id_for/{`username`}'.\n",
    })
    .input(type({ user_id: type('string') }))
    .output(
      type({
        'allow_notes?': 'boolean',
        'bio?': 'string',
        'followers_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'following_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'fullname?': 'string',
        'has_list?': 'boolean',
        'id?': 'string',
        'image_url?': 'string',
        'is_book_author?': 'boolean',
        'is_suspended?': 'boolean',
        'is_writer_program_enrolled?': 'boolean',
        'medium_member_at?': 'string',
        'top_writer_in?': 'string[]',
        'twitter_username?': 'string',
        'username?': 'string',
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
    .input(type({ user_id: type('string') }))
    .output(type({ 'associated_articles?': 'string[]' })),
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
      type({
        user_id: type('string'),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type({ 'followers?': 'string[]', 'id?': 'string' })),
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
      type({
        user_id: type('string'),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type({ 'following?': 'string[]', 'id?': 'string' })),
  getUserUserIdInterests: oc
    .route({
      method: 'GET',
      path: '/user/{user_id}/interests',
      tags: ['User'],
      summary: "Get User's Interests",
      description: 'Returns a list of tags that the given user follows.\n',
    })
    .input(type({ user_id: type('string') }))
    .output(type({ 'tags_followed?': 'string[]' })),
  getUserUserIdLists: oc
    .route({
      method: 'GET',
      path: '/user/{user_id}/lists',
      tags: ['User'],
      summary: "Get User's Lists",
      description:
        'Returns an array of `list_ids` created by the user.\n\n**Note:** You can check whether the use has created lists or not beforehand. Check the  `has_list` attribute in the "Article Info" endpoint.\n',
    })
    .input(type({ user_id: type('string') }))
    .output(type({ 'lists?': 'string[]', 'user_id?': 'string' })),
  getUserUserIdPublications: oc
    .route({
      method: 'GET',
      path: '/user/{user_id}/publications',
      tags: ['User'],
      summary: "Get User's Publications",
      description:
        'Returns a list of `publication_ids` where the user is the editor and/or creator.\n',
    })
    .input(type({ user_id: type('string') }))
    .output(type({ 'publications?': 'string[]', 'user_id?': 'string' })),
  getUserUserIdTopArticles: oc
    .route({
      method: 'GET',
      path: '/user/{user_id}/top_articles',
      tags: ['User'],
      summary: "Get User's Top Articles",
      description:
        "Returns a list of `article_ids` of the top 10 articles on the user's profile, for a given `user_id`.\n",
    })
    .input(type({ user_id: type('string') }))
    .output(type({ 'associated_articles?': 'string[]' })),
}
