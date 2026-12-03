import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeEntityResponseSchema } from '../components'

const t = initTRPC.create()

export const DescribeEntityCatalogEntityIdRouter = t.router({
  getDescribeEntityCatalogEntityId: t.procedure
    .input(
      v.object({
        catalog: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        entityId: v.pipe(
          v.string(),
          v.regex(/^[\w\-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      }),
    )
    .output(DescribeEntityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
