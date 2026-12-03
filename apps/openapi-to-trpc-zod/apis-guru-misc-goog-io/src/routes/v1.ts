import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SerpDataSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1CrawlQuery: t.procedure
    .input(z.object({ query: z.string() }))
    .output(
      z.object({
        answer: z.string().exactOptional(),
        results: z.array(z.string()).exactOptional(),
        total: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ImagesQuery: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NewsQuery: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SearchQuery: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Serp: t.procedure
    .input(SerpDataSchema)
    .output(
      z.object({
        position: z.int().exactOptional(),
        query: z.string().exactOptional(),
        searched_results: z.int().exactOptional(),
        website: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
