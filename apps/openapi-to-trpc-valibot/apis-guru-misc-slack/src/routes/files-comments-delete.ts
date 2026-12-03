import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const filesCommentsDeleteRouter = t.router({
  postFilesCommentsDelete: t.procedure
    .output(
      v.pipe(
        v.strictObject({ ok: DefsOkTrueSchema }),
        v.description('Schema for successful response files.comments.delete method'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
