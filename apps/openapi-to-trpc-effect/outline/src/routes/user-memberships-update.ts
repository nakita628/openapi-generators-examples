import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { MembershipSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const userMembershipsUpdateRouter = t.router({
  postUserMembershipsUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique identifier for the membership.',
          }),
          index: Schema.String.annotate({
            description: 'The fractional index to move the document to in the sidebar.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(MembershipSchema),
          policies: Schema.optionalKey(Schema.Array(PolicySchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
