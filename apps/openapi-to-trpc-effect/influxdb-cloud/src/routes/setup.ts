import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  IsOnboardingSchema,
  OnboardingRequestSchema,
  OnboardingResponseSchema,
} from '../components'

const t = initTRPC.create()

export const setupRouter = t.router({
  getSetup: t.procedure.output(Schema.toStandardSchemaV1(IsOnboardingSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSetup: t.procedure
    .input(Schema.toStandardSchemaV1(OnboardingRequestSchema))
    .output(Schema.toStandardSchemaV1(OnboardingResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupUser: t.procedure
    .input(Schema.toStandardSchemaV1(OnboardingRequestSchema))
    .output(Schema.toStandardSchemaV1(OnboardingResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
