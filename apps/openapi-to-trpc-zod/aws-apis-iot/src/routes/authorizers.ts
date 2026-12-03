import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListAuthorizersResponseSchema } from '../components'

const t = initTRPC.create()

export const authorizersRouter = t.router({
  getAuthorizers: t.procedure
    .input(
      z.object({
        pageSize: z.int().min(1).max(250).exactOptional(),
        marker: z
          .string()
          .regex(/[A-Za-z0-9+\/]+={0,2}/)
          .max(1024)
          .exactOptional(),
        isAscendingOrder: z.boolean().exactOptional(),
        status: z.enum(['ACTIVE', 'INACTIVE']).exactOptional(),
      }),
    )
    .output(ListAuthorizersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
