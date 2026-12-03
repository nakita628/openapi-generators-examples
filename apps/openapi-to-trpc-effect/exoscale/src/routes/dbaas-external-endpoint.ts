import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DbaasServiceNameSchema,
  EnumExternalEndpointTypesSchema,
  OperationSchema,
} from '../components'

const t = initTRPC.create()

export const dbaasExternalEndpointRouter = t.router({
  putDbaasExternalEndpointSourceServiceNameAttach: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'source-service-name': DbaasServiceNameSchema,
          'dest-endpoint-id': Schema.String.check(Schema.isUUID()).annotate({
            description: 'External endpoint id',
          }),
          type: EnumExternalEndpointTypesSchema.annotate({ description: 'External endpoint type' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasExternalEndpointSourceServiceNameDetach: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'source-service-name': DbaasServiceNameSchema,
          'integration-id': Schema.String.check(Schema.isUUID()).annotate({
            description: 'External Integration ID',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
