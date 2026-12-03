import { Schema } from 'effect'

export const OrganizationSchema = Schema.Struct({
  organizationId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. ID of the organization.' }),
  ),
  organizationName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A human-readable name of the organization, to help recognize the organization.',
    }),
  ),
}).annotate({ description: 'Represents an organization that can access a custom app.' })

export type OrganizationSchema = Schema.Schema.Type<typeof OrganizationSchema>

export const CustomAppSchema = Schema.Struct({
  languageCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Default listing language in BCP 47 format.' }),
  ),
  organizations: Schema.optionalKey(
    Schema.Array(OrganizationSchema).annotate({
      description:
        'Organizations to which the custom app should be made available. If the request contains any organizations, then the app will be restricted to only these organizations. To support the organization linked to the developer account, the organization ID should be provided explicitly together with other organizations. If no organizations are provided, then the app is only available to the organization linked to the developer account.',
    }),
  ),
  packageName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Package name of the created Android app. Only present in the API response.',
      readOnly: true,
    }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Title for the Android app.' })),
}).annotate({ description: 'This resource represents a custom app.' })

export type CustomAppSchema = Schema.Schema.Type<typeof CustomAppSchema>
