import * as v from 'valibot'

export const DeleteObjectResponseSchema = v.partial(v.object({}))

export type DeleteObjectResponseSchema = v.InferOutput<typeof DeleteObjectResponseSchema>

export const ContainerNotFoundExceptionSchema = v.any()

export type ContainerNotFoundExceptionSchema = v.InferOutput<
  typeof ContainerNotFoundExceptionSchema
>

export const ObjectNotFoundExceptionSchema = v.any()

export type ObjectNotFoundExceptionSchema = v.InferOutput<typeof ObjectNotFoundExceptionSchema>

export const InternalServerErrorSchema = v.any()

export type InternalServerErrorSchema = v.InferOutput<typeof InternalServerErrorSchema>

export const DescribeObjectResponseSchema = v.partial(v.object({}))

export type DescribeObjectResponseSchema = v.InferOutput<typeof DescribeObjectResponseSchema>

export const PayloadBlobSchema = v.string()

export type PayloadBlobSchema = v.InferOutput<typeof PayloadBlobSchema>

export const StatusCodeSchema = v.pipe(v.number(), v.integer())

export type StatusCodeSchema = v.InferOutput<typeof StatusCodeSchema>

export const GetObjectResponseSchema = v.partial(
  v.object({
    Body: v.intersect([
      PayloadBlobSchema,
      v.pipe(v.any(), v.description('The bytes of the object. ')),
    ]),
    StatusCode: v.intersect([
      StatusCodeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The HTML status code of the request. Status codes ranging from 200 to 299 indicate success. All other status codes indicate the type of error that occurred.',
        ),
      ),
    ]),
  }),
)

export type GetObjectResponseSchema = v.InferOutput<typeof GetObjectResponseSchema>

export const RequestedRangeNotSatisfiableExceptionSchema = v.any()

export type RequestedRangeNotSatisfiableExceptionSchema = v.InferOutput<
  typeof RequestedRangeNotSatisfiableExceptionSchema
>

export const ItemNameSchema = v.pipe(v.string(), v.regex(/[A-Za-z0-9_\.\-\~]+/))

export type ItemNameSchema = v.InferOutput<typeof ItemNameSchema>

export const ItemTypeSchema = v.picklist(['OBJECT', 'FOLDER'])

export type ItemTypeSchema = v.InferOutput<typeof ItemTypeSchema>

export const ETagSchema = v.pipe(
  v.string(),
  v.regex(/[0-9A-Fa-f]+/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type ETagSchema = v.InferOutput<typeof ETagSchema>

export const TimeStampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type TimeStampSchema = v.InferOutput<typeof TimeStampSchema>

export const ContentTypeSchema = v.pipe(v.string(), v.regex(/^[\w\-\/\.\+]{1,255}$/))

export type ContentTypeSchema = v.InferOutput<typeof ContentTypeSchema>

export const NonNegativeLongSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type NonNegativeLongSchema = v.InferOutput<typeof NonNegativeLongSchema>

export const ItemSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([ItemNameSchema, v.pipe(v.any(), v.description('The name of the item.'))]),
      Type: v.intersect([
        ItemTypeSchema,
        v.pipe(v.any(), v.description('The item type (folder or object).')),
      ]),
      ETag: v.intersect([
        ETagSchema,
        v.pipe(v.any(), v.description('The ETag that represents a unique instance of the item.')),
      ]),
      LastModified: v.intersect([
        TimeStampSchema,
        v.pipe(v.any(), v.description('The date and time that the item was last modified.')),
      ]),
      ContentType: v.intersect([
        ContentTypeSchema,
        v.pipe(v.any(), v.description('The content type of the item.')),
      ]),
      ContentLength: v.intersect([
        NonNegativeLongSchema,
        v.pipe(v.any(), v.description('The length of the item in bytes.')),
      ]),
    }),
  ),
  v.description('A metadata entry for a folder or object.'),
)

export type ItemSchema = v.InferOutput<typeof ItemSchema>

export const ItemListSchema = v.array(ItemSchema)

export type ItemListSchema = v.InferOutput<typeof ItemListSchema>

export const PaginationTokenSchema = v.string()

export type PaginationTokenSchema = v.InferOutput<typeof PaginationTokenSchema>

