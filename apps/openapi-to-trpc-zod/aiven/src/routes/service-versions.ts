import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListServiceVersionsResponseSchema } from '../components'

const t = initTRPC.create()

export const serviceVersionsRouter = t.router({
  getServiceVersions: t.procedure
    .input(
      z.object({
        visible_until: z
          .enum(['end-of-availability', 'end-of-life'])
          .default('end-of-availability')
          .exactOptional(),
      }),
    )
    .output(ListServiceVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
