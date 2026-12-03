import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  InferenceResponseSchema,
  MetadataModelResponseSchema,
  MetadataServerResponseSchema,
  ParametersSchema,
  RequestInputSchema,
  RequestOutputSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2HealthLive: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2HealthReady: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2ModelsMODELNAMEVersionsMODELVERSIONReady: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ MODEL_NAME: Schema.String, MODEL_VERSION: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2: t.procedure.output(Schema.toStandardSchemaV1(MetadataServerResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2ModelsMODELNAMEVersionsMODELVERSION: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ MODEL_NAME: Schema.String, MODEL_VERSION: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetadataModelResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ModelsMODELNAMEVersionsMODELVERSIONInfer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MODEL_NAME: Schema.String,
          MODEL_VERSION: Schema.String,
          id: Schema.optionalKey(Schema.String),
          parameters: Schema.optionalKey(ParametersSchema),
          inputs: Schema.Array(RequestInputSchema),
          outputs: Schema.optionalKey(Schema.Array(RequestOutputSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InferenceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
