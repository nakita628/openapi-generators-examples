import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CardDetailsSchema,
  CardListSchema,
  CardSchema,
  CreateACardParametersSchema,
} from '../components'

export const getCards = os
  .route({ method: 'GET', path: '/cards', summary: 'List Cards', successDescription: 'Card List' })
  .input(
    z.object({
      cursor: z
        .string()
        .meta({ description: 'Return the page of entries after this one.' })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .meta({
          description:
            'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        })
        .exactOptional(),
      account_id: z
        .string()
        .meta({ description: 'Filter Cards to ones belonging to the specified Account.' })
        .exactOptional(),
      'created_at.after': z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        })
        .exactOptional(),
      'created_at.before': z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        })
        .exactOptional(),
      'created_at.on_or_after': z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        })
        .exactOptional(),
      'created_at.on_or_before': z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        })
        .exactOptional(),
    }),
  )
  .output(CardListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCards = os
  .route({ method: 'POST', path: '/cards', summary: 'Create a Card', successDescription: 'Card' })
  .input(CreateACardParametersSchema)
  .output(CardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCardsCardId = os
  .route({
    method: 'GET',
    path: '/cards/{card_id}',
    summary: 'Retrieve a Card',
    successDescription: 'Card',
  })
  .input(z.object({ card_id: z.string().meta({ description: 'The identifier of the Card.' }) }))
  .output(CardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCardsCardId = os
  .route({
    method: 'PATCH',
    path: '/cards/{card_id}',
    summary: 'Update a Card',
    successDescription: 'Card',
  })
  .input(
    z.object({
      card_id: z.string().meta({ description: 'The card identifier.' }),
      billing_address: z
        .object({
          city: z
            .string()
            .min(1)
            .max(200)
            .meta({ description: 'The city of the billing address.' }),
          line1: z
            .string()
            .min(1)
            .max(200)
            .meta({ description: 'The first line of the billing address.' }),
          line2: z
            .string()
            .min(1)
            .max(200)
            .meta({ description: 'The second line of the billing address.' })
            .exactOptional(),
          postal_code: z
            .string()
            .min(1)
            .max(200)
            .meta({ description: 'The postal code of the billing address.' }),
          state: z
            .string()
            .min(1)
            .max(200)
            .meta({ description: 'The US state of the billing address.' }),
        })
        .meta({ description: "The card's updated billing address." })
        .exactOptional(),
      description: z
        .string()
        .min(1)
        .max(200)
        .meta({ description: 'The description you choose to give the card.' })
        .exactOptional(),
      digital_wallet: z
        .object({
          card_profile_id: z
            .string()
            .meta({
              description:
                'The card profile assigned to this digital card. Card profiles may also be assigned at the program level.',
            })
            .exactOptional(),
          email: z
            .string()
            .min(1)
            .max(200)
            .meta({
              description:
                'An email address that can be used to verify the cardholder via one-time passcode over email.',
            })
            .exactOptional(),
          phone: z
            .string()
            .min(1)
            .max(200)
            .meta({
              description:
                'A phone number that can be used to verify the cardholder via one-time passcode over SMS.',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'The contact information used in the two-factor steps for digital wallet card creation. At least one field must be present to complete the digital wallet steps.',
        })
        .exactOptional(),
      status: z
        .enum(['active', 'disabled', 'canceled'])
        .meta({ description: 'The status to update the Card with.' })
        .exactOptional(),
    }),
  )
  .output(CardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCardsCardIdDetails = os
  .route({
    method: 'GET',
    path: '/cards/{card_id}/details',
    summary: 'Retrieve sensitive details for a Card',
    successDescription: 'Card Details',
  })
  .input(
    z.object({
      card_id: z
        .string()
        .meta({ description: 'The identifier of the Card to retrieve details for.' }),
    }),
  )
  .output(CardDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
