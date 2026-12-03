import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ MODEL_NAME: z.string(), MODEL_VERSION: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2: t.procedure.output(MetadataServerResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2ModelsMODELNAMEVersionsMODELVERSION: t.procedure
    .input(z.object({ MODEL_NAME: z.string(), MODEL_VERSION: z.string() }))
    .output(MetadataModelResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ModelsMODELNAMEVersionsMODELVERSIONInfer: t.procedure
    .input(
      z.object({
        MODEL_NAME: z.string(),
        MODEL_VERSION: z.string(),
        id: z.string().exactOptional(),
        parameters: ParametersSchema.exactOptional(),
        inputs: z.array(RequestInputSchema),
        outputs: z.array(RequestOutputSchema).exactOptional(),
      }),
    )
    .output(InferenceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
