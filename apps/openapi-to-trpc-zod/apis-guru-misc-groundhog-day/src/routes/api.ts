import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GroundhogSchema, PredictionSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1: t.procedure
    .output(
      z.object({
        _links: z
          .object({
            groundhog: z.object({ href: z.string() }).exactOptional(),
            groundhogs: z.object({ href: z.string() }).exactOptional(),
            predictions: z.object({ href: z.string() }).exactOptional(),
            self: z.object({ href: z.string() }).exactOptional(),
            spec: z.object({ href: z.string() }).exactOptional(),
          })
          .exactOptional(),
        message: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Groundhogs: t.procedure
    .input(
      z.object({
        country: z
          .string()
          .meta({ examples: ['Canada or USA'] })
          .exactOptional(),
        isGroundhog: z.enum(['1', '0', 'true', 'false']).exactOptional(),
      }),
    )
    .output(z.object({ groundhogs: z.array(GroundhogSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroundhogsSlug: t.procedure
    .input(z.object({ slug: z.string() }))
    .output(z.object({ groundhog: GroundhogSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Predictions: t.procedure
    .input(z.object({ year: z.int().min(1886).exactOptional() }))
    .output(z.object({ predictions: z.array(PredictionSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Spec: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
