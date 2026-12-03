import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const usersRouter = t.router({
  deleteUsersUserId: t.procedure.input(z.object({ userId: z.string().min(1) })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteUsersUserIdAuthorization: t.procedure
    .input(z.object({ userId: z.string().min(1) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdLink: t.procedure
    .input(
      z.object({
        userId: z.string().min(1),
        forceLanguage: z
          .string()
          .meta({
            description:
              "BCP47 language code - Force the Link UI to prefer the specified language. If omitted, the UI will default to the user's browser default language.",
            examples: ['nb-NO'],
          })
          .exactOptional(),
        linkMultiple: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Allow multiple car vendors to be linked during a single Link session. Automatically disabled if `vendor` is set.',
          })
          .exactOptional(),
        userImage: z
          .string()
          .meta({
            description:
              'Full URL to an image that the user would recognize as being their own. This URL is only stored for the duration of the Link session, and is displayed to the user to reduce the effectiveness of phishing attacks.',
            examples: ['https://cdn.website.example/user/x/profile.jpg'],
          })
          .exactOptional(),
        userName: z
          .string()
          .meta({
            description:
              "The User's first name, full name, or other identifier that the user would recognize as being their own. This name is only stored for the duration of the Link session, and is displayed to the user to reduce the effectiveness of phishing attacks.",
            examples: ['Ola'],
          })
          .exactOptional(),
        vendor: z
          .enum(['TESLA', 'BMW', 'AUDI', 'VOLKSWAGEN', 'HYUNDAI', 'PEUGEOT', 'NISSAN'])
          .meta({
            description:
              'Automatically skip to the credential input screen for this vendor, skipping the Vendor selection menu.',
            examples: ['TESLA'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        linkState: z
          .string()
          .meta({ examples: ['ZjE2MzMxMGFiYmU4MzcxOTU1ZmRjMTU5NGU2ZmE4YTU3NjViMzIwY2YzNG'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
