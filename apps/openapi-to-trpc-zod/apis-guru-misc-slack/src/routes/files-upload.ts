import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, ObjsFileSchema } from '../components'

const t = initTRPC.create()

export const filesUploadRouter = t.router({
  postFilesUpload: t.procedure
    .output(
      z
        .strictObject({ file: ObjsFileSchema, ok: DefsOkTrueSchema })
        .meta({ description: 'Schema for successful response files.upload method' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
