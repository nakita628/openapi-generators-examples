import { type } from 'arktype'

export const OrganizationSchema = type({
  'organizationId?': type('string').describe('Required. ID of the organization.'),
  'organizationName?': type('string').describe(
    'Optional. A human-readable name of the organization, to help recognize the organization.',
  ),
}).describe('Represents an organization that can access a custom app.')

export type OrganizationSchema = typeof OrganizationSchema.infer

export const CustomAppSchema = type({
  'languageCode?': type('string').describe('Default listing language in BCP 47 format.'),
  'organizations?': type(OrganizationSchema)
    .array()
    .describe(
      'Organizations to which the custom app should be made available. If the request contains any organizations, then the app will be restricted to only these organizations. To support the organization linked to the developer account, the organization ID should be provided explicitly together with other organizations. If no organizations are provided, then the app is only available to the organization linked to the developer account.',
    ),
  'packageName?': type('string').describe(
    'Output only. Package name of the created Android app. Only present in the API response.',
  ),
  'title?': type('string').describe('Title for the Android app.'),
}).describe('This resource represents a custom app.')

export type CustomAppSchema = typeof CustomAppSchema.infer
