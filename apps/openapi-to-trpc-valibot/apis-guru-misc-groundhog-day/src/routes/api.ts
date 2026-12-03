import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GroundhogSchema, PredictionSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1: t.procedure
    .output(
      v.object({
        _links: v.optional(
          v.partial(
            v.object({
              groundhog: v.object({ href: v.string() }),
              groundhogs: v.object({ href: v.string() }),
              predictions: v.object({ href: v.string() }),
              self: v.object({ href: v.string() }),
              spec: v.object({ href: v.string() }),
            }),
          ),
        ),
        message: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Groundhogs: t.procedure
    .input(
      v.partial(
        v.object({
          country: v.pipe(v.string(), v.metadata({ examples: ['Canada or USA'] })),
          isGroundhog: v.picklist(['1', '0', 'true', 'false']),
        }),
      ),
    )
    .output(v.partial(v.object({ groundhogs: v.array(GroundhogSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroundhogsSlug: t.procedure
    .input(v.object({ slug: v.string() }))
    .output(v.partial(v.object({ groundhog: GroundhogSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Predictions: t.procedure
    .input(v.partial(v.object({ year: v.pipe(v.number(), v.integer(), v.minValue(1886)) })))
    .output(v.partial(v.object({ predictions: v.array(PredictionSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Spec: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
