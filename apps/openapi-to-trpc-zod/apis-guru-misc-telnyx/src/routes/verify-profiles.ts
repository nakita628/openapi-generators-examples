import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateVerifyProfileCallRequestSchema,
  CreateVerifyProfileFlashcallRequestSchema,
  CreateVerifyProfilePSD2RequestSchema,
  CreateVerifyProfileSMSRequestSchema,
  CreateVerifyProfileWhatsappRequestSchema,
  ListVerifyProfilesResponseSchema,
  UpdateVerifyProfileCallRequestSchema,
  UpdateVerifyProfileFlashcallRequestSchema,
  UpdateVerifyProfilePSD2RequestSchema,
  UpdateVerifyProfileSMSRequestSchema,
  UpdateVerifyProfileWhatsappRequestSchema,
  VerifyProfileResponseDataWrapperSchema,
} from '../components'

const t = initTRPC.create()

export const verifyProfilesRouter = t.router({
  getVerifyProfiles: t.procedure
    .input(
      z.object({
        'filter[name]': z
          .string()
          .meta({ description: 'Optional filter for profile names.' })
          .exactOptional(),
        'page[size]': z.int().default(25).exactOptional(),
        'page[number]': z.int().default(1).exactOptional(),
      }),
    )
    .output(ListVerifyProfilesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVerifyProfiles: t.procedure
    .input(
      z.object({
        call: CreateVerifyProfileCallRequestSchema.exactOptional(),
        flashcall: CreateVerifyProfileFlashcallRequestSchema.exactOptional(),
        language: z
          .string()
          .meta({ examples: ['en-US'] })
          .exactOptional(),
        name: z.string().meta({ examples: ['Test Profile'] }),
        psd2: CreateVerifyProfilePSD2RequestSchema.exactOptional(),
        sms: CreateVerifyProfileSMSRequestSchema.exactOptional(),
        webhook_failover_url: z
          .string()
          .meta({ examples: ['http://example.com/webhook/failover'] })
          .exactOptional(),
        webhook_url: z
          .string()
          .meta({ examples: ['http://example.com/webhook'] })
          .exactOptional(),
        whatsapp: CreateVerifyProfileWhatsappRequestSchema.exactOptional(),
      }),
    )
    .output(VerifyProfileResponseDataWrapperSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVerifyProfilesVerifyProfileId: t.procedure
    .input(
      z.object({
        verify_profile_id: z.uuid().meta({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'] }),
      }),
    )
    .output(VerifyProfileResponseDataWrapperSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVerifyProfilesVerifyProfileId: t.procedure
    .input(
      z.object({
        verify_profile_id: z.uuid().meta({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'] }),
      }),
    )
    .output(VerifyProfileResponseDataWrapperSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVerifyProfilesVerifyProfileId: t.procedure
    .input(
      z.object({
        verify_profile_id: z.uuid().meta({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'] }),
        call: UpdateVerifyProfileCallRequestSchema.exactOptional(),
        flashcall: UpdateVerifyProfileFlashcallRequestSchema.exactOptional(),
        language: z
          .string()
          .meta({ examples: ['en-US'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Test Profile'] })
          .exactOptional(),
        psd2: UpdateVerifyProfilePSD2RequestSchema.exactOptional(),
        sms: UpdateVerifyProfileSMSRequestSchema.exactOptional(),
        webhook_failover_url: z
          .string()
          .meta({ examples: ['http://example.com/webhook/failover'] })
          .exactOptional(),
        webhook_url: z
          .string()
          .meta({ examples: ['http://example.com/webhook'] })
          .exactOptional(),
        whatsapp: UpdateVerifyProfileWhatsappRequestSchema.exactOptional(),
      }),
    )
    .output(VerifyProfileResponseDataWrapperSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
