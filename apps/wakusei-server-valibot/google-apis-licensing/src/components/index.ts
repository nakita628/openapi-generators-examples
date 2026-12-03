import * as v from 'valibot'

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type EmptySchema = v.InferOutput<typeof EmptySchema>

export const LicenseAssignmentSchema = v.pipe(
  v.object({
    etags: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
    kind: v.pipe(
      v.optional(v.string(), 'licensing#licenseAssignment'),
      v.description(
        'Identifies the resource as a LicenseAssignment, which is `licensing#licenseAssignment`.',
      ),
    ),
    productId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "A product's unique identifier. For more information about products in this version of the API, see Product and SKU IDs.",
        ),
      ),
    ),
    productName: v.optional(v.pipe(v.string(), v.description('Display Name of the product.'))),
    selfLink: v.optional(v.pipe(v.string(), v.description('Link to this page.'))),
    skuId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "A product SKU's unique identifier. For more information about available SKUs in this version of the API, see Products and SKUs.",
        ),
      ),
    ),
    skuName: v.optional(
      v.pipe(v.string(), v.description('Display Name of the sku of the product.')),
    ),
    userId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The user's current primary email address. If the user's email address changes, use the new email address in your API requests. Since a `userId` is subject to change, do not use a `userId` value as a key for persistent data. This key could break if the current user's email address changes. If the `userId` is suspended, the license status changes.",
        ),
      ),
    ),
  }),
  v.description('Representation of a license assignment.'),
)

export type LicenseAssignmentSchema = v.InferOutput<typeof LicenseAssignmentSchema>

export const LicenseAssignmentInsertSchema = v.pipe(
  v.partial(v.object({ userId: v.pipe(v.string(), v.description('Email id of the user')) })),
  v.description('Representation of a license assignment.'),
)

export type LicenseAssignmentInsertSchema = v.InferOutput<typeof LicenseAssignmentInsertSchema>

export const LicenseAssignmentListSchema = v.object({
  etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
  items: v.optional(
    v.pipe(
      v.array(LicenseAssignmentSchema),
      v.description('The LicenseAssignments in this page of results.'),
    ),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'licensing#licenseAssignmentList'),
    v.description('Identifies the resource as a collection of LicenseAssignments.'),
  ),
  nextPageToken: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The token that you must submit in a subsequent request to retrieve additional license results matching your query parameters. The `maxResults` query string is related to the `nextPageToken` since `maxResults` determines how many entries are returned on each next page.',
      ),
    ),
  ),
})

export type LicenseAssignmentListSchema = v.InferOutput<typeof LicenseAssignmentListSchema>
