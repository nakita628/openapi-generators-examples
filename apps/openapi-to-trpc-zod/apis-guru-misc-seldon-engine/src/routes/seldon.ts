import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefaultDataSchema, MetaSchema, SeldonMessageSchema, StatusSchema } from '../components'

const t = initTRPC.create()

export const seldonRouter = t.router({
  postSeldonNamespaceDeploymentApiV10Feedback: t.procedure
    .input(
      z.object({
        namespace: z
          .string()
          .regex(/^.{1,2097152}/)
          .max(2097152),
        deployment: z
          .string()
          .regex(/^.{1,2097152}/)
          .max(2097152),
        request: SeldonMessageSchema.exactOptional(),
        response: SeldonMessageSchema.exactOptional(),
        reward: z.float32().exactOptional(),
        truth: SeldonMessageSchema.exactOptional(),
      }),
    )
    .output(SeldonMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSeldonNamespaceDeploymentApiV10Predictions: t.procedure
    .input(
      z.object({
        namespace: z
          .string()
          .regex(/^.{1,2097152}/)
          .max(2097152),
        deployment: z
          .string()
          .regex(/^.{1,2097152}/)
          .max(2097152),
        binData: z
          .string()
          .regex(/^.{1,2097152}/)
          .max(2097152)
          .exactOptional(),
        data: DefaultDataSchema.exactOptional(),
        meta: MetaSchema.exactOptional(),
        status: StatusSchema.exactOptional(),
        strData: z
          .string()
          .regex(/^.{1,2097152}/)
          .max(2097152)
          .exactOptional(),
      }),
    )
    .output(SeldonMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
