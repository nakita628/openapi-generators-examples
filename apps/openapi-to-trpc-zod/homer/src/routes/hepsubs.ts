import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        'page[limit]': z.int().min(1).max(1000).exactOptional(),
        'page[cursor]': z.string().exactOptional(),
        sort: z.string().exactOptional(),
        'filter[profile]': z.string().exactOptional(),
        'filter[hepid]': z.int().exactOptional(),
        'filter[hep_alias]': z.string().exactOptional(),
      }),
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
    .input(z.object({ hepsubId: z.string() }))
    .output(HepsubResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putHepsubsHepsubId: t.procedure
    .input(
      z.object({
        hepsubId: z.string(),
        guid: z.string().exactOptional(),
        profile: z.string().exactOptional(),
        hepid: z.int().exactOptional(),
        hep_alias: z.string().exactOptional(),
        version: z.int().exactOptional(),
        mapping: z.object({}).exactOptional(),
      }),
    )
    .output(IdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteHepsubsHepsubId: t.procedure.input(z.object({ hepsubId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
