import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  SchemasPredictionResponseSchema,
  SchemasVersionPredictionRequestSchema,
} from '../components'

const t = initTRPC.create()

export const predictionsRouter = t.router({
  getPredictions: t.procedure
    .input(
      v.partial(
        v.object({
          created_after: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2025-01-01T00:00:00Z'] }),
          ),
          created_before: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2025-02-01T00:00:00Z'] }),
          ),
          source: v.literal('web'),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          next: v.nullable(v.pipe(v.string(), v.url())),
          previous: v.nullable(v.pipe(v.string(), v.url())),
          results: v.array(SchemasPredictionResponseSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPredictions: t.procedure
    .input(SchemasVersionPredictionRequestSchema)
    .output(SchemasPredictionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPredictionsPredictionId: t.procedure
    .input(v.object({ prediction_id: v.string() }))
    .output(SchemasPredictionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPredictionsPredictionIdCancel: t.procedure
    .input(v.object({ prediction_id: v.string() }))
    .output(SchemasPredictionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
