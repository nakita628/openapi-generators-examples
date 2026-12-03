import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  SourceServerIDSchema,
  TagValueSchema,
  TerminateTargetInstancesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const TerminateTargetInstancesRouter = t.router({
  postTerminateTargetInstances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sourceServerIDs: Schema.Array(SourceServerIDSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(200))
            .annotate({ description: 'Terminate Target instance by Source Server IDs.' }),
          tags: Schema.optionalKey(
            Schema.Record(Schema.String, TagValueSchema).annotate({
              description: 'Terminate Target instance by Tags.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TerminateTargetInstancesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
