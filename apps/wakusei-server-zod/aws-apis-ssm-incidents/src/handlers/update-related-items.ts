import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ItemIdentifierSchema,
  RelatedItemSchema,
  UpdateRelatedItemsOutputSchema,
} from '../components'

export const postUpdateRelatedItems = os
  .route({
    method: 'POST',
    path: '/updateRelatedItems',
    description: 'Add or remove related items from the related items tab of an incident record.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      clientToken: z
        .string()
        .min(0)
        .max(128)
        .meta({
          description:
            'A token that ensures that a client calls the operation only once with the specified details.',
        })
        .exactOptional(),
      incidentRecordArn: z
        .string()
        .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .min(0)
        .max(1000)
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the incident record that contains the related items that you update.',
        }),
      relatedItemsUpdate: z
        .object({
          itemToAdd: z
            .intersection(
              RelatedItemSchema,
              z.any().meta({ description: "Details about the related item you're adding." }),
            )
            .exactOptional(),
          itemToRemove: z
            .intersection(
              ItemIdentifierSchema,
              z.any().meta({ description: "Details about the related item you're deleting." }),
            )
            .exactOptional(),
        })
        .meta({ description: "Details about the related item you're adding." }),
    }),
  )
  .output(UpdateRelatedItemsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
