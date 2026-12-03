import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BatchedBehavioralEventHttpCompletionRequestSchema,
  CollectionResponseWithTotalExternalBehavioralEventTypeDefinitionSchema,
  ExternalBehavioralEventTypeDefinitionEggSchema,
  ExternalBehavioralEventTypeDefinitionSchema,
  OptionInputSchema,
  PropertyPatchSchema,
  PropertySchema,
} from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEvents202609EventDefinitions: t.procedure
    .input(
      v.partial(
        v.object({
          after: v.pipe(v.string(), v.metadata({ examples: [null] })),
          includeProperties: v.pipe(v.boolean(), v.metadata({ examples: [null] })),
          limit: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [null] }),
          ),
          searchString: v.pipe(v.string(), v.metadata({ examples: [null] })),
          sortOrder: v.pipe(v.string(), v.metadata({ examples: [null] })),
        }),
      ),
    )
    .output(CollectionResponseWithTotalExternalBehavioralEventTypeDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEvents202609EventDefinitions: t.procedure
    .input(ExternalBehavioralEventTypeDefinitionEggSchema)
    .output(ExternalBehavioralEventTypeDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEvents202609EventDefinitionsEventName: t.procedure
    .input(v.object({ eventName: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
    .output(ExternalBehavioralEventTypeDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEvents202609EventDefinitionsEventName: t.procedure
    .input(v.object({ eventName: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEvents202609EventDefinitionsEventName: t.procedure
    .input(
      v.object({
        eventName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('A string providing a description of the event type.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        detailTemplate: v.optional(
          v.pipe(
            v.string(),
            v.description('A string specifying the template for the details of the event type.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        headerTemplate: v.optional(
          v.pipe(
            v.string(),
            v.description('A string defining the template for the header of the event type.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        label: v.optional(
          v.pipe(
            v.string(),
            v.description('A string representing the label of the event type.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        propertyOrder: v.pipe(
          v.array(PropertyPatchSchema),
          v.description(
            'An array of PropertyPatch objects that specifies the order of properties for the event type.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(ExternalBehavioralEventTypeDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEvents202609EventDefinitionsEventNameProperty: t.procedure
    .input(
      v.object({
        eventName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('A string providing additional information about the property.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        label: v.pipe(
          v.string(),
          v.description(
            'A string representing the display name of the property. This field is required.',
          ),
          v.metadata({ examples: [null] }),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('A string representing the unique name of the property.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        options: v.optional(
          v.pipe(
            v.array(OptionInputSchema),
            v.description(
              'An array of OptionInput objects that define the possible values for the property.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        type: v.pipe(
          v.string(),
          v.description(
            'A string indicating the data type of the property. This field is required.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(PropertySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEvents202609EventDefinitionsEventNamePropertyPropertyName: t.procedure
    .input(
      v.object({
        eventName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        propertyName: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEvents202609EventDefinitionsEventNamePropertyPropertyName: t.procedure
    .input(
      v.object({
        eventName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        propertyName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('A string providing additional information about the event property.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        displayOrder: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [null] }),
          ),
        ),
        hidden: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [null] }))),
        label: v.optional(
          v.pipe(
            v.string(),
            v.description('A string representing the display name of the event property.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        options: v.optional(
          v.pipe(
            v.array(OptionInputSchema),
            v.description(
              'An array of OptionInput objects, each defining a selectable option for the event property.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(PropertySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEvents202609SendBatch: t.procedure
    .input(BatchedBehavioralEventHttpCompletionRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
