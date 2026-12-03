import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CardProfileListSchema,
  CardProfileSchema,
  CreateACardProfileParametersSchema,
} from '../components'

const t = initTRPC.create()

export const cardProfilesRouter = t.router({
  getCardProfiles: t.procedure
    .input(
      z.object({
        cursor: z
          .string()
          .meta({ description: 'Return the page of entries after this one.' })
          .exactOptional(),
        limit: z
          .int()
          .min(0)
          .meta({
            description:
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          })
          .exactOptional(),
        'status.in': z
          .array(z.enum(['pending', 'rejected', 'active', 'archived']))
          .meta({
            description:
              'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
          })
          .exactOptional(),
      }),
    )
    .output(CardProfileListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardProfiles: t.procedure
    .input(CreateACardProfileParametersSchema)
    .output(CardProfileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardProfilesCardProfileId: t.procedure
    .input(
      z.object({
        card_profile_id: z.string().meta({ description: 'The identifier of the Card Profile.' }),
      }),
    )
    .output(CardProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
