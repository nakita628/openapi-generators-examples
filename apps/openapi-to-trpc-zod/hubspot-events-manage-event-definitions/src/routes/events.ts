import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        includeProperties: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
        searchString: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        sortOrder: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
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
    .input(z.object({ eventName: z.string().meta({ examples: [null] }) }))
    .output(ExternalBehavioralEventTypeDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEvents202609EventDefinitionsEventName: t.procedure
    .input(z.object({ eventName: z.string().meta({ examples: [null] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEvents202609EventDefinitionsEventName: t.procedure
    .input(
      z.object({
        eventName: z.string().meta({ examples: [null] }),
        description: z
          .string()
          .meta({
            description: 'A string providing a description of the event type.',
            examples: [null],
          })
          .exactOptional(),
        detailTemplate: z
          .string()
          .meta({
            description: 'A string specifying the template for the details of the event type.',
            examples: [null],
          })
          .exactOptional(),
        headerTemplate: z
          .string()
          .meta({
            description: 'A string defining the template for the header of the event type.',
            examples: [null],
          })
          .exactOptional(),
        label: z
          .string()
          .meta({
            description: 'A string representing the label of the event type.',
            examples: [null],
          })
          .exactOptional(),
        propertyOrder: z
          .array(PropertyPatchSchema)
          .meta({
            description:
              'An array of PropertyPatch objects that specifies the order of properties for the event type.',
            examples: [null],
          }),
      }),
    )
    .output(ExternalBehavioralEventTypeDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEvents202609EventDefinitionsEventNameProperty: t.procedure
    .input(
      z.object({
        eventName: z.string().meta({ examples: [null] }),
        description: z
          .string()
          .meta({
            description: 'A string providing additional information about the property.',
            examples: [null],
          })
          .exactOptional(),
        label: z
          .string()
          .meta({
            description:
              'A string representing the display name of the property. This field is required.',
            examples: [null],
          }),
        name: z
          .string()
          .meta({
            description: 'A string representing the unique name of the property.',
            examples: [null],
          })
          .exactOptional(),
        options: z
          .array(OptionInputSchema)
          .meta({
            description:
              'An array of OptionInput objects that define the possible values for the property.',
            examples: [null],
          })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description:
              'A string indicating the data type of the property. This field is required.',
            examples: [null],
          }),
      }),
    )
    .output(PropertySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEvents202609EventDefinitionsEventNamePropertyPropertyName: t.procedure
    .input(
      z.object({
        eventName: z.string().meta({ examples: [null] }),
        propertyName: z.string().meta({ examples: [null] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEvents202609EventDefinitionsEventNamePropertyPropertyName: t.procedure
    .input(
      z.object({
        eventName: z.string().meta({ examples: [null] }),
        propertyName: z.string().meta({ examples: [null] }),
        description: z
          .string()
          .meta({
            description: 'A string providing additional information about the event property.',
            examples: [null],
          })
          .exactOptional(),
        displayOrder: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
        hidden: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
        label: z
          .string()
          .meta({
            description: 'A string representing the display name of the event property.',
            examples: [null],
          })
          .exactOptional(),
        options: z
          .array(OptionInputSchema)
          .meta({
            description:
              'An array of OptionInput objects, each defining a selectable option for the event property.',
            examples: [null],
          })
          .exactOptional(),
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
