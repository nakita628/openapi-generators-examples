import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ExportProjectResultSchema } from '../components'

const t = initTRPC.create()

export const exportsRouter = t.router({
  postExportsProjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.annotate({ description: ' Unique project identifier. ' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExportProjectResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
