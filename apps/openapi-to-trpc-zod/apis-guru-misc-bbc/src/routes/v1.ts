import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NitroSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1BrandsPid: t.procedure
    .input(z.object({ pid: z.string() }))
    .output(NitroSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BrandsPidFranchises: t.procedure
    .input(z.object({ pid: z.string() }))
    .output(NitroSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EpisodesPid: t.procedure
    .input(z.object({ pid: z.string() }))
    .output(NitroSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EpisodesPidAncestors: t.procedure
    .input(z.object({ pid: z.string() }))
    .output(NitroSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EpisodesPidFormats: t.procedure
    .input(z.object({ pid: z.string() }))
    .output(NitroSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EpisodesPidGenreGroups: t.procedure
    .input(z.object({ pid: z.string() }))
    .output(NitroSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ImagesPid: t.procedure
    .input(z.object({ pid: z.string() }))
    .output(NitroSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MasterBrandsMbid: t.procedure
    .input(z.object({ mbid: z.string() }))
    .output(NitroSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PromotionsPid: t.procedure
    .input(z.object({ pid: z.string() }))
    .output(NitroSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
