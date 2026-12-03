import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  LabelResponseSchema,
  LabelsResponseSchema,
  NotificationEndpointSchema,
  NotificationEndpointsSchema,
  PostNotificationEndpointSchema,
} from '../components'

const t = initTRPC.create()

export const notificationEndpointsRouter = t.router({
  getNotificationEndpoints: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          orgID: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NotificationEndpointsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationEndpoints: t.procedure
    .input(Schema.toStandardSchemaV1(PostNotificationEndpointSchema))
    .output(Schema.toStandardSchemaV1(NotificationEndpointSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationEndpointsEndpointID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ endpointID: Schema.String })))
    .output(Schema.toStandardSchemaV1(NotificationEndpointSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNotificationEndpointsEndpointID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ endpointID: Schema.String, body: NotificationEndpointSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NotificationEndpointSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNotificationEndpointsEndpointID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ endpointID: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNotificationEndpointsEndpointID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          endpointID: Schema.String,
          name: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.Literals(['active', 'inactive'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NotificationEndpointSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationEndpointsEndpointIDLabels: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ endpointID: Schema.String })))
    .output(Schema.toStandardSchemaV1(LabelsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationEndpointsEndpointIDLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          endpointID: Schema.String,
          labelID: Schema.String.annotate({
            description: 'A label ID.\nSpecifies the label to attach.\n',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LabelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNotificationEndpointsEndpointIDLabelsLabelID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ endpointID: Schema.String, labelID: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
