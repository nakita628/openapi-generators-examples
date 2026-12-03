import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const publicationRouter = t.router({
  getPublicationIdForPublicationSlug: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicationPublicationId: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicationPublicationIdArticles: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicationPublicationIdNewsletter: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
