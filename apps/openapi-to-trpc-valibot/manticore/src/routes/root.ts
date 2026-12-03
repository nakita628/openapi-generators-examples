import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DocumentIdSchema, UpdateResponseSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  postTableUpdateId: t.procedure
    .input(
      v.object({
        table: v.string(),
        id: DocumentIdSchema,
        doc: v.pipe(
          v.any(),
          v.description('Object containing the new document data to replace the existing one.'),
        ),
      }),
    )
    .output(UpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
