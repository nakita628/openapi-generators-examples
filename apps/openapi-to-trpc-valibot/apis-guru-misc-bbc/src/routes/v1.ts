import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { NitroSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1BrandsPid: t.procedure
    .input(v.object({ pid: v.string() }))
    .output(NitroSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BrandsPidFranchises: t.procedure
    .input(v.object({ pid: v.string() }))
    .output(NitroSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EpisodesPid: t.procedure
    .input(v.object({ pid: v.string() }))
    .output(NitroSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EpisodesPidAncestors: t.procedure
    .input(v.object({ pid: v.string() }))
    .output(NitroSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EpisodesPidFormats: t.procedure
    .input(v.object({ pid: v.string() }))
    .output(NitroSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EpisodesPidGenreGroups: t.procedure
    .input(v.object({ pid: v.string() }))
    .output(NitroSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ImagesPid: t.procedure
    .input(v.object({ pid: v.string() }))
    .output(NitroSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MasterBrandsMbid: t.procedure
    .input(v.object({ mbid: v.string() }))
    .output(NitroSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PromotionsPid: t.procedure
    .input(v.object({ pid: v.string() }))
    .output(NitroSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
