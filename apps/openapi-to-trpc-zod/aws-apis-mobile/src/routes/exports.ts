import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ExportProjectResultSchema } from '../components'

const t = initTRPC.create()

export const exportsRouter = t.router({
  postExportsProjectId: t.procedure
    .input(
      z.object({ projectId: z.string().meta({ description: ' Unique project identifier. ' }) }),
    )
    .output(ExportProjectResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
