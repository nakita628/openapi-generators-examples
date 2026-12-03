import * as v from 'valibot'

export const OrganizationSchema = v.pipe(
  v.partial(
    v.object({
      organizationId: v.pipe(v.string(), v.description('Required. ID of the organization.')),
      organizationName: v.pipe(
        v.string(),
        v.description(
          'Optional. A human-readable name of the organization, to help recognize the organization.',
        ),
      ),
    }),
  ),
  v.description('Represents an organization that can access a custom app.'),
)

export type OrganizationSchema = v.InferOutput<typeof OrganizationSchema>

export const CustomAppSchema = v.pipe(
  v.partial(
    v.object({
      languageCode: v.pipe(v.string(), v.description('Default listing language in BCP 47 format.')),
      organizations: v.pipe(
        v.array(OrganizationSchema),
        v.description(
          'Organizations to which the custom app should be made available. If the request contains any organizations, then the app will be restricted to only these organizations. To support the organization linked to the developer account, the organization ID should be provided explicitly together with other organizations. If no organizations are provided, then the app is only available to the organization linked to the developer account.',
        ),
      ),
      packageName: v.pipe(
        v.string(),
        v.description(
          'Output only. Package name of the created Android app. Only present in the API response.',
        ),
        v.metadata({ readOnly: true }),
      ),
      title: v.pipe(v.string(), v.description('Title for the Android app.')),
    }),
  ),
  v.description('This resource represents a custom app.'),
)

export type CustomAppSchema = v.InferOutput<typeof CustomAppSchema>
