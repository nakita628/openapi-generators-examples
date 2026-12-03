import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ExportProjectResultSchema } from '../components'

const t = initTRPC.create()

export const exportsRouter = t.router({
  postExportsProjectId: t.procedure
    .input(
      v.object({ projectId: v.pipe(v.string(), v.description(' Unique project identifier. ')) }),
    )
    .output(ExportProjectResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
