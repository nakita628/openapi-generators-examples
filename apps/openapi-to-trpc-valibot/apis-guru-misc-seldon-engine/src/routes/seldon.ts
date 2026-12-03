import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefaultDataSchema, MetaSchema, SeldonMessageSchema, StatusSchema } from '../components'

const t = initTRPC.create()

export const seldonRouter = t.router({
  postSeldonNamespaceDeploymentApiV10Feedback: t.procedure
    .input(
      v.object({
        namespace: v.pipe(v.string(), v.regex(/^.{1,2097152}/), v.maxCodePoints(2097152)),
        deployment: v.pipe(v.string(), v.regex(/^.{1,2097152}/), v.maxCodePoints(2097152)),
        request: v.optional(SeldonMessageSchema),
        response: v.optional(SeldonMessageSchema),
        reward: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        truth: v.optional(SeldonMessageSchema),
      }),
    )
    .output(SeldonMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSeldonNamespaceDeploymentApiV10Predictions: t.procedure
    .input(
      v.object({
        namespace: v.pipe(v.string(), v.regex(/^.{1,2097152}/), v.maxCodePoints(2097152)),
        deployment: v.pipe(v.string(), v.regex(/^.{1,2097152}/), v.maxCodePoints(2097152)),
        binData: v.optional(v.pipe(v.string(), v.regex(/^.{1,2097152}/), v.maxCodePoints(2097152))),
        data: v.optional(DefaultDataSchema),
        meta: v.optional(MetaSchema),
        status: v.optional(StatusSchema),
        strData: v.optional(v.pipe(v.string(), v.regex(/^.{1,2097152}/), v.maxCodePoints(2097152))),
      }),
    )
    .output(SeldonMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
