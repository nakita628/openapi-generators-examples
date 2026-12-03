import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateProjectResultSchema } from '../components'

const t = initTRPC.create()

export const updateProjectIdRouter = t.router({
  postUpdateProjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.annotate({ description: ' Unique project identifier. ' }),
          contents: Schema.optionalKey(
            Schema.String.annotate({ description: ' Binary file data. ' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateProjectResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
