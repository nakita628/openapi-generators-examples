import * as z from 'zod'

export const ProductCodeSchema = z.string().min(1).max(255)

export type ProductCodeSchema = z.infer<typeof ProductCodeSchema>

export const NonEmptyStringSchema = z.string().regex(/\S+/)

export type NonEmptyStringSchema = z.infer<typeof NonEmptyStringSchema>

export const IntegerSchema = z.int()

export type IntegerSchema = z.infer<typeof IntegerSchema>

export const DoubleSchema = z.number()

export type DoubleSchema = z.infer<typeof DoubleSchema>

export const BooleanSchema = z.boolean()

export type BooleanSchema = z.infer<typeof BooleanSchema>

export const StringSchema = z.string()

export type StringSchema = z.infer<typeof StringSchema>

export const EntitlementValueSchema = z
  .object({
    IntegerValue: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The IntegerValue field will be populated with an integer value when the entitlement is an integer type. Otherwise, the field will not be set.',
          }),
      )
      .exactOptional(),
    DoubleValue: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'The DoubleValue field will be populated with a double value when the entitlement is a double type. Otherwise, the field will not be set.',
          }),
      )
      .exactOptional(),
    BooleanValue: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'The BooleanValue field will be populated with a boolean value when the entitlement is a boolean type. Otherwise, the field will not be set.',
          }),
      )
      .exactOptional(),
    StringValue: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The StringValue field will be populated with a string value when the entitlement is a string type. Otherwise, the field will not be set.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The EntitlementValue represents the amount of capacity that the customer is entitled to for the product.',
  })

export type EntitlementValueSchema = z.infer<typeof EntitlementValueSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type TimestampSchema = z.infer<typeof TimestampSchema>

export const EntitlementSchema = z
  .object({
    ProductCode: z
      .intersection(
        ProductCodeSchema,
        z
          .any()
          .meta({
            description:
              'The product code for which the given entitlement applies. Product codes are provided by AWS Marketplace when the product listing is created.',
          }),
      )
      .exactOptional(),
    Dimension: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'The dimension for which the given entitlement applies. Dimensions represent categories of capacity in a product and are specified when the product is listed in AWS Marketplace.',
          }),
      )
      .exactOptional(),
    CustomerIdentifier: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'The customer identifier is a handle to each unique customer in an application. Customer identifiers are obtained through the ResolveCustomer operation in AWS Marketplace Metering Service.',
          }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        EntitlementValueSchema,
        z
          .any()
          .meta({
            description:
              'The EntitlementValue represents the amount of capacity that the customer is entitled to for the product.',
          }),
      )
      .exactOptional(),
    ExpirationDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The expiration date represents the minimum date through which this entitlement is expected to remain valid. For contractual products listed on AWS Marketplace, the expiration date is the date at which the customer will renew or cancel their contract. Customers who are opting to renew their contract will still have entitlements with an expiration date.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An entitlement represents capacity in a product owned by the customer. For example, a customer might own some number of users or seats in an SaaS application or some amount of data capacity in a multi-tenant database.',
  })

export type EntitlementSchema = z.infer<typeof EntitlementSchema>

export const EntitlementListSchema = z.array(EntitlementSchema).min(0)

export type EntitlementListSchema = z.infer<typeof EntitlementListSchema>

export const GetEntitlementsResultSchema = z
  .object({
    Entitlements: z
      .intersection(
        EntitlementListSchema,
        z
          .any()
          .meta({
            description:
              'The set of entitlements found through the GetEntitlements operation. If the result contains an empty set of entitlements, NextToken might still be present and should be used.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'For paginated results, use NextToken in subsequent calls to GetEntitlements. If the result contains an empty set of entitlements, NextToken might still be present and should be used.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The GetEntitlementsRequest contains results from the GetEntitlements operation.',
  })

export type GetEntitlementsResultSchema = z.infer<typeof GetEntitlementsResultSchema>

export const FilterValueSchema = z.string()

export type FilterValueSchema = z.infer<typeof FilterValueSchema>

export const FilterValueListSchema = z.array(FilterValueSchema).min(1)

export type FilterValueListSchema = z.infer<typeof FilterValueListSchema>

export const GetEntitlementFiltersSchema = z.record(z.string(), FilterValueListSchema)

export type GetEntitlementFiltersSchema = z.infer<typeof GetEntitlementFiltersSchema>

export const GetEntitlementsRequestSchema = z
  .object({
    ProductCode: z.intersection(
      ProductCodeSchema,
      z
        .any()
        .meta({
          description:
            'Product code is used to uniquely identify a product in AWS Marketplace. The product code will be provided by AWS Marketplace when the product listing is created.',
        }),
    ),
    Filter: z
      .intersection(
        GetEntitlementFiltersSchema,
        z
          .any()
          .meta({
            description:
              'Filter is used to return entitlements for a specific customer or for a specific dimension. Filters are described as keys mapped to a lists of values. Filtered requests are <i>unioned</i> for each value in the value list, and then <i>intersected</i> for each filter key.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'For paginated calls to GetEntitlements, pass the NextToken from the previous GetEntitlementsResult.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of items to retrieve from the GetEntitlements operation. For pagination, use the NextToken field in subsequent calls to GetEntitlements.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The GetEntitlementsRequest contains parameters for the GetEntitlements operation.',
  })

export type GetEntitlementsRequestSchema = z.infer<typeof GetEntitlementsRequestSchema>

export const ErrorMessageSchema = z.string()

export type ErrorMessageSchema = z.infer<typeof ErrorMessageSchema>

export const InvalidParameterExceptionSchema = z
  .object({ message: ErrorMessageSchema.exactOptional() })
  .meta({ description: 'One or more parameters in your request was invalid.' })

export type InvalidParameterExceptionSchema = z.infer<typeof InvalidParameterExceptionSchema>

export const ThrottlingExceptionSchema = z
  .object({ message: ErrorMessageSchema.exactOptional() })
  .meta({ description: 'The calls to the GetEntitlements API are throttled.' })

export type ThrottlingExceptionSchema = z.infer<typeof ThrottlingExceptionSchema>

export const InternalServiceErrorExceptionSchema = z
  .object({ message: ErrorMessageSchema.exactOptional() })
  .meta({
    description:
      'An internal error has occurred. Retry your request. If the problem persists, post a message with details on the AWS forums.',
  })

export type InternalServiceErrorExceptionSchema = z.infer<
  typeof InternalServiceErrorExceptionSchema
>

export const GetEntitlementFilterNameSchema = z.enum(['CUSTOMER_IDENTIFIER', 'DIMENSION'])

export type GetEntitlementFilterNameSchema = z.infer<typeof GetEntitlementFilterNameSchema>
