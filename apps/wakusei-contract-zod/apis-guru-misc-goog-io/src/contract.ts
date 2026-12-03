import { oc } from '@orpc/contract'
import * as z from 'zod'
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
    .output(z.object({ status: z.boolean().exactOptional() })),
  getV1CrawlQuery: oc
    .route({
      method: 'GET',
      path: '/v1/crawl/{query}',
      summary: 'Crawl',
      description:
        'Perform Google Search\n\n Parameters\n----------\nquery : the string query to perform search. supports advance queries. Check out https://moz.com/blog/the-ultimate-guide-to-the-google-search-parameters guide for formating\n\nReturns\n-------\njson: a the html source of the results page',
      successDescription: 'Successful Response',
    })
    .input(z.object({ query: z.string() }))
    .output(
      z.object({
        answer: z.string().exactOptional(),
        results: z.array(z.string()).exactOptional(),
        total: z.string().exactOptional(),
      }),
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
    .input(z.object({ query: z.string() }))
    .output(
      z.object({
        answers: z.array(z.string()).exactOptional(),
        image_results: z
          .array(
            z.object({
              image: z
                .object({ alt: z.string().exactOptional(), src: z.string().exactOptional() })
                .exactOptional(),
              link: z
                .object({
                  domain: z.string().exactOptional(),
                  href: z.string().exactOptional(),
                  title: z.string().exactOptional(),
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        results: z.array(z.object({})).exactOptional(),
        total: z.int().exactOptional(),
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
    .input(z.object({ query: z.string() }))
    .output(
      z.object({
        entries: z
          .array(
            z.object({
              guidislink: z.string().exactOptional(),
              id: z.string().exactOptional(),
              link: z.string().exactOptional(),
              links: z.string().exactOptional(),
              published: z.string().exactOptional(),
              published_parsed: z.string().exactOptional(),
              source: z.string().exactOptional(),
              sub_articles: z.string().exactOptional(),
              summary: z.string().exactOptional(),
              summary_detail: z.string().exactOptional(),
              title: z.string().exactOptional(),
              title_detail: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        feed: z
          .object({
            generator: z.string().exactOptional(),
            generator_detail: z.string().exactOptional(),
            language: z.string().exactOptional(),
            link: z.string().exactOptional(),
            links: z.string().exactOptional(),
            publisher: z.string().exactOptional(),
            publisher_detail: z.string().exactOptional(),
            rights: z.string().exactOptional(),
            rights_detail: z.string().exactOptional(),
            subtitle: z.string().exactOptional(),
            subtitle_detail: z.string().exactOptional(),
            title: z.string().exactOptional(),
            updated: z.string().exactOptional(),
            updated_parsed: z.string().exactOptional(),
          })
          .exactOptional(),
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
    .input(z.object({ query: z.string() }))
    .output(
      z
        .object({
          answer: z.string().exactOptional(),
          results: z
            .array(
              z.object({
                description: z.string().exactOptional(),
                link: z.string().exactOptional(),
                title: z.string().exactOptional(),
              }),
            )
            .exactOptional(),
          total: z.string().exactOptional(),
        })
        .meta({ description: 'results' }),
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
      z.object({
        position: z.int().exactOptional(),
        query: z.string().exactOptional(),
        searched_results: z.int().exactOptional(),
        website: z.string().exactOptional(),
      }),
    ),
}
