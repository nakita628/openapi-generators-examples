import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { UserSchema } from '../components'

const t = initTRPC.create()

export const parameterExamplesRouter = t.router({
  getParameterExamplesParam1Param2: t.procedure
    .input(z.object({ param1: z.string(), param2: z.string() }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putParameterExamplesParam1Param2: t.procedure
    .input(
      z.object({
        param1: z.string(),
        param2: z.string(),
        id: z.number().exactOptional(),
        email: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchParameterExamplesParam1Param2: t.procedure
    .input(
      z.object({
        param1: z.string(),
        param2: z.string(),
        param3: z.string().exactOptional(),
        param4: z.string().exactOptional(),
        id: z.number().exactOptional(),
        email: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
