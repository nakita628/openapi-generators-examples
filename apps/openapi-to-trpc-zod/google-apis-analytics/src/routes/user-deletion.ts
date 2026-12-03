import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { UserDeletionRequestSchema } from '../components'

const t = initTRPC.create()

export const userDeletionRouter = t.router({
  postUserDeletionUserDeletionRequestsUpsert: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        deletionRequestTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'This marks the point in time for which all user data before should be deleted',
            readOnly: true,
          })
          .exactOptional(),
        firebaseProjectId: z.string().meta({ description: 'Firebase Project Id' }).exactOptional(),
        id: z
          .object({
            type: z.string().meta({ description: 'Type of user' }).exactOptional(),
            userId: z.string().meta({ description: "The User's id" }).exactOptional(),
          })
          .meta({ description: 'User ID.' })
          .exactOptional(),
        kind: z
          .string()
          .default('analytics#userDeletionRequest')
          .meta({ description: 'Value is "analytics#userDeletionRequest".' })
          .exactOptional(),
        propertyId: z.string().meta({ description: 'Property ID' }).exactOptional(),
        webPropertyId: z
          .string()
          .meta({ description: 'Web property ID of the form UA-XXXXX-YY.' })
          .exactOptional(),
      }),
    )
    .output(UserDeletionRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
