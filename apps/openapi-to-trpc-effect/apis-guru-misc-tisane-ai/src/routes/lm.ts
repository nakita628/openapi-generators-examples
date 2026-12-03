import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const lmRouter = t.router({
  getLmFamily: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['{family_id}'] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          definition: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'a literary technique that introduces a radical change in the direction or expected outcome of the plot in a work of fiction',
              ],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['plot twist'] }),
          ),
          hypernyms: Schema.optionalKey(
            Schema.Array(
              Schema.Array(Schema.Number.annotate({ jsonSchemaExamples: [49398] })).annotate({
                jsonSchemaExamples: [[49398, 1]],
              }),
            ).annotate({
              jsonSchemaExamples: [
                [
                  [49398, 1],
                  [50078, 1],
                  [49393, 2],
                  [50079, 2],
                  [49327, 3],
                  [10295, 4],
                ],
              ],
            }),
          ),
          permId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          requestId: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['d67becb4-bf42-4ab8-854d-9442d956e43b'],
            }),
          ),
          wikidata: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Q1321123'] }),
          ),
          wordnet30: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
