import { type } from 'arktype'

export const DeleteObjectResponseSchema = type({})

export type DeleteObjectResponseSchema = typeof DeleteObjectResponseSchema.infer

export const ContainerNotFoundExceptionSchema = type('unknown')

export type ContainerNotFoundExceptionSchema = typeof ContainerNotFoundExceptionSchema.infer

export const ObjectNotFoundExceptionSchema = type('unknown')

export type ObjectNotFoundExceptionSchema = typeof ObjectNotFoundExceptionSchema.infer

export const InternalServerErrorSchema = type('unknown')

export type InternalServerErrorSchema = typeof InternalServerErrorSchema.infer

export const DescribeObjectResponseSchema = type({})

export type DescribeObjectResponseSchema = typeof DescribeObjectResponseSchema.infer

export const PayloadBlobSchema = type('string')

export type PayloadBlobSchema = typeof PayloadBlobSchema.infer

export const StatusCodeSchema = type('number.integer')

export type StatusCodeSchema = typeof StatusCodeSchema.infer

export const GetObjectResponseSchema = type({
  'Body?': type(PayloadBlobSchema).and(type('unknown').describe('The bytes of the object. ')),
  'StatusCode?': type(StatusCodeSchema).and(
    type('unknown').describe(
      'The HTML status code of the request. Status codes ranging from 200 to 299 indicate success. All other status codes indicate the type of error that occurred.',
    ),
  ),
})

export type GetObjectResponseSchema = typeof GetObjectResponseSchema.infer

export const RequestedRangeNotSatisfiableExceptionSchema = type('unknown')

export type RequestedRangeNotSatisfiableExceptionSchema =
  typeof RequestedRangeNotSatisfiableExceptionSchema.infer

export const ItemNameSchema = type('string').and(/[A-Za-z0-9_\.\-\~]+/)

export type ItemNameSchema = typeof ItemNameSchema.infer

export const ItemTypeSchema = type("'OBJECT' | 'FOLDER'")

export type ItemTypeSchema = typeof ItemTypeSchema.infer

export const ETagSchema = type('string')
  .and(/[0-9A-Fa-f]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ETagSchema = typeof ETagSchema.infer

export const TimeStampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type TimeStampSchema = typeof TimeStampSchema.infer

export const ContentTypeSchema = type('string').and(/^[\w\-\/\.\+]{1,255}$/)

export type ContentTypeSchema = typeof ContentTypeSchema.infer

export const NonNegativeLongSchema = type('number.integer >= 0')

export type NonNegativeLongSchema = typeof NonNegativeLongSchema.infer

export const ItemSchema = type({
  'Name?': type(ItemNameSchema).and(type('unknown').describe('The name of the item.')),
  'Type?': type(ItemTypeSchema).and(type('unknown').describe('The item type (folder or object).')),
  'ETag?': type(ETagSchema).and(
    type('unknown').describe('The ETag that represents a unique instance of the item.'),
  ),
  'LastModified?': type(TimeStampSchema).and(
    type('unknown').describe('The date and time that the item was last modified.'),
  ),
  'ContentType?': type(ContentTypeSchema).and(
    type('unknown').describe('The content type of the item.'),
  ),
  'ContentLength?': type(NonNegativeLongSchema).and(
    type('unknown').describe('The length of the item in bytes.'),
  ),
}).describe('A metadata entry for a folder or object.')

export type ItemSchema = typeof ItemSchema.infer

export const ItemListSchema = type(ItemSchema).array()

export type ItemListSchema = typeof ItemListSchema.infer

export const PaginationTokenSchema = type('string')

export type PaginationTokenSchema = typeof PaginationTokenSchema.infer

export const ListItemsResponseSchema = type({
  'Items?': type(ItemListSchema).and(
    type('unknown').describe(
      'The metadata entries for the folders and objects at the requested path.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The token that can be used in a request to view the next set of results. For example, you submit a <code>ListItems</code> request that matches 2,000 items with <code>MaxResults</code> set at 500. The service returns the first batch of results (up to 500) and a <code>NextToken</code> value that can be used to fetch the next batch of results.',
    ),
  ),
})

export type ListItemsResponseSchema = typeof ListItemsResponseSchema.infer

export const SHA256HashSchema = type('string')
  .and(/[0-9A-Fa-f]{64}/)
  .narrow((data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters'))

export type SHA256HashSchema = typeof SHA256HashSchema.infer

export const StorageClassSchema = type("'TEMPORAL'")

export type StorageClassSchema = typeof StorageClassSchema.infer

export const PutObjectResponseSchema = type({
  'ContentSHA256?': type(SHA256HashSchema).and(
    type('unknown').describe('The SHA256 digest of the object that is persisted.'),
  ),
  'ETag?': type(ETagSchema).and(
    type('unknown').describe('Unique identifier of the object in the container.'),
  ),
  'StorageClass?': type(StorageClassSchema).and(
    type('unknown').describe(
      'The storage class where the object was persisted. The class should be “Temporal”.',
    ),
  ),
})

export type PutObjectResponseSchema = typeof PutObjectResponseSchema.infer

export const ContentRangePatternSchema = type('string').and(/^bytes=\d+\-\d+\/\d+$/)

export type ContentRangePatternSchema = typeof ContentRangePatternSchema.infer

export const PathNamingSchema = type('string')
  .and(/(?:[A-Za-z0-9_\.\-\~]+\/){0,10}[A-Za-z0-9_\.\-\~]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 900 || ctx.mustBe('at most 900 characters'))

export type PathNamingSchema = typeof PathNamingSchema.infer

export const DeleteObjectRequestSchema = type({})

export type DeleteObjectRequestSchema = typeof DeleteObjectRequestSchema.infer

export const DescribeObjectRequestSchema = type({})

export type DescribeObjectRequestSchema = typeof DescribeObjectRequestSchema.infer

export const StringPrimitiveSchema = type('string')

export type StringPrimitiveSchema = typeof StringPrimitiveSchema.infer

export const RangePatternSchema = type('string').and(/^bytes=(?:\d+\-\d*|\d*\-\d+)$/)

export type RangePatternSchema = typeof RangePatternSchema.infer

export const GetObjectRequestSchema = type({})

export type GetObjectRequestSchema = typeof GetObjectRequestSchema.infer

export const ListPathNamingSchema = type('string')
  .and(/\/?(?:[A-Za-z0-9_\.\-\~]+\/){0,10}(?:[A-Za-z0-9_\.\-\~]+)?\/?/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 900 || ctx.mustBe('at most 900 characters'))

export type ListPathNamingSchema = typeof ListPathNamingSchema.infer

export const ListLimitSchema = type('number.integer >= 1 & number.integer <= 1000')

export type ListLimitSchema = typeof ListLimitSchema.infer

export const ListItemsRequestSchema = type({})

export type ListItemsRequestSchema = typeof ListItemsRequestSchema.infer

export const UploadAvailabilitySchema = type("'STANDARD' | 'STREAMING'")

export type UploadAvailabilitySchema = typeof UploadAvailabilitySchema.infer

export const PutObjectRequestSchema = type({
  Body: type(PayloadBlobSchema).and(type('unknown').describe('The bytes to be stored. ')),
})

export type PutObjectRequestSchema = typeof PutObjectRequestSchema.infer
