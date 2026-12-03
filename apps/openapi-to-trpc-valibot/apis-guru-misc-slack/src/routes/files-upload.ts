import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, ObjsFileSchema } from '../components'

const t = initTRPC.create()

export const filesUploadRouter = t.router({
  postFilesUpload: t.procedure
    .output(
      v.pipe(
        v.strictObject({ file: ObjsFileSchema, ok: DefsOkTrueSchema }),
        v.description('Schema for successful response files.upload method'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
