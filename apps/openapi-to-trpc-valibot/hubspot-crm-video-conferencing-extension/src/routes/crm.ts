import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ExternalSettingsSchema } from '../components'

const t = initTRPC.create()

export const crmRouter = t.router({
  getCrmExtensionsVideoconferencing202609SettingsAppId: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(ExternalSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmExtensionsVideoconferencing202609SettingsAppId: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        createMeetingUrl: v.pipe(
          v.string(),
          v.description(
            'A string representing the URL used to create a new meeting. This property is required.',
          ),
          v.metadata({ examples: [null] }),
        ),
        deleteMeetingUrl: v.optional(
          v.pipe(
            v.string(),
            v.description('A string representing the URL used to delete a meeting.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        fetchAccountsUri: v.optional(
          v.pipe(
            v.string(),
            v.description('A string representing the URI used to fetch account information.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        updateMeetingUrl: v.optional(
          v.pipe(
            v.string(),
            v.description('A string representing the URL used to update an existing meeting.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        userVerifyUrl: v.optional(
          v.pipe(
            v.string(),
            v.description("A string representing the URL used to verify a user's identity."),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(ExternalSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmExtensionsVideoconferencing202609SettingsAppId: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
