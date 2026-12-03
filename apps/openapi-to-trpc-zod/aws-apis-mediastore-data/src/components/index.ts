import * as z from 'zod'

export const DeleteObjectResponseSchema = z.object({})

export type DeleteObjectResponseSchema = z.infer<typeof DeleteObjectResponseSchema>

export const ContainerNotFoundExceptionSchema = z.any()

export type ContainerNotFoundExceptionSchema = z.infer<typeof ContainerNotFoundExceptionSchema>

export const ObjectNotFoundExceptionSchema = z.any()

export type ObjectNotFoundExceptionSchema = z.infer<typeof ObjectNotFoundExceptionSchema>

export const InternalServerErrorSchema = z.any()

export type InternalServerErrorSchema = z.infer<typeof InternalServerErrorSchema>

export const DescribeObjectResponseSchema = z.object({})

export type DescribeObjectResponseSchema = z.infer<typeof DescribeObjectResponseSchema>

export const PayloadBlobSchema = z.string()

export type PayloadBlobSchema = z.infer<typeof PayloadBlobSchema>

export const StatusCodeSchema = z.int()

export type StatusCodeSchema = z.infer<typeof StatusCodeSchema>

export const GetObjectResponseSchema = z.object({
  Body: z
    .intersection(PayloadBlobSchema, z.any().meta({ description: 'The bytes of the object. ' }))
    .exactOptional(),
  StatusCode: z
    .intersection(
      StatusCodeSchema,
      z
        .any()
        .meta({
          description:
            'The HTML status code of the request. Status codes ranging from 200 to 299 indicate success. All other status codes indicate the type of error that occurred.',
        }),
    )
    .exactOptional(),
})

export type GetObjectResponseSchema = z.infer<typeof GetObjectResponseSchema>

export const RequestedRangeNotSatisfiableExceptionSchema = z.any()

export type RequestedRangeNotSatisfiableExceptionSchema = z.infer<
  typeof RequestedRangeNotSatisfiableExceptionSchema
>

export const ItemNameSchema = z.string().regex(/[A-Za-z0-9_\.\-\~]+/)

export type ItemNameSchema = z.infer<typeof ItemNameSchema>

export const ItemTypeSchema = z.enum(['OBJECT', 'FOLDER'])

export type ItemTypeSchema = z.infer<typeof ItemTypeSchema>

export const ETagSchema = z
  .string()
  .regex(/[0-9A-Fa-f]+/)
  .min(1)
  .max(64)

export type ETagSchema = z.infer<typeof ETagSchema>

export const TimeStampSchema = z.iso.datetime({ offset: true })

export type TimeStampSchema = z.infer<typeof TimeStampSchema>

export const ContentTypeSchema = z.string().regex(/^[\w\-\/\.\+]{1,255}$/)

export type ContentTypeSchema = z.infer<typeof ContentTypeSchema>

export const NonNegativeLongSchema = z.int().min(0)

export type NonNegativeLongSchema = z.infer<typeof NonNegativeLongSchema>

