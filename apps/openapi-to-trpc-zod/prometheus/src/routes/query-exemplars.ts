import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { QueryExemplarsOutputBodySchema } from '../components'

const t = initTRPC.create()

export const queryExemplarsRouter = t.router({
  getQueryExemplars: t.procedure
    .input(
      z.object({
        start: z
          .xor([
            z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
            z.number().meta({ description: 'Unix timestamp in seconds.' }),
          ])
          .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
          .exactOptional(),
        end: z
          .xor([
            z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
            z.number().meta({ description: 'Unix timestamp in seconds.' }),
          ])
          .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
          .exactOptional(),
        query: z.string(),
      }),
    )
    .output(QueryExemplarsOutputBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueryExemplars: t.procedure.output(QueryExemplarsOutputBodySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
