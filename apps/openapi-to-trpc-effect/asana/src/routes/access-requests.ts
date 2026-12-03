import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AccessRequestCreateRequestSchema,
  AccessRequestResponseSchema,
  EmptyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const accessRequestsRouter = t.router({
  getAccessRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target: Schema.String,
          user: Schema.optionalKey(Schema.String),
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'approval_status',
                'message',
                'requester',
                'requester.name',
                'target',
              ]),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(AccessRequestResponseSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccessRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(AccessRequestCreateRequestSchema) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(AccessRequestResponseSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccessRequestsAccessRequestGidApprove: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ access_request_gid: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccessRequestsAccessRequestGidReject: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ access_request_gid: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
