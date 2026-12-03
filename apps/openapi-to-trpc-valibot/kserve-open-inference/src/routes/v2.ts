import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ MODEL_NAME: v.string(), MODEL_VERSION: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2: t.procedure.output(MetadataServerResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2ModelsMODELNAMEVersionsMODELVERSION: t.procedure
    .input(v.object({ MODEL_NAME: v.string(), MODEL_VERSION: v.string() }))
    .output(MetadataModelResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ModelsMODELNAMEVersionsMODELVERSIONInfer: t.procedure
    .input(
      v.object({
        MODEL_NAME: v.string(),
        MODEL_VERSION: v.string(),
        id: v.optional(v.string()),
        parameters: v.optional(ParametersSchema),
        inputs: v.array(RequestInputSchema),
        outputs: v.optional(v.array(RequestOutputSchema)),
      }),
    )
    .output(InferenceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
