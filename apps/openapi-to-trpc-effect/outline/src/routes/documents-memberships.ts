import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { MembershipSchema, PaginationSchema, PermissionSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const documentsMembershipsRouter = t.router({
  postDocumentsMemberships: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            description:
              'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
            jsonSchemaExamples: ['hDYep1TPAM'],
          }),
          query: Schema.optionalKey(
            Schema.String.annotate({ description: 'If set, will filter the results by user name' }),
          ),
          permission: Schema.optionalKey(PermissionSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({
              users: Schema.optionalKey(Schema.Array(UserSchema)),
              memberships: Schema.optionalKey(Schema.Array(MembershipSchema)),
            }),
          ),
          pagination: Schema.optionalKey(PaginationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