export const ListItemsResponseSchema = v.partial(
  v.object({
    Items: v.intersect([
      ItemListSchema,
      v.pipe(
        v.any(),
        v.description('The metadata entries for the folders and objects at the requested path.'),
      ),
    ]),
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token that can be used in a request to view the next set of results. For example, you submit a <code>ListItems</code> request that matches 2,000 items with <code>MaxResults</code> set at 500. The service returns the first batch of results (up to 500) and a <code>NextToken</code> value that can be used to fetch the next batch of results.',
        ),
      ),
    ]),
  }),
)

export type ListItemsResponseSchema = v.InferOutput<typeof ListItemsResponseSchema>

export const SHA256HashSchema = v.pipe(v.string(), v.regex(/[0-9A-Fa-f]{64}/), v.codePoints(64))

export type SHA256HashSchema = v.InferOutput<typeof SHA256HashSchema>

export const StorageClassSchema = v.literal('TEMPORAL')

export type StorageClassSchema = v.InferOutput<typeof StorageClassSchema>

export const PutObjectResponseSchema = v.partial(
  v.object({
    ContentSHA256: v.intersect([
      SHA256HashSchema,
      v.pipe(v.any(), v.description('The SHA256 digest of the object that is persisted.')),
    ]),
    ETag: v.intersect([
      ETagSchema,
      v.pipe(v.any(), v.description('Unique identifier of the object in the container.')),
    ]),
    StorageClass: v.intersect([
      StorageClassSchema,
      v.pipe(
        v.any(),
        v.description(
          'The storage class where the object was persisted. The class should be “Temporal”.',
        ),
      ),
    ]),
  }),
)

export type PutObjectResponseSchema = v.InferOutput<typeof PutObjectResponseSchema>

export const ContentRangePatternSchema = v.pipe(v.string(), v.regex(/^bytes=\d+\-\d+\/\d+$/))

export type ContentRangePatternSchema = v.InferOutput<typeof ContentRangePatternSchema>

export const PathNamingSchema = v.pipe(
  v.string(),
  v.regex(/(?:[A-Za-z0-9_\.\-\~]+\/){0,10}[A-Za-z0-9_\.\-\~]+/),
  v.minCodePoints(1),
  v.maxCodePoints(900),
)

export type PathNamingSchema = v.InferOutput<typeof PathNamingSchema>

export const DeleteObjectRequestSchema = v.partial(v.object({}))

export type DeleteObjectRequestSchema = v.InferOutput<typeof DeleteObjectRequestSchema>

export const DescribeObjectRequestSchema = v.partial(v.object({}))

export type DescribeObjectRequestSchema = v.InferOutput<typeof DescribeObjectRequestSchema>

export const StringPrimitiveSchema = v.string()

export type StringPrimitiveSchema = v.InferOutput<typeof StringPrimitiveSchema>

export const RangePatternSchema = v.pipe(v.string(), v.regex(/^bytes=(?:\d+\-\d*|\d*\-\d+)$/))

export type RangePatternSchema = v.InferOutput<typeof RangePatternSchema>

export const GetObjectRequestSchema = v.partial(v.object({}))

export type GetObjectRequestSchema = v.InferOutput<typeof GetObjectRequestSchema>

export const ListPathNamingSchema = v.pipe(
  v.string(),
  v.regex(/\/?(?:[A-Za-z0-9_\.\-\~]+\/){0,10}(?:[A-Za-z0-9_\.\-\~]+)?\/?/),
  v.minCodePoints(0),
  v.maxCodePoints(900),
)

export type ListPathNamingSchema = v.InferOutput<typeof ListPathNamingSchema>

export const ListLimitSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))

export type ListLimitSchema = v.InferOutput<typeof ListLimitSchema>

export const ListItemsRequestSchema = v.partial(v.object({}))

export type ListItemsRequestSchema = v.InferOutput<typeof ListItemsRequestSchema>

export const UploadAvailabilitySchema = v.picklist(['STANDARD', 'STREAMING'])

export type UploadAvailabilitySchema = v.InferOutput<typeof UploadAvailabilitySchema>

export const PutObjectRequestSchema = v.object({
  Body: v.intersect([
    PayloadBlobSchema,
    v.pipe(v.any(), v.description('The bytes to be stored. ')),
  ]),
})

export type PutObjectRequestSchema = v.InferOutput<typeof PutObjectRequestSchema>
