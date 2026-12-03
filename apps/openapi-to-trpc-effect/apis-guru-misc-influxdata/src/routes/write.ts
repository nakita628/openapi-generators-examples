import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { WritePrecisionSchema } from '../components'

const t = initTRPC.create()

export const writeRouter = t.router({
  postWrite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String.annotate({
            description: 'All points within batch are written to this organization.',
          }),
          orgID: Schema.optionalKey(Schema.String),
          bucket: Schema.String.annotate({
            description: 'All points within batch are written to this bucket.',
          }),
          precision: Schema.optionalKey(WritePrecisionSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
