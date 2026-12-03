import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OccupationBaseResponseSchema, OccupationFullResponseSchema } from '../components'

const t = initTRPC.create()

export const occupationRouter = t.router({
  getOccupation: t.procedure
    .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
    .output(OccupationFullResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOccupationSearch: t.procedure
    .input(
      z.object({
        pageNumber: z.int32().exactOptional(),
        pageSize: z.int32().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(OccupationBaseResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOccupationSearch: t.procedure
    .input(
      z.object({
        pageNumber: z.int32().exactOptional(),
        pageSize: z.int32().exactOptional(),
        sort: z.string().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(OccupationBaseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
