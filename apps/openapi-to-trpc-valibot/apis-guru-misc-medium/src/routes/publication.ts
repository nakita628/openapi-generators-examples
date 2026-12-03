import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const publicationRouter = t.router({
  getPublicationIdForPublicationSlug: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicationPublicationId: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicationPublicationIdArticles: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicationPublicationIdNewsletter: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
