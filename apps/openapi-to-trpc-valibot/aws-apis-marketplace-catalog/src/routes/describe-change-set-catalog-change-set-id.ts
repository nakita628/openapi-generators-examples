import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeChangeSetResponseSchema } from '../components'

const t = initTRPC.create()

export const DescribeChangeSetCatalogChangeSetIdRouter = t.router({
  getDescribeChangeSetCatalogChangeSetId: t.procedure
    .input(
      v.object({
        catalog: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        changeSetId: v.pipe(
          v.string(),
          v.regex(/^[\w\-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      }),
    )
    .output(DescribeChangeSetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
