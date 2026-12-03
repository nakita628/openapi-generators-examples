import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  HepsubListResponseSchema,
  HepsubResponseSchema,
  HepsubSchemaSchema,
  IdResponseSchema,
} from '../components'

const t = initTRPC.create()

export const hepsubsRouter = t.router({
  getHepsubs: t.procedure
    .input(
      v.partial(
        v.object({
          'page[limit]': v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          'page[cursor]': v.string(),
          sort: v.string(),
          'filter[profile]': v.string(),
          'filter[hepid]': v.pipe(v.number(), v.integer()),
          'filter[hep_alias]': v.string(),
        }),
      ),
    )
    .output(HepsubListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHepsubs: t.procedure
    .input(HepsubSchemaSchema)
    .output(IdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHepsubsHepsubId: t.procedure
    .input(v.object({ hepsubId: v.string() }))
    .output(HepsubResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putHepsubsHepsubId: t.procedure
    .input(
      v.object({
        hepsubId: v.string(),
        guid: v.optional(v.string()),
        profile: v.optional(v.string()),
        hepid: v.optional(v.pipe(v.number(), v.integer())),
        hep_alias: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        mapping: v.optional(v.object({})),
      }),
    )
    .output(IdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteHepsubsHepsubId: t.procedure.input(v.object({ hepsubId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
