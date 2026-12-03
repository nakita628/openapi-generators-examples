import { Schema } from 'effect'

export const FrequencySchema = Schema.Struct({
  interval: Schema.Number.check(Schema.isInt32()),
  periodicity: Schema.String,
}).annotate({ jsonSchemaExamples: [{ interval: 1, periodicity: 'monthly' }] })

export type FrequencySchema = Schema.Schema.Type<typeof FrequencySchema>

export const AddrecurrenceitemRequestSchema = Schema.Struct({
  frequency: FrequencySchema,
  quantity: Schema.Number.check(Schema.isInt32()),
  seller: Schema.String,
  shippingAddressId: Schema.String,
  sku: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      frequency: { interval: 1, periodicity: 'monthly' },
      quantity: 2,
      seller: '1',
      shippingAddressId: '-1461618656161',
      sku: '20',
    },
  ],
})

export type AddrecurrenceitemRequestSchema = Schema.Schema.Type<
  typeof AddrecurrenceitemRequestSchema
>

export const ItemSchema = Schema.Struct({
  frequency: FrequencySchema,
  quantity: Schema.Number.check(Schema.isInt32()),
  seller: Schema.String,
  shippingAddressId: Schema.String,
  sku: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      frequency: { interval: 1, periodicity: 'weekly' },
      quantity: 2,
      seller: '1',
      shippingAddressId: '-1461618656161',
      sku: '18',
    },
  ],
})

export type ItemSchema = Schema.Schema.Type<typeof ItemSchema>

export const ReindexrecurrenceRequestSchema = Schema.Struct({
  frequency: FrequencySchema,
}).annotate({ jsonSchemaExamples: [{ frequency: { interval: 1, periodicity: 'yearly' } }] })

export type ReindexrecurrenceRequestSchema = Schema.Schema.Type<
  typeof ReindexrecurrenceRequestSchema
>

export const UpdatepartialrecurrenceRequestSchema = Schema.Struct({
  deliveryDay: Schema.Number.check(Schema.isInt32()),
  deliveryWeekday: Schema.String,
  status: Schema.String,
}).annotate({
  jsonSchemaExamples: [{ deliveryDay: 18, deliveryWeekday: 'Monday', status: 'inactive' }],
})

export type UpdatepartialrecurrenceRequestSchema = Schema.Schema.Type<
  typeof UpdatepartialrecurrenceRequestSchema
>

export const UpdaterecurrenceRequestSchema = Schema.Struct({
  deliveryDay: Schema.Number.check(Schema.isInt32()),
  deliveryWeekday: Schema.String,
  email: Schema.String,
  items: Schema.Array(ItemSchema).annotate({ description: '' }),
  paymentAccountId: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      deliveryDay: 26,
      deliveryWeekday: 'Friday',
      email: 'user@vtex.com.br',
      items: [
        {
          frequency: { interval: 1, periodicity: 'weekly' },
          quantity: 2,
          seller: '1',
          shippingAddressId: '-1461618656161',
          sku: '18',
        },
      ],
      paymentAccountId: '87FE21B06C0D42908D31A5B11E6FC043',
    },
  ],
})

export type UpdaterecurrenceRequestSchema = Schema.Schema.Type<typeof UpdaterecurrenceRequestSchema>

export const UpdaterecurrencesettingsRequestSchema = Schema.Struct({
  defaultSLA: Schema.String,
  salesChannel: Schema.String,
}).annotate({ jsonSchemaExamples: [{ defaultSLA: 'Normal', salesChannel: '1' }] })

export type UpdaterecurrencesettingsRequestSchema = Schema.Schema.Type<
  typeof UpdaterecurrencesettingsRequestSchema
>
