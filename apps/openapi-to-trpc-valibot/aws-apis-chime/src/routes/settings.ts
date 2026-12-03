import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          BusinessCalling: v.pipe(
            v.partial(
              v.object({
                CdrBucket: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon S3 bucket designated for call detail record storage.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              "The Amazon Chime Business Calling settings for the administrator's AWS account. Includes any Amazon S3 buckets designated for storing call detail records.",
            ),
          ),
          VoiceConnector: v.pipe(
            v.partial(
              v.object({
                CdrBucket: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon S3 bucket designated for call detail record storage.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The Amazon Chime Voice Connector settings. Includes any Amazon S3 buckets designated for storing call detail records.',
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsPhoneNumber: t.procedure.output(GetPhoneNumberSettingsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSettingsPhoneNumber: t.procedure
    .input(
      v.object({
        CallingName: v.pipe(
          v.pipe(v.string(), v.regex(/^$|^[a-zA-Z0-9 ]{2,15}$/)),
          v.description('The default outbound calling name for the account.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
