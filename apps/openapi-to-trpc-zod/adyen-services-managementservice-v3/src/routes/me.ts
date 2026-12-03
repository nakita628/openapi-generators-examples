import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AllowedOriginSchema,
  AllowedOriginsResponseSchema,
  CreateAllowedOriginRequestSchema,
  GenerateClientKeyResponseSchema,
  MeApiCredentialSchema,
} from '../components'

const t = initTRPC.create()

export const meRouter = t.router({
  getMe: t.procedure.output(MeApiCredentialSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMeAllowedOrigins: t.procedure.output(AllowedOriginsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMeAllowedOrigins: t.procedure
    .input(CreateAllowedOriginRequestSchema)
    .output(AllowedOriginSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeAllowedOriginsOriginId: t.procedure
    .input(z.object({ originId: z.string() }))
    .output(AllowedOriginSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMeAllowedOriginsOriginId: t.procedure
    .input(z.object({ originId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeGenerateClientKey: t.procedure.output(GenerateClientKeyResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
