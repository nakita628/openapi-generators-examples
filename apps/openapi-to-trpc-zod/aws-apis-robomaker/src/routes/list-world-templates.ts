import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListWorldTemplatesResponseSchema } from '../components'

const t = initTRPC.create()

export const listWorldTemplatesRouter = t.router({
  postListWorldTemplates: t.procedure
    .input(
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    )
    .output(ListWorldTemplatesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
