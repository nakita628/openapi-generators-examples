import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DocumentSchema, MembershipSchema, PaginationSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const userMembershipsListRouter = t.router({
  postUserMembershipsList: t.procedure
    .input(Schema.toStandardSchemaV1(PaginationSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({
              memberships: Schema.optionalKey(Schema.Array(MembershipSchema)),
              documents: Schema.optionalKey(Schema.Array(DocumentSchema)),
            }),
          ),
          pagination: Schema.optionalKey(PaginationSchema),
          policies: Schema.optionalKey(Schema.Array(PolicySchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
