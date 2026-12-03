import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const publicationRouter = t.router({
  getPublicationIdForPublicationSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          publication_slug: Schema.String.annotate({ jsonSchemaExamples: ['codex'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          publication_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Unique hash id of the publication.',
              jsonSchemaExamples: ['29038077e4c6'],
            }),
          ),
          publication_slug: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Same publication slug that you passed in the path parameters.',
              jsonSchemaExamples: ['codex'],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicationPublicationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          publication_id: Schema.String.annotate({ jsonSchemaExamples: ['98111c9905da'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          creator: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['8a819983d566'] }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                "Towards AI is the world's leading AI and technology publication. Publishing unbiased AI and technology-related articles. Read by thought-leaders and decision-makers around the world.",
              ],
            }),
          ),
          editors: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['aea8a19ea239'] })),
          ),
          facebook_pagename: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['towardsAl'] }),
          ),
          followers: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [25260] }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['98111c9905da'] })),
          instagram_username: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['towards_ai'] }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Towards AI'] })),
          slug: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['towards-artificial-intelligence'] }),
          ),
          tagline: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ["The World's Leading AI and Technology Publication"],
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({ jsonSchemaExamples: ['ARTIFICIAL INTELLIGENCE'] }),
            ),
          ),
          twitter_username: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['towards_AI'] }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['pub.towardsai.net'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicationPublicationIdArticles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          publication_id: Schema.String.annotate({ jsonSchemaExamples: ['98111c9905da'] }),
          from: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-01-31T13:10:00'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          publication_articles: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['67fa62fc1971'] })),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicationPublicationIdNewsletter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          publication_id: Schema.String.annotate({ jsonSchemaExamples: ['98111c9905da'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          creator_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['aea8a19ea239'] }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'We have moved our newsletter. Subscribe → https://ws.towardsai.net/subscribe',
              ],
            }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['d710a73cd042'] })),
          image: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['https://miro.medium.com/1*j2OVd7j2o2FHeE7T8TzpXw.png'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['This AI newsletter is all you need'] }),
          ),
          slug: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['this-ai-newsletter-is-all-you-need'] }),
          ),
          subscribers: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [6752] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
