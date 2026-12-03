import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CardDetailsSchema,
  CardListSchema,
  CardSchema,
  CreateACardParametersSchema,
} from '../components'

const t = initTRPC.create()

export const cardsRouter = t.router({
  getCards: t.procedure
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
          account_id: v.pipe(
            v.string(),
            v.description('Filter Cards to ones belonging to the specified Account.'),
          ),
          'created_at.after': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
          'created_at.before': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
          'created_at.on_or_after': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
          'created_at.on_or_before': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        }),
      ),
    )
    .output(CardListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCards: t.procedure
    .input(CreateACardParametersSchema)
    .output(CardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsCardId: t.procedure
    .input(v.object({ card_id: v.pipe(v.string(), v.description('The identifier of the Card.')) }))
    .output(CardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCardsCardId: t.procedure
    .input(
      v.object({
        card_id: v.pipe(v.string(), v.description('The card identifier.')),
        billing_address: v.optional(
          v.pipe(
            v.object({
              city: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                v.description('The city of the billing address.'),
              ),
              line1: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                v.description('The first line of the billing address.'),
              ),
              line2: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                  v.description('The second line of the billing address.'),
                ),
              ),
              postal_code: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                v.description('The postal code of the billing address.'),
              ),
              state: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                v.description('The US state of the billing address.'),
              ),
            }),
            v.description("The card's updated billing address."),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
            v.description('The description you choose to give the card.'),
          ),
        ),
        digital_wallet: v.optional(
          v.pipe(
            v.partial(
              v.object({
                card_profile_id: v.pipe(
                  v.string(),
                  v.description(
                    'The card profile assigned to this digital card. Card profiles may also be assigned at the program level.',
                  ),
                ),
                email: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                  v.description(
                    'An email address that can be used to verify the cardholder via one-time passcode over email.',
                  ),
                ),
                phone: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                  v.description(
                    'A phone number that can be used to verify the cardholder via one-time passcode over SMS.',
                  ),
                ),
              }),
            ),
            v.description(
              'The contact information used in the two-factor steps for digital wallet card creation. At least one field must be present to complete the digital wallet steps.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['active', 'disabled', 'canceled']),
            v.description('The status to update the Card with.'),
          ),
        ),
      }),
    )
    .output(CardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsCardIdDetails: t.procedure
    .input(
      v.object({
        card_id: v.pipe(
          v.string(),
          v.description('The identifier of the Card to retrieve details for.'),
        ),
      }),
    )
    .output(CardDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
