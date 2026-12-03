import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { RequestEntitySchema } from '../components'

const t = initTRPC.create()

export const requestsRouter = t.router({
  getRequests: t.procedure
    .input(
      z.object({
        cursor: z.string().exactOptional(),
        per_page: z.int32().exactOptional(),
        sort_by: z.object({}).exactOptional(),
        mine: z.boolean().exactOptional(),
        path: z.string().exactOptional(),
      }),
    )
    .output(z.array(RequestEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRequests: t.procedure.output(RequestEntitySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRequestsFoldersPath: t.procedure
    .input(
      z.object({
        cursor: z.string().exactOptional(),
        per_page: z.int32().exactOptional(),
        sort_by: z.object({}).exactOptional(),
        mine: z.boolean().exactOptional(),
        path: z.string(),
      }),
    )
    .output(z.array(RequestEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRequestsId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
