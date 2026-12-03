import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PolicySchema, ShareSchema } from '../components'

const t = initTRPC.create()

export const sharesInfoRouter = t.router({
  postSharesInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique identifier for the share. Either the UUID or the share slug is acceptable.',
            }),
          ),
          documentId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'Unique identifier for a document. One of id or documentId must be provided.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(ShareSchema),
          policies: Schema.optionalKey(Schema.Array(PolicySchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
