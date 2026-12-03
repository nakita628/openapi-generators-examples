import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DbaasIntegrationSchema,
  DbaasServiceNameSchema,
  EnumIntegrationTypesSchema,
  OperationSchema,
} from '../components'

const t = initTRPC.create()

export const dbaasIntegrationRouter = t.router({
  getDbaasIntegrationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(DbaasIntegrationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasIntegrationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          settings: Schema.Struct({}).annotate({ description: 'Integration settings' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasIntegrationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbaasIntegration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'integration-type': EnumIntegrationTypesSchema.annotate({
            description: 'Integration type',
          }),
          'source-service': DbaasServiceNameSchema.annotate({ description: 'A source service' }),
          'dest-service': DbaasServiceNameSchema.annotate({ description: 'A destination service' }),
          settings: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'Integration settings' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
