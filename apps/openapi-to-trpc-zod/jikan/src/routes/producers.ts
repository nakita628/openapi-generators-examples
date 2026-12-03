import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ExternalLinksSchema,
  ProducerFullSchema,
  ProducerSchema,
  ProducersQueryOrderbySchema,
  ProducersSchema,
  SearchQuerySortSchema,
} from '../components'

const t = initTRPC.create()

export const producersRouter = t.router({
  getProducersId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.object({ data: ProducerSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProducersIdFull: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.object({ data: ProducerFullSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProducersIdExternal: t.procedure
    .input(z.object({ id: z.int() }))
    .output(ExternalLinksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProducers: t.procedure
    .input(
      z.object({
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        q: z.string().exactOptional(),
        order_by: ProducersQueryOrderbySchema.exactOptional(),
        sort: SearchQuerySortSchema.exactOptional(),
        letter: z.string().exactOptional(),
      }),
    )
    .output(ProducersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
