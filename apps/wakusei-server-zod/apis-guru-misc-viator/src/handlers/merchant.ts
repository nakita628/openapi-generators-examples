import { os } from '@orpc/server'
import * as z from 'zod'
import { BasicErrorModelSchema } from '../components'

export const postMerchantCancellation = os
  .route({
    method: 'POST',
    path: '/merchant/cancellation',
    tags: ['Deprecated services'],
    summary: '/merchant/cancellation',
    description:
      'Cancel a booking\n**Note**: This service has been replaced by the [cancellationReasons](#operation/cancellationReasons), [bookingQuote](#operation/bookingQuote) and [cancelBooking](#operation/cancelBooking) endpoints\n',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    z.object({
      cancelItems: z
        .array(
          z.object({
            cancelCode: z
              .string()
              .meta({
                description:
                  '**cancellation code** that describes the reason for the cancellation\n- see: [Suggested cancellation codes](#suggested-cancellation-codes)\n',
                examples: ['82'],
              })
              .exactOptional(),
            cancelDescription: z
              .string()
              .meta({
                description:
                  '**natural-language description** of the reason for cancellation (a reason must be provided if `cancelCode` is `62` or `66`)',
                examples: [''],
              })
              .exactOptional(),
            distributorItemRef: z
              .string()
              .meta({
                description: '**alphanumeric reference code** of the distributor item',
                examples: ['JdpItin001'],
              })
              .exactOptional(),
            itemId: z
              .int()
              .meta({
                description: '**numeric identifier** of item to cancel in itinerary',
                examples: [330056],
              })
              .exactOptional(),
          }),
        )
        .meta({ description: '**array** of objects detailing itinerary items to cancel' })
        .exactOptional(),
      distributorRef: z
        .string()
        .meta({
          description:
            '**itinerary reference identifier** (partner defined) for the booking to cancel',
          examples: ['Jdp122'],
        })
        .exactOptional(),
      itineraryId: z
        .int()
        .meta({ description: '**numeric identifier** for the itinerary', examples: [1234655] })
        .exactOptional(),
    }),
  )
  .output(
    z.intersection(
      BasicErrorModelSchema,
      z.object({
        data: z
          .object({
            cancelItems: z
              .array(
                z.object({
                  cancellationResponseDescription: z
                    .string()
                    .meta({
                      description: 'See Response codes table',
                      examples: ['No further action required'],
                    })
                    .exactOptional(),
                  cancellationResponseStatusCode: z
                    .string()
                    .meta({
                      description:
                        'See [cancellation response codes table](#cancellation-response-status-codes-and-their-meanings)',
                      examples: ['Confirmed'],
                    })
                    .exactOptional(),
                  distributorItemRef: z
                    .string()
                    .meta({
                      description: '**alphanumeric reference code** of the distributor item',
                      examples: ['ItinItemRef012'],
                    })
                    .exactOptional(),
                  itemId: z
                    .string()
                    .meta({
                      description: '**numeric identifier** of the item to cancel',
                      examples: ['600088255'],
                    })
                    .exactOptional(),
                }),
              )
              .meta({ description: '**array** of items to be cancelled' })
              .exactOptional(),
            distributorRef: z
              .string()
              .meta({
                description: '**reference code** for the distributor',
                examples: ['ItinRef012'],
              })
              .exactOptional(),
            itineraryId: z
              .int()
              .meta({
                description: '**numeric** identifier for the itinerary',
                examples: [3331605],
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
