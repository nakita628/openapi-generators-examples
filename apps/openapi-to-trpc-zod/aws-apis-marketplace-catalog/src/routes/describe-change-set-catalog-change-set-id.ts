import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeChangeSetResponseSchema } from '../components'

const t = initTRPC.create()

export const DescribeChangeSetCatalogChangeSetIdRouter = t.router({
  getDescribeChangeSetCatalogChangeSetId: t.procedure
    .input(
      z.object({
        catalog: z
          .string()
          .regex(/^[a-zA-Z]+$/)
          .min(1)
          .max(64),
        changeSetId: z
          .string()
          .regex(/^[\w\-]+$/)
          .min(1)
          .max(255),
      }),
    )
    .output(DescribeChangeSetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
