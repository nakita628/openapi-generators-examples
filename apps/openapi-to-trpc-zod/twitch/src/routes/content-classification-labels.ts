import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetContentClassificationLabelsResponseSchema } from '../components'

const t = initTRPC.create()

export const contentClassificationLabelsRouter = t.router({
  getContentClassificationLabels: t.procedure
    .input(z.object({ locale: z.string().exactOptional() }))
    .output(GetContentClassificationLabelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
