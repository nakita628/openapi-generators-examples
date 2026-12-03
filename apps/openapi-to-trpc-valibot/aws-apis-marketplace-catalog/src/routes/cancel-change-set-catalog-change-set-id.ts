import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CancelChangeSetResponseSchema } from '../components'

const t = initTRPC.create()

export const CancelChangeSetCatalogChangeSetIdRouter = t.router({
  patchCancelChangeSetCatalogChangeSetId: t.procedure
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
    .output(CancelChangeSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
