import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ data: ProducerSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProducersIdFull: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ data: ProducerFullSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProducersIdExternal: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(ExternalLinksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProducers: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.pipe(v.number(), v.integer()),
          limit: v.pipe(v.number(), v.integer()),
          q: v.string(),
          order_by: ProducersQueryOrderbySchema,
          sort: SearchQuerySortSchema,
          letter: v.string(),
        }),
      ),
    )
    .output(ProducersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
