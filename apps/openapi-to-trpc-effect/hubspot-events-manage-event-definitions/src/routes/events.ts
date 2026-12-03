import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          includeProperties: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [null] }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          ),
          searchString: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          sortOrder: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        CollectionResponseWithTotalExternalBehavioralEventTypeDefinitionSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEvents202609EventDefinitions: t.procedure
    .input(Schema.toStandardSchemaV1(ExternalBehavioralEventTypeDefinitionEggSchema))
    .output(Schema.toStandardSchemaV1(ExternalBehavioralEventTypeDefinitionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEvents202609EventDefinitionsEventName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ eventName: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExternalBehavioralEventTypeDefinitionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEvents202609EventDefinitionsEventName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ eventName: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEvents202609EventDefinitionsEventName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A string providing a description of the event type.',
              jsonSchemaExamples: [null],
            }),
          ),
          detailTemplate: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A string specifying the template for the details of the event type.',
              jsonSchemaExamples: [null],
            }),
          ),
          headerTemplate: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A string defining the template for the header of the event type.',
              jsonSchemaExamples: [null],
            }),
          ),
          label: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A string representing the label of the event type.',
              jsonSchemaExamples: [null],
            }),
          ),
          propertyOrder: Schema.Array(PropertyPatchSchema).annotate({
            description:
              'An array of PropertyPatch objects that specifies the order of properties for the event type.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExternalBehavioralEventTypeDefinitionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEvents202609EventDefinitionsEventNameProperty: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A string providing additional information about the property.',
              jsonSchemaExamples: [null],
            }),
          ),
          label: Schema.String.annotate({
            description:
              'A string representing the display name of the property. This field is required.',
            jsonSchemaExamples: [null],
          }),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A string representing the unique name of the property.',
              jsonSchemaExamples: [null],
            }),
          ),
          options: Schema.optionalKey(
            Schema.Array(OptionInputSchema).annotate({
              description:
                'An array of OptionInput objects that define the possible values for the property.',
              jsonSchemaExamples: [null],
            }),
          ),
          type: Schema.String.annotate({
            description:
              'A string indicating the data type of the property. This field is required.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PropertySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEvents202609EventDefinitionsEventNamePropertyPropertyName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          propertyName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEvents202609EventDefinitionsEventNamePropertyPropertyName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          propertyName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A string providing additional information about the event property.',
              jsonSchemaExamples: [null],
            }),
          ),
          displayOrder: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          ),
          hidden: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [null] })),
          label: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A string representing the display name of the event property.',
              jsonSchemaExamples: [null],
            }),
          ),
          options: Schema.optionalKey(
            Schema.Array(OptionInputSchema).annotate({
              description:
                'An array of OptionInput objects, each defining a selectable option for the event property.',
              jsonSchemaExamples: [null],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PropertySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEvents202609SendBatch: t.procedure
    .input(Schema.toStandardSchemaV1(BatchedBehavioralEventHttpCompletionRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
