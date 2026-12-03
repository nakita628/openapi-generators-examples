import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetDelegationsResponseSchema } from '../components'

const t = initTRPC.create()

export const delegationsRouter = t.router({
  getDelegations: t.procedure
    .input(
      z.object({
        nextToken: z
          .string()
          .regex(/^[A-Za-z0-9+\/=]*$/)
          .min(1)
          .max(1000)
          .exactOptional(),
        maxResults: z
          .int()
          .min(1)
          .max(1000)
          .meta({ description: 'Max results in the page.' })
          .exactOptional(),
      }),
    )
    .output(GetDelegationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
