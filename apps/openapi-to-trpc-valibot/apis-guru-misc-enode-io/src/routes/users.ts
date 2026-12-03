import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const usersRouter = t.router({
  deleteUsersUserId: t.procedure
    .input(v.object({ userId: v.pipe(v.string(), v.minCodePoints(1)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdAuthorization: t.procedure
    .input(v.object({ userId: v.pipe(v.string(), v.minCodePoints(1)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdLink: t.procedure
    .input(
      v.object({
        userId: v.pipe(v.string(), v.minCodePoints(1)),
        forceLanguage: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "BCP47 language code - Force the Link UI to prefer the specified language. If omitted, the UI will default to the user's browser default language.",
            ),
            v.metadata({ examples: ['nb-NO'] }),
          ),
        ),
        linkMultiple: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Allow multiple car vendors to be linked during a single Link session. Automatically disabled if `vendor` is set.',
          ),
        ),
        userImage: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Full URL to an image that the user would recognize as being their own. This URL is only stored for the duration of the Link session, and is displayed to the user to reduce the effectiveness of phishing attacks.',
            ),
            v.metadata({ examples: ['https://cdn.website.example/user/x/profile.jpg'] }),
          ),
        ),
        userName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The User's first name, full name, or other identifier that the user would recognize as being their own. This name is only stored for the duration of the Link session, and is displayed to the user to reduce the effectiveness of phishing attacks.",
            ),
            v.metadata({ examples: ['Ola'] }),
          ),
        ),
        vendor: v.optional(
          v.pipe(
            v.picklist(['TESLA', 'BMW', 'AUDI', 'VOLKSWAGEN', 'HYUNDAI', 'PEUGEOT', 'NISSAN']),
            v.description(
              'Automatically skip to the credential input screen for this vendor, skipping the Vendor selection menu.',
            ),
            v.metadata({ examples: ['TESLA'] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          linkState: v.pipe(
            v.string(),
            v.metadata({
              examples: ['ZjE2MzMxMGFiYmU4MzcxOTU1ZmRjMTU5NGU2ZmE4YTU3NjViMzIwY2YzNG'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
