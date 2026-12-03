import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
    .output(v.partial(v.object({ status: v.boolean() }))),
  getV1CrawlQuery: oc
    .route({
      method: 'GET',
      path: '/v1/crawl/{query}',
      summary: 'Crawl',
      description:
        'Perform Google Search\n\n Parameters\n----------\nquery : the string query to perform search. supports advance queries. Check out https://moz.com/blog/the-ultimate-guide-to-the-google-search-parameters guide for formating\n\nReturns\n-------\njson: a the html source of the results page',
      successDescription: 'Successful Response',
    })
    .input(v.object({ query: v.string() }))
    .output(
      v.partial(v.object({ answer: v.string(), results: v.array(v.string()), total: v.string() })),
    ),
  getV1ImagesQuery: oc
    .route({
      method: 'GET',
      path: '/v1/images/{query}',
      summary: 'Images',
      description:
        'Perform Google Image Search\n\nParameters\n----------\nquery : the string query to perform search. supports advance queries.\n\nReturns\n-------\njson: a list of results with the link, description, and title for each result',
      successDescription: 'Successful Response',
    })
    .input(v.object({ query: v.string() }))
    .output(
      v.partial(
        v.object({
          answers: v.array(v.string()),
          image_results: v.array(
            v.partial(
              v.object({
                image: v.partial(v.object({ alt: v.string(), src: v.string() })),
                link: v.partial(
                  v.object({ domain: v.string(), href: v.string(), title: v.string() }),
                ),
              }),
            ),
          ),
          results: v.array(v.object({})),
          total: v.pipe(v.number(), v.integer()),
        }),
      ),
    ),
  getV1NewsQuery: oc
    .route({
      method: 'GET',
      path: '/v1/news/{query}',
      summary: 'News',
      description:
        'Perform Google News Search\n\n Parameters\n----------\nquery : the string query to perform search for Google news. A simple query for `president` will be `q=president`. An example of multiple keyword would be `q=news+about+presdient+trump`. News can also be filtered by country and language. For `US` news and in English the query will be `q=trump&ceid=US:en` for news in Great Britian the query will be `q=trump&ceid=GB:en`\n\nReturns\n-------\njson: {"feed": { "title" : "trump" ...} , "entites": [ {"title" : "Trump doubles down on divisive messaging in speech to honor Independence Day - CNN", "links": []} ...]}',
    })
    .input(v.object({ query: v.string() }))
    .output(
      v.partial(
        v.object({
          entries: v.array(
            v.partial(
              v.object({
                guidislink: v.string(),
                id: v.string(),
                link: v.string(),
                links: v.string(),
                published: v.string(),
                published_parsed: v.string(),
                source: v.string(),
                sub_articles: v.string(),
                summary: v.string(),
                summary_detail: v.string(),
                title: v.string(),
                title_detail: v.string(),
              }),
            ),
          ),
          feed: v.partial(
            v.object({
              generator: v.string(),
              generator_detail: v.string(),
              language: v.string(),
              link: v.string(),
              links: v.string(),
              publisher: v.string(),
              publisher_detail: v.string(),
              rights: v.string(),
              rights_detail: v.string(),
              subtitle: v.string(),
              subtitle_detail: v.string(),
              title: v.string(),
              updated: v.string(),
              updated_parsed: v.string(),
            }),
          ),
        }),
      ),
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
    .input(v.object({ query: v.string() }))
    .output(
      v.pipe(
        v.partial(
          v.object({
            answer: v.string(),
            results: v.array(
              v.partial(v.object({ description: v.string(), link: v.string(), title: v.string() })),
            ),
            total: v.string(),
          }),
        ),
        v.description('results'),
      ),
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
      v.partial(
        v.object({
          position: v.pipe(v.number(), v.integer()),
          query: v.string(),
          searched_results: v.pipe(v.number(), v.integer()),
          website: v.string(),
        }),
      ),
    ),
}
