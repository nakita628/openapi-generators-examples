import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeEntityResponseSchema } from '../components'

const t = initTRPC.create()

export const DescribeEntityCatalogEntityIdRouter = t.router({
  getDescribeEntityCatalogEntityId: t.procedure
    .input(
      z.object({
        catalog: z
          .string()
          .regex(/^[a-zA-Z]+$/)
          .min(1)
          .max(64),
        entityId: z
          .string()
          .regex(/^[\w\-]+$/)
          .min(1)
          .max(255),
      }),
    )
    .output(DescribeEntityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
