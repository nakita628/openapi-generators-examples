import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeProjectResultSchema } from '../components'

const t = initTRPC.create()

export const projectProjectIdRouter = t.router({
  getProjectProjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.annotate({ description: ' Unique project identifier. ' }),
          syncFromResources: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeProjectResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
