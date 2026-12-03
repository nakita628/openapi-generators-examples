import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        'filter[name]': v.optional(
          v.pipe(v.string(), v.description('Optional filter for profile names.')),
        ),
        'page[size]': v.optional(v.pipe(v.number(), v.integer()), 25),
        'page[number]': v.optional(v.pipe(v.number(), v.integer()), 1),
      }),
    )
    .output(ListVerifyProfilesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVerifyProfiles: t.procedure
    .input(
      v.object({
        call: v.optional(CreateVerifyProfileCallRequestSchema),
        flashcall: v.optional(CreateVerifyProfileFlashcallRequestSchema),
        language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en-US'] }))),
        name: v.pipe(v.string(), v.metadata({ examples: ['Test Profile'] })),
        psd2: v.optional(CreateVerifyProfilePSD2RequestSchema),
        sms: v.optional(CreateVerifyProfileSMSRequestSchema),
        webhook_failover_url: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['http://example.com/webhook/failover'] })),
        ),
        webhook_url: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['http://example.com/webhook'] })),
        ),
        whatsapp: v.optional(CreateVerifyProfileWhatsappRequestSchema),
      }),
    )
    .output(VerifyProfileResponseDataWrapperSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVerifyProfilesVerifyProfileId: t.procedure
    .input(
      v.object({
        verify_profile_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'] }),
        ),
      }),
    )
    .output(VerifyProfileResponseDataWrapperSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVerifyProfilesVerifyProfileId: t.procedure
    .input(
      v.object({
        verify_profile_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'] }),
        ),
      }),
    )
    .output(VerifyProfileResponseDataWrapperSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVerifyProfilesVerifyProfileId: t.procedure
    .input(
      v.object({
        verify_profile_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'] }),
        ),
        call: v.optional(UpdateVerifyProfileCallRequestSchema),
        flashcall: v.optional(UpdateVerifyProfileFlashcallRequestSchema),
        language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en-US'] }))),
        name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Test Profile'] }))),
        psd2: v.optional(UpdateVerifyProfilePSD2RequestSchema),
        sms: v.optional(UpdateVerifyProfileSMSRequestSchema),
        webhook_failover_url: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['http://example.com/webhook/failover'] })),
        ),
        webhook_url: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['http://example.com/webhook'] })),
        ),
        whatsapp: v.optional(UpdateVerifyProfileWhatsappRequestSchema),
      }),
    )
    .output(VerifyProfileResponseDataWrapperSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
