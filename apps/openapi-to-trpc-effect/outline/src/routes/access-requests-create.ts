import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AccessRequestSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const accessRequestsCreateRouter = t.router({
  postAccessRequestsCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documentId: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Identifier for the document to request access to.',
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
