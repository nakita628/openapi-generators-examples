import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ClearDefaultAuthorizerResponseSchema,
  DescribeDefaultAuthorizerResponseSchema,
  SetDefaultAuthorizerResponseSchema,
} from '../components'

const t = initTRPC.create()

export const defaultAuthorizerRouter = t.router({
  getDefaultAuthorizer: t.procedure.output(DescribeDefaultAuthorizerResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDefaultAuthorizer: t.procedure
    .input(
      z.object({
        authorizerName: z
          .string()
          .regex(/[\w=,@-]+/)
          .min(1)
          .max(128)
          .meta({ description: 'The authorizer name.' }),
      }),
    )
    .output(SetDefaultAuthorizerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDefaultAuthorizer: t.procedure.output(ClearDefaultAuthorizerResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
