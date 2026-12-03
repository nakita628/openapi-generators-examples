import { type } from 'arktype'

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type EmptySchema = typeof EmptySchema.infer

export const LicenseAssignmentSchema = type({
  'etags?': type('string').describe('ETag of the resource.'),
  'kind?': type('string').describe(
    'Identifies the resource as a LicenseAssignment, which is `licensing#licenseAssignment`.',
  ),
  'productId?': type('string').describe(
    "A product's unique identifier. For more information about products in this version of the API, see Product and SKU IDs.",
  ),
  'productName?': type('string').describe('Display Name of the product.'),
  'selfLink?': type('string').describe('Link to this page.'),
  'skuId?': type('string').describe(
    "A product SKU's unique identifier. For more information about available SKUs in this version of the API, see Products and SKUs.",
  ),
  'skuName?': type('string').describe('Display Name of the sku of the product.'),
  'userId?': type('string').describe(
    "The user's current primary email address. If the user's email address changes, use the new email address in your API requests. Since a `userId` is subject to change, do not use a `userId` value as a key for persistent data. This key could break if the current user's email address changes. If the `userId` is suspended, the license status changes.",
  ),
}).describe('Representation of a license assignment.')

export type LicenseAssignmentSchema = typeof LicenseAssignmentSchema.infer

export const LicenseAssignmentInsertSchema = type({
  'userId?': type('string').describe('Email id of the user'),
}).describe('Representation of a license assignment.')

export type LicenseAssignmentInsertSchema = typeof LicenseAssignmentInsertSchema.infer

export const LicenseAssignmentListSchema = type({
  'etag?': type('string').describe('ETag of the resource.'),
  'items?': type(LicenseAssignmentSchema)
    .array()
    .describe('The LicenseAssignments in this page of results.'),
  'kind?': type('string').describe(
    'Identifies the resource as a collection of LicenseAssignments.',
  ),
  'nextPageToken?': type('string').describe(
    'The token that you must submit in a subsequent request to retrieve additional license results matching your query parameters. The `maxResults` query string is related to the `nextPageToken` since `maxResults` determines how many entries are returned on each next page.',
  ),
})

export type LicenseAssignmentListSchema = typeof LicenseAssignmentListSchema.infer
