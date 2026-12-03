import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AccessRequestSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const accessRequestsDismissRouter = t.router({
  postAccessRequestsDismiss: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique identifier for the access request.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(AccessRequestSchema),
          policies: Schema.optionalKey(Schema.Array(PolicySchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
