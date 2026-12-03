import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PaginationSchema, PolicySchema, UserSchema } from '../components'

const t = initTRPC.create()

export const documentsUsersRouter = t.router({
  postDocumentsUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            description:
              'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
            jsonSchemaExamples: ['hDYep1TPAM'],
          }),
          query: Schema.optionalKey(
            Schema.String.annotate({
              description: 'If set, will filter the results by user name.',
            }),
          ),
          userId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'If set, will filter the results to a specific user.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(UserSchema)),
          pagination: Schema.optionalKey(PaginationSchema),
          policies: Schema.optionalKey(Schema.Array(PolicySchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
