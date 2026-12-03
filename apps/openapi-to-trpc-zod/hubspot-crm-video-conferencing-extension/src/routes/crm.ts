import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ExternalSettingsSchema } from '../components'

const t = initTRPC.create()

export const crmRouter = t.router({
  getCrmExtensionsVideoconferencing202609SettingsAppId: t.procedure
    .input(z.object({ appId: z.int32().meta({ examples: [null] }) }))
    .output(ExternalSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmExtensionsVideoconferencing202609SettingsAppId: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        createMeetingUrl: z
          .string()
          .meta({
            description:
              'A string representing the URL used to create a new meeting. This property is required.',
            examples: [null],
          }),
        deleteMeetingUrl: z
          .string()
          .meta({
            description: 'A string representing the URL used to delete a meeting.',
            examples: [null],
          })
          .exactOptional(),
        fetchAccountsUri: z
          .string()
          .meta({
            description: 'A string representing the URI used to fetch account information.',
            examples: [null],
          })
          .exactOptional(),
        updateMeetingUrl: z
          .string()
          .meta({
            description: 'A string representing the URL used to update an existing meeting.',
            examples: [null],
          })
          .exactOptional(),
        userVerifyUrl: z
          .string()
          .meta({
            description: "A string representing the URL used to verify a user's identity.",
            examples: [null],
          })
          .exactOptional(),
      }),
    )
    .output(ExternalSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmExtensionsVideoconferencing202609SettingsAppId: t.procedure
    .input(z.object({ appId: z.int32().meta({ examples: [null] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
