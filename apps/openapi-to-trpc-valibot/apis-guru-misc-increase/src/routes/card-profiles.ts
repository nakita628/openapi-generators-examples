import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CardProfileListSchema,
  CardProfileSchema,
  CreateACardProfileParametersSchema,
} from '../components'

const t = initTRPC.create()

export const cardProfilesRouter = t.router({
  getCardProfiles: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('Return the page of entries after this one.')),
          limit: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description(
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            ),
          ),
          'status.in': v.pipe(
            v.array(v.picklist(['pending', 'rejected', 'active', 'archived'])),
            v.description(
              'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
            ),
          ),
        }),
      ),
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
      v.object({
        card_profile_id: v.pipe(v.string(), v.description('The identifier of the Card Profile.')),
      }),
    )
    .output(CardProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
