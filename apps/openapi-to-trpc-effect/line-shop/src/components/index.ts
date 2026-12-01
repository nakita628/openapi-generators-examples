import { Schema } from 'effect'

export const MissionStickerRequestSchema = Schema.Struct({
  to: Schema.String.annotate({ description: 'Destination user ID' }),
  productId: Schema.String.annotate({ description: 'Package ID for a set of stickers' }),
  productType: Schema.String.annotate({
    description: '`STICKER`',
    jsonSchemaExamples: ['STICKER'],
  }),
  sendPresentMessage: Schema.Boolean.annotate({
    description: '`false`',
    jsonSchemaExamples: [false],
  }),
}).annotate({
  description: 'Send mission stickers (v3)',
  jsonSchemaExternalDocs: {
    url: 'https://developers.line.biz/en/reference/partner-docs/#send-mission-stickers-v3',
  },
})

export type MissionStickerRequestSchema = Schema.Schema.Type<typeof MissionStickerRequestSchema>

export const ErrorResponseSchema = Schema.Struct({
  message: Schema.String.annotate({
    description: 'Message containing information about the error.',
  }),
}).annotate({
  jsonSchemaExternalDocs: {
    url: 'https://developers.line.biz/en/reference/partner-docs/#send-mission-stickers-v3',
  },
})

export type ErrorResponseSchema = Schema.Schema.Type<typeof ErrorResponseSchema>
