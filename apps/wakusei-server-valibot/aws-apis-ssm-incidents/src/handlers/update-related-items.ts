import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      clientToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128)),
          v.description(
            'A token that ensures that a client calls the operation only once with the specified details.',
          ),
        ),
      ),
      incidentRecordArn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
          v.minCodePoints(0),
          v.maxCodePoints(1000),
        ),
        v.description(
          'The Amazon Resource Name (ARN) of the incident record that contains the related items that you update.',
        ),
      ),
      relatedItemsUpdate: v.pipe(
        v.partial(
          v.object({
            itemToAdd: v.intersect([
              RelatedItemSchema,
              v.pipe(v.any(), v.description("Details about the related item you're adding.")),
            ]),
            itemToRemove: v.intersect([
              ItemIdentifierSchema,
              v.pipe(v.any(), v.description("Details about the related item you're deleting.")),
            ]),
          }),
        ),
        v.description("Details about the related item you're adding."),
      ),
    }),
  )
  .output(UpdateRelatedItemsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
