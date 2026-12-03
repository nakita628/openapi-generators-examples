import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { UserSchema } from '../components'

const t = initTRPC.create()

export const parameterExamplesRouter = t.router({
  getParameterExamplesParam1Param2: t.procedure
    .input(v.object({ param1: v.string(), param2: v.string() }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putParameterExamplesParam1Param2: t.procedure
    .input(
      v.object({
        param1: v.string(),
        param2: v.string(),
        id: v.optional(v.number()),
        email: v.optional(v.string()),
        name: v.optional(v.string()),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchParameterExamplesParam1Param2: t.procedure
    .input(
      v.object({
        param1: v.string(),
        param2: v.string(),
        param3: v.optional(v.string()),
        param4: v.optional(v.string()),
        id: v.optional(v.number()),
        email: v.optional(v.string()),
        name: v.optional(v.string()),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
