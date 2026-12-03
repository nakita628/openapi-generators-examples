import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GetGlobalSettingsResponseSchema,
  GetPhoneNumberSettingsResponseSchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const settingsRouter = t.router({
  getSettings: t.procedure.output(GetGlobalSettingsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSettings: t.procedure
    .input(
      z.object({
        BusinessCalling: z
          .object({
            CdrBucket: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description: 'The Amazon S3 bucket designated for call detail record storage.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              "The Amazon Chime Business Calling settings for the administrator's AWS account. Includes any Amazon S3 buckets designated for storing call detail records.",
          })
          .exactOptional(),
        VoiceConnector: z
          .object({
            CdrBucket: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description: 'The Amazon S3 bucket designated for call detail record storage.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The Amazon Chime Voice Connector settings. Includes any Amazon S3 buckets designated for storing call detail records.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsPhoneNumber: t.procedure.output(GetPhoneNumberSettingsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSettingsPhoneNumber: t.procedure
    .input(
      z.object({
        CallingName: z
          .string()
          .regex(/^$|^[a-zA-Z0-9 ]{2,15}$/)
          .meta({ description: 'The default outbound calling name for the account.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
