import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ItemIdentifierSchema,
  RelatedItemSchema,
  UpdateRelatedItemsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const updateRelatedItemsRouter = t.router({
  postUpdateRelatedItems: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
