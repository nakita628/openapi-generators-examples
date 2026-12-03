import * as z from 'zod'

export const OrganizationSchema = z
  .object({
    organizationId: z
      .string()
      .meta({ description: 'Required. ID of the organization.' })
      .exactOptional(),
    organizationName: z
      .string()
      .meta({
        description:
          'Optional. A human-readable name of the organization, to help recognize the organization.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents an organization that can access a custom app.' })

export type OrganizationSchema = z.infer<typeof OrganizationSchema>

export const CustomAppSchema = z
  .object({
    languageCode: z
      .string()
      .meta({ description: 'Default listing language in BCP 47 format.' })
      .exactOptional(),
    organizations: z
      .array(OrganizationSchema)
      .meta({
        description:
          'Organizations to which the custom app should be made available. If the request contains any organizations, then the app will be restricted to only these organizations. To support the organization linked to the developer account, the organization ID should be provided explicitly together with other organizations. If no organizations are provided, then the app is only available to the organization linked to the developer account.',
      })
      .exactOptional(),
    packageName: z
      .string()
      .meta({
        description:
          'Output only. Package name of the created Android app. Only present in the API response.',
        readOnly: true,
      })
      .exactOptional(),
    title: z.string().meta({ description: 'Title for the Android app.' }).exactOptional(),
  })
  .meta({ description: 'This resource represents a custom app.' })

export type CustomAppSchema = z.infer<typeof CustomAppSchema>