export const ItemSchema = z
  .object({
    Name: z
      .intersection(ItemNameSchema, z.any().meta({ description: 'The name of the item.' }))
      .exactOptional(),
    Type: z
      .intersection(
        ItemTypeSchema,
        z.any().meta({ description: 'The item type (folder or object).' }),
      )
      .exactOptional(),
    ETag: z
      .intersection(
        ETagSchema,
        z.any().meta({ description: 'The ETag that represents a unique instance of the item.' }),
      )
      .exactOptional(),
    LastModified: z
      .intersection(
        TimeStampSchema,
        z.any().meta({ description: 'The date and time that the item was last modified.' }),
      )
      .exactOptional(),
    ContentType: z
      .intersection(
        ContentTypeSchema,
        z.any().meta({ description: 'The content type of the item.' }),
      )
      .exactOptional(),
    ContentLength: z
      .intersection(
        NonNegativeLongSchema,
        z.any().meta({ description: 'The length of the item in bytes.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A metadata entry for a folder or object.' })

export type ItemSchema = z.infer<typeof ItemSchema>

export const ItemListSchema = z.array(ItemSchema)

export type ItemListSchema = z.infer<typeof ItemListSchema>

export const PaginationTokenSchema = z.string()

export type PaginationTokenSchema = z.infer<typeof PaginationTokenSchema>

export const ListItemsResponseSchema = z.object({
  Items: z
    .intersection(
      ItemListSchema,
      z
        .any()
        .meta({
          description: 'The metadata entries for the folders and objects at the requested path.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token that can be used in a request to view the next set of results. For example, you submit a <code>ListItems</code> request that matches 2,000 items with <code>MaxResults</code> set at 500. The service returns the first batch of results (up to 500) and a <code>NextToken</code> value that can be used to fetch the next batch of results.',
        }),
    )
    .exactOptional(),
})

export type ListItemsResponseSchema = z.infer<typeof ListItemsResponseSchema>

export const SHA256HashSchema = z
  .string()
  .regex(/[0-9A-Fa-f]{64}/)
  .length(64)

export type SHA256HashSchema = z.infer<typeof SHA256HashSchema>

export const StorageClassSchema = z.literal('TEMPORAL')

export type StorageClassSchema = z.infer<typeof StorageClassSchema>

export const PutObjectResponseSchema = z.object({
  ContentSHA256: z
    .intersection(
      SHA256HashSchema,
      z.any().meta({ description: 'The SHA256 digest of the object that is persisted.' }),
    )
    .exactOptional(),
  ETag: z
    .intersection(
      ETagSchema,
      z.any().meta({ description: 'Unique identifier of the object in the container.' }),
    )
    .exactOptional(),
  StorageClass: z
    .intersection(
      StorageClassSchema,
      z
        .any()
        .meta({
          description:
            'The storage class where the object was persisted. The class should be “Temporal”.',
        }),
    )
    .exactOptional(),
})

export type PutObjectResponseSchema = z.infer<typeof PutObjectResponseSchema>

export const ContentRangePatternSchema = z.string().regex(/^bytes=\d+\-\d+\/\d+$/)

export type ContentRangePatternSchema = z.infer<typeof ContentRangePatternSchema>

export const PathNamingSchema = z
  .string()
  .regex(/(?:[A-Za-z0-9_\.\-\~]+\/){0,10}[A-Za-z0-9_\.\-\~]+/)
  .min(1)
  .max(900)

export type PathNamingSchema = z.infer<typeof PathNamingSchema>

export const DeleteObjectRequestSchema = z.object({})

export type DeleteObjectRequestSchema = z.infer<typeof DeleteObjectRequestSchema>

export const DescribeObjectRequestSchema = z.object({})

export type DescribeObjectRequestSchema = z.infer<typeof DescribeObjectRequestSchema>

export const StringPrimitiveSchema = z.string()

export type StringPrimitiveSchema = z.infer<typeof StringPrimitiveSchema>

export const RangePatternSchema = z.string().regex(/^bytes=(?:\d+\-\d*|\d*\-\d+)$/)

export type RangePatternSchema = z.infer<typeof RangePatternSchema>

export const GetObjectRequestSchema = z.object({})

export type GetObjectRequestSchema = z.infer<typeof GetObjectRequestSchema>

export const ListPathNamingSchema = z
  .string()
  .regex(/\/?(?:[A-Za-z0-9_\.\-\~]+\/){0,10}(?:[A-Za-z0-9_\.\-\~]+)?\/?/)
  .min(0)
  .max(900)

export type ListPathNamingSchema = z.infer<typeof ListPathNamingSchema>

export const ListLimitSchema = z.int().min(1).max(1000)

export type ListLimitSchema = z.infer<typeof ListLimitSchema>

export const ListItemsRequestSchema = z.object({})

export type ListItemsRequestSchema = z.infer<typeof ListItemsRequestSchema>

export const UploadAvailabilitySchema = z.enum(['STANDARD', 'STREAMING'])

export type UploadAvailabilitySchema = z.infer<typeof UploadAvailabilitySchema>

export const PutObjectRequestSchema = z.object({
  Body: z.intersection(
    PayloadBlobSchema,
    z.any().meta({ description: 'The bytes to be stored. ' }),
  ),
})

export type PutObjectRequestSchema = z.infer<typeof PutObjectRequestSchema>
