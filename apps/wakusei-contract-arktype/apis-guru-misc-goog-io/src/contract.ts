import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { SerpDataSchema } from './components'

export const contract = {
  get: oc
    .route({
      method: 'GET',
      path: '/',
      summary: 'Status',
      description: 'It "status" == true then API is up, else the API is down',
      successDescription: 'Successful Response',
    })
    .output(type({ 'status?': 'boolean' })),
  getV1CrawlQuery: oc
    .route({
      method: 'GET',
      path: '/v1/crawl/{query}',
      summary: 'Crawl',
      description:
        'Perform Google Search\n\n Parameters\n----------\nquery : the string query to perform search. supports advance queries. Check out https://moz.com/blog/the-ultimate-guide-to-the-google-search-parameters guide for formating\n\nReturns\n-------\njson: a the html source of the results page',
      successDescription: 'Successful Response',
    })
    .input(type({ query: type('string') }))
    .output(type({ 'answer?': 'string', 'results?': 'string[]', 'total?': 'string' })),
  getV1ImagesQuery: oc
    .route({
      method: 'GET',
      path: '/v1/images/{query}',
      summary: 'Images',
      description:
        'Perform Google Image Search\n\nParameters\n----------\nquery : the string query to perform search. supports advance queries.\n\nReturns\n-------\njson: a list of results with the link, description, and title for each result',
      successDescription: 'Successful Response',
    })
    .input(type({ query: type('string') }))
    .output(
      type({
        'answers?': 'string[]',
        'image_results?': type(
          type({
            'image?': type({ 'alt?': 'string', 'src?': 'string' }),
            'link?': type({ 'domain?': 'string', 'href?': 'string', 'title?': 'string' }),
          }),
        ).array(),
        'results?': type(type({})).array(),
        'total?': 'number.integer',
      }),
    ),
  getV1NewsQuery: oc
    .route({
      method: 'GET',
      path: '/v1/news/{query}',
      summary: 'News',
      description:
        'Perform Google News Search\n\n Parameters\n----------\nquery : the string query to perform search for Google news. A simple query for `president` will be `q=president`. An example of multiple keyword would be `q=news+about+presdient+trump`. News can also be filtered by country and language. For `US` news and in English the query will be `q=trump&ceid=US:en` for news in Great Britian the query will be `q=trump&ceid=GB:en`\n\nReturns\n-------\njson: {"feed": { "title" : "trump" ...} , "entites": [ {"title" : "Trump doubles down on divisive messaging in speech to honor Independence Day - CNN", "links": []} ...]}',
    })
    .input(type({ query: type('string') }))
    .output(
      type({
        'entries?': type(
          type({
            'guidislink?': 'string',
            'id?': 'string',
            'link?': 'string',
            'links?': 'string',
            'published?': 'string',
            'published_parsed?': 'string',
            'source?': 'string',
            'sub_articles?': 'string',
            'summary?': 'string',
            'summary_detail?': 'string',
            'title?': 'string',
            'title_detail?': 'string',
          }),
        ).array(),
        'feed?': type({
          'generator?': 'string',
          'generator_detail?': 'string',
          'language?': 'string',
          'link?': 'string',
          'links?': 'string',
          'publisher?': 'string',
          'publisher_detail?': 'string',
          'rights?': 'string',
          'rights_detail?': 'string',
          'subtitle?': 'string',
          'subtitle_detail?': 'string',
          'title?': 'string',
          'updated?': 'string',
          'updated_parsed?': 'string',
        }),
      }),
    ),
  getV1SearchQuery: oc
    .route({
      method: 'GET',
      path: '/v1/search/{query}',
      summary: 'Search',
      description:
        'Perform Google Search\n\nParameters\n----------\nquery : the string query to perform search. supports advance queries. Check out https://moz.com/blog/the-ultimate-guide-to-the-google-search-parameters guide for formating\n\nReturns\n-------\njson: a list of results with the link, description, and title for each result',
      successDescription: 'Successful Response',
    })
    .input(type({ query: type('string') }))
    .output(
      type({
        'answer?': 'string',
        'results?': type(
          type({ 'description?': 'string', 'link?': 'string', 'title?': 'string' }),
        ).array(),
        'total?': 'string',
      }).describe('results'),
    ),
  postV1Serp: oc
    .route({
      method: 'POST',
      path: '/v1/serp/',
      summary: 'SERP',
      description:
        'Perform Google Search and search for website in Search Engine Results Pages (SERP)\n\nParameters\n----------\nquery : the string query to perform search. supports advance queries. Check out https://moz.com/blog/the-ultimate-guide-to-the-google-search-parameters guide for formatting, it is recommended to set the query `&num=100`\n\nReturns\n-------\njson: a list of results with the query, website, searched_results, and position. json["position"] will be set to -1 if website is not found in results',
      successDescription: 'Successful Response',
    })
    .input(SerpDataSchema)
    .output(
      type({
        'position?': 'number.integer',
        'query?': 'string',
        'searched_results?': 'number.integer',
        'website?': 'string',
      }),
    ),
}
