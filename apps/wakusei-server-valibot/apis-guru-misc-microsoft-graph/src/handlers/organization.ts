import { os } from '@orpc/server'
import * as v from 'valibot'
import { MicrosoftGraphOrganizationSchema } from '../components'

export const getOrganization = os
  .route({
    method: 'GET',
    path: '/organization',
    tags: ['organization.organization'],
    summary: 'List organization',
    description: 'Retrieve a list of organization objects.',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'id desc',
              'deletedDateTime',
              'deletedDateTime desc',
              'assignedPlans',
              'assignedPlans desc',
              'businessPhones',
              'businessPhones desc',
              'city',
              'city desc',
              'country',
              'country desc',
              'countryLetterCode',
              'countryLetterCode desc',
              'createdDateTime',
              'createdDateTime desc',
              'defaultUsageLocation',
              'defaultUsageLocation desc',
              'displayName',
              'displayName desc',
              'marketingNotificationEmails',
              'marketingNotificationEmails desc',
              'onPremisesLastSyncDateTime',
              'onPremisesLastSyncDateTime desc',
              'onPremisesSyncEnabled',
              'onPremisesSyncEnabled desc',
              'partnerTenantType',
              'partnerTenantType desc',
              'postalCode',
              'postalCode desc',
              'preferredLanguage',
              'preferredLanguage desc',
              'privacyProfile',
              'privacyProfile desc',
              'provisionedPlans',
              'provisionedPlans desc',
              'securityComplianceNotificationMails',
              'securityComplianceNotificationMails desc',
              'securityComplianceNotificationPhones',
              'securityComplianceNotificationPhones desc',
              'state',
              'state desc',
              'street',
              'street desc',
              'technicalNotificationMails',
              'technicalNotificationMails desc',
              'tenantType',
              'tenantType desc',
              'verifiedDomains',
              'verifiedDomains desc',
              'mobileDeviceManagementAuthority',
              'mobileDeviceManagementAuthority desc',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'deletedDateTime',
              'assignedPlans',
              'businessPhones',
              'city',
              'country',
              'countryLetterCode',
              'createdDateTime',
              'defaultUsageLocation',
              'displayName',
              'marketingNotificationEmails',
              'onPremisesLastSyncDateTime',
              'onPremisesSyncEnabled',
              'partnerTenantType',
              'postalCode',
              'preferredLanguage',
              'privacyProfile',
              'provisionedPlans',
              'securityComplianceNotificationMails',
              'securityComplianceNotificationPhones',
              'state',
              'street',
              'technicalNotificationMails',
              'tenantType',
              'verifiedDomains',
              'mobileDeviceManagementAuthority',
              'branding',
              'certificateBasedAuthConfiguration',
              'extensions',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'branding', 'certificateBasedAuthConfiguration', 'extensions'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganization = os
  .route({
    method: 'POST',
    path: '/organization',
    tags: ['organization.organization'],
    summary: 'Add new entity to organization',
    successStatus: 201,
  })
  .input(MicrosoftGraphOrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationCount = os
  .route({ method: 'GET', path: '/organization/$count', summary: 'Get the number of the resource' })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationMicrosoftGraphGetAvailableExtensionProperties = os
  .route({
    method: 'POST',
    path: '/organization/microsoft.graph.getAvailableExtensionProperties',
    tags: ['organization.Actions'],
    summary: 'Invoke action getAvailableExtensionProperties',
    description:
      'Return all directory extension definitions that have been registered in a directory, including through multi-tenant apps. The following entities support extension properties:\n+ user\n+ group\n+ administrativeUnit\n+ application\n+ device\n+ organization',
    successStatus: 201,
  })
  .input(v.object({ isSyncedFromOnPremises: v.optional(v.nullable(v.boolean()), false) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationMicrosoftGraphGetByIds = os
  .route({
    method: 'POST',
    path: '/organization/microsoft.graph.getByIds',
    tags: ['organization.Actions'],
    summary: 'Invoke action getByIds',
    description:
      'Return the directory objects specified in a list of IDs. Some common uses for this function are to:',
    successStatus: 201,
  })
  .input(v.partial(v.object({ ids: v.array(v.string()), types: v.array(v.nullable(v.string())) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationMicrosoftGraphValidateProperties = os
  .route({
    method: 'POST',
    path: '/organization/microsoft.graph.validateProperties',
    tags: ['organization.Actions'],
    summary: 'Invoke action validateProperties',
    description:
      "Validate that a Microsoft 365 group's display name or mail nickname complies with naming policies.  Clients can use this API to determine whether a display name or mail nickname is valid before trying to create a Microsoft 365 group. To validate the properties of an existing group, use the group: validateProperties function. The following policy validations are performed for the display name and mail nickname properties:\n1. Validate the prefix and suffix naming policy\n2. Validate the custom banned words policy\n3. Validate that the mail nickname is unique This API only returns the first validation failure that is encountered. If the properties fail multiple validations, only the first validation failure is returned. However, you can validate both the mail nickname and the display name and receive a collection of validation errors if you are only validating the prefix and suffix naming policy. To learn more about configuring naming policies, see Configure naming policy.",
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.partial(
      v.object({
        displayName: v.nullable(v.string()),
        entityType: v.nullable(v.string()),
        mailNickname: v.nullable(v.string()),
        onBehalfOfUserId: v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
            ),
          ),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationId = os
  .route({
    method: 'GET',
    path: '/organization/{organization-id}',
    tags: ['organization.organization'],
    summary: 'Get organization',
    description:
      'Get the properties and relationships of the currently authenticated organization. Since the **organization** resource supports extensions, you can also use the `GET` operation to get custom properties and extension data in an **organization** instance.',
  })
  .input(
    v.object({
      'organization-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'deletedDateTime',
              'assignedPlans',
              'businessPhones',
              'city',
              'country',
              'countryLetterCode',
              'createdDateTime',
              'defaultUsageLocation',
              'displayName',
              'marketingNotificationEmails',
              'onPremisesLastSyncDateTime',
              'onPremisesSyncEnabled',
              'partnerTenantType',
              'postalCode',
              'preferredLanguage',
              'privacyProfile',
              'provisionedPlans',
              'securityComplianceNotificationMails',
              'securityComplianceNotificationPhones',
              'state',
              'street',
              'technicalNotificationMails',
              'tenantType',
              'verifiedDomains',
              'mobileDeviceManagementAuthority',
              'branding',
              'certificateBasedAuthConfiguration',
              'extensions',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'branding', 'certificateBasedAuthConfiguration', 'extensions'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationOrganizationId = os
  .route({
    method: 'DELETE',
    path: '/organization/{organization-id}',
    tags: ['organization.organization'],
    summary: 'Delete entity from organization',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'organization-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOrganizationOrganizationId = os
  .route({
    method: 'PATCH',
    path: '/organization/{organization-id}',
    tags: ['organization.organization'],
    summary: 'Update organization',
    description:
      'Update the properties of the currently authenticated organization. In this case, `organization` is defined as a collection of exactly one record, and so its **ID** must be specified in the request.  The **ID** is also known as the **tenantId** of the organization.',
  })
  .input(v.object({ 'organization-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdBranding = os
  .route({
    method: 'GET',
    path: '/organization/{organization-id}/branding',
    tags: ['organization.organizationalBranding'],
    summary: 'Get organizationalBranding',
    description:
      'Retrieve the default organizational branding object, if the **Accept-Language** header is set to `0` or `default`. If no default organizational branding object exists, this method returns a `404 Not Found` error. If the **Accept-Language** header is set to an existing locale identified by the value of its **id**, this method retrieves the branding for the specified locale. This method retrieves only non-Stream properties, for example, **usernameHintText** and **signInPageText**. To retrieve Stream types of the default branding, for example, **bannerLogo** and **backgroundImage**, use the GET organizationalBrandingLocalization method.',
  })
  .input(
    v.object({
      'organization-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'backgroundColor',
              'backgroundImage',
              'backgroundImageRelativeUrl',
              'bannerLogo',
              'bannerLogoRelativeUrl',
              'cdnList',
              'signInPageText',
              'squareLogo',
              'squareLogoRelativeUrl',
              'usernameHintText',
              'localizations',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'localizations'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationOrganizationIdBranding = os
  .route({
    method: 'DELETE',
    path: '/organization/{organization-id}/branding',
    tags: ['organization.organizationalBranding'],
    summary: 'Delete organizationalBranding',
    description:
      'Delete the default organizational branding object. To delete the organizationalBranding object, all images (Stream types) must first be removed from the object.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'organization-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOrganizationOrganizationIdBranding = os
  .route({
    method: 'PATCH',
    path: '/organization/{organization-id}/branding',
    tags: ['organization.organizationalBranding'],
    summary: 'Update organizationalBranding',
    description:
      'Update the properties of the default branding object specified by the organizationalBranding resource.',
  })
  .input(v.object({ 'organization-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdBrandingBackgroundImage = os
  .route({
    method: 'GET',
    path: '/organization/{organization-id}/branding/backgroundImage',
    tags: ['organization.organizationalBranding'],
    summary: 'Get backgroundImage for the navigation property branding from organization',
    description:
      'Image that appears as the background of the sign-in page. The allowed types are PNG or JPEG not smaller than 300 KB and not larger than 1920 × 1080 pixels. A smaller image will reduce bandwidth requirements and make the page load faster.',
  })
  .input(v.object({ 'organization-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationOrganizationIdBrandingBackgroundImage = os
  .route({
    method: 'PUT',
    path: '/organization/{organization-id}/branding/backgroundImage',
    tags: ['organization.organizationalBranding'],
    summary: 'Update backgroundImage for the navigation property branding in organization',
    description:
      'Image that appears as the background of the sign-in page. The allowed types are PNG or JPEG not smaller than 300 KB and not larger than 1920 × 1080 pixels. A smaller image will reduce bandwidth requirements and make the page load faster.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'organization-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdBrandingBannerLogo = os
  .route({
    method: 'GET',
    path: '/organization/{organization-id}/branding/bannerLogo',
    tags: ['organization.organizationalBranding'],
    summary: 'Get bannerLogo for the navigation property branding from organization',
    description:
      'A banner version of your company logo that appears on the sign-in page. The allowed types are PNG or JPEG no larger than 36 × 245 pixels. We recommend using a transparent image with no padding around the logo.',
  })
  .input(v.object({ 'organization-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationOrganizationIdBrandingBannerLogo = os
  .route({
    method: 'PUT',
    path: '/organization/{organization-id}/branding/bannerLogo',
    tags: ['organization.organizationalBranding'],
    summary: 'Update bannerLogo for the navigation property branding in organization',
    description:
      'A banner version of your company logo that appears on the sign-in page. The allowed types are PNG or JPEG no larger than 36 × 245 pixels. We recommend using a transparent image with no padding around the logo.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'organization-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdBrandingLocalizations = os
  .route({
    method: 'GET',
    path: '/organization/{organization-id}/branding/localizations',
    tags: ['organization.organizationalBranding'],
    summary: 'List localizations',
    description: 'Retrieve all localization branding objects, including the default branding.',
  })
  .input(
    v.object({
      'organization-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'id desc',
              'backgroundColor',
              'backgroundColor desc',
              'backgroundImage',
              'backgroundImage desc',
              'backgroundImageRelativeUrl',
              'backgroundImageRelativeUrl desc',
              'bannerLogo',
              'bannerLogo desc',
              'bannerLogoRelativeUrl',
              'bannerLogoRelativeUrl desc',
              'cdnList',
              'cdnList desc',
              'signInPageText',
              'signInPageText desc',
              'squareLogo',
              'squareLogo desc',
              'squareLogoRelativeUrl',
              'squareLogoRelativeUrl desc',
              'usernameHintText',
              'usernameHintText desc',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'backgroundColor',
              'backgroundImage',
              'backgroundImageRelativeUrl',
              'bannerLogo',
              'bannerLogoRelativeUrl',
              'cdnList',
              'signInPageText',
              'squareLogo',
              'squareLogoRelativeUrl',
              'usernameHintText',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationOrganizationIdBrandingLocalizations = os
  .route({
    method: 'POST',
    path: '/organization/{organization-id}/branding/localizations',
    tags: ['organization.organizationalBranding'],
    summary: 'Create organizationalBrandingLocalization',
    description:
      "Create a new organizationalBrandingLocalization object. This creates a localized branding and at the same time, the default branding if it doesn't exist. The default branding is created only once. It's loaded when a localized branding isn't configured for the user's browser language. To retrieve the default branding, see Get branding.",
    successStatus: 201,
  })
  .input(v.object({ 'organization-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdBrandingLocalizationsCount = os
  .route({
    method: 'GET',
    path: '/organization/{organization-id}/branding/localizations/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'organization-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdBrandingLocalizationsOrganizationalBrandingLocalizationId =
  os
    .route({
      method: 'GET',
      path: '/organization/{organization-id}/branding/localizations/{organizationalBrandingLocalization-id}',
      tags: ['organization.organizationalBranding'],
      summary: 'Get localizations from organization',
      description: 'Add different branding based on a locale.',
    })
    .input(
      v.object({
        'organization-id': v.string(),
        'organizationalBrandingLocalization-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'id',
                'backgroundColor',
                'backgroundImage',
                'backgroundImageRelativeUrl',
                'bannerLogo',
                'bannerLogoRelativeUrl',
                'cdnList',
                'signInPageText',
                'squareLogo',
                'squareLogoRelativeUrl',
                'usernameHintText',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationOrganizationIdBrandingLocalizationsOrganizationalBrandingLocalizationId =
  os
    .route({
      method: 'DELETE',
      path: '/organization/{organization-id}/branding/localizations/{organizationalBrandingLocalization-id}',
      tags: ['organization.organizationalBranding'],
      summary: 'Delete navigation property localizations for organization',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'organization-id': v.string(),
        'organizationalBrandingLocalization-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOrganizationOrganizationIdBrandingLocalizationsOrganizationalBrandingLocalizationId =
  os
    .route({
      method: 'PATCH',
      path: '/organization/{organization-id}/branding/localizations/{organizationalBrandingLocalization-id}',
      tags: ['organization.organizationalBranding'],
      summary: 'Update the navigation property localizations in organization',
    })
    .input(
      v.object({
        'organization-id': v.string(),
        'organizationalBrandingLocalization-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdBrandingLocalizationsOrganizationalBrandingLocalizationIdBackgroundImage =
  os
    .route({
      method: 'GET',
      path: '/organization/{organization-id}/branding/localizations/{organizationalBrandingLocalization-id}/backgroundImage',
      tags: ['organization.organizationalBranding'],
      summary: 'Get backgroundImage for the navigation property localizations from organization',
      description:
        'Image that appears as the background of the sign-in page. The allowed types are PNG or JPEG not smaller than 300 KB and not larger than 1920 × 1080 pixels. A smaller image will reduce bandwidth requirements and make the page load faster.',
    })
    .input(
      v.object({
        'organization-id': v.string(),
        'organizationalBrandingLocalization-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationOrganizationIdBrandingLocalizationsOrganizationalBrandingLocalizationIdBackgroundImage =
  os
    .route({
      method: 'PUT',
      path: '/organization/{organization-id}/branding/localizations/{organizationalBrandingLocalization-id}/backgroundImage',
      tags: ['organization.organizationalBranding'],
      summary: 'Update backgroundImage for the navigation property localizations in organization',
      description:
        'Image that appears as the background of the sign-in page. The allowed types are PNG or JPEG not smaller than 300 KB and not larger than 1920 × 1080 pixels. A smaller image will reduce bandwidth requirements and make the page load faster.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'organization-id': v.string(),
        'organizationalBrandingLocalization-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdBrandingLocalizationsOrganizationalBrandingLocalizationIdBannerLogo =
  os
    .route({
      method: 'GET',
      path: '/organization/{organization-id}/branding/localizations/{organizationalBrandingLocalization-id}/bannerLogo',
      tags: ['organization.organizationalBranding'],
      summary: 'Get bannerLogo for the navigation property localizations from organization',
      description:
        'A banner version of your company logo that appears on the sign-in page. The allowed types are PNG or JPEG no larger than 36 × 245 pixels. We recommend using a transparent image with no padding around the logo.',
    })
    .input(
      v.object({
        'organization-id': v.string(),
        'organizationalBrandingLocalization-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationOrganizationIdBrandingLocalizationsOrganizationalBrandingLocalizationIdBannerLogo =
  os
    .route({
      method: 'PUT',
      path: '/organization/{organization-id}/branding/localizations/{organizationalBrandingLocalization-id}/bannerLogo',
      tags: ['organization.organizationalBranding'],
      summary: 'Update bannerLogo for the navigation property localizations in organization',
      description:
        'A banner version of your company logo that appears on the sign-in page. The allowed types are PNG or JPEG no larger than 36 × 245 pixels. We recommend using a transparent image with no padding around the logo.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'organization-id': v.string(),
        'organizationalBrandingLocalization-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdBrandingLocalizationsOrganizationalBrandingLocalizationIdSquareLogo =
  os
    .route({
      method: 'GET',
      path: '/organization/{organization-id}/branding/localizations/{organizationalBrandingLocalization-id}/squareLogo',
      tags: ['organization.organizationalBranding'],
      summary: 'Get squareLogo for the navigation property localizations from organization',
      description:
        'A square version of your company logo that appears in Windows 10 out-of-box experiences (OOBE) and when Windows Autopilot is enabled for deployment. Allowed types are PNG or JPEG no larger than 240 x 240 pixels and no more than 10 KB in size. We recommend using a transparent image with no padding around the logo.',
    })
    .input(
      v.object({
        'organization-id': v.string(),
        'organizationalBrandingLocalization-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationOrganizationIdBrandingLocalizationsOrganizationalBrandingLocalizationIdSquareLogo =
  os
    .route({
      method: 'PUT',
      path: '/organization/{organization-id}/branding/localizations/{organizationalBrandingLocalization-id}/squareLogo',
      tags: ['organization.organizationalBranding'],
      summary: 'Update squareLogo for the navigation property localizations in organization',
      description:
        'A square version of your company logo that appears in Windows 10 out-of-box experiences (OOBE) and when Windows Autopilot is enabled for deployment. Allowed types are PNG or JPEG no larger than 240 x 240 pixels and no more than 10 KB in size. We recommend using a transparent image with no padding around the logo.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'organization-id': v.string(),
        'organizationalBrandingLocalization-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdBrandingSquareLogo = os
  .route({
    method: 'GET',
    path: '/organization/{organization-id}/branding/squareLogo',
    tags: ['organization.organizationalBranding'],
    summary: 'Get squareLogo for the navigation property branding from organization',
    description:
      'A square version of your company logo that appears in Windows 10 out-of-box experiences (OOBE) and when Windows Autopilot is enabled for deployment. Allowed types are PNG or JPEG no larger than 240 x 240 pixels and no more than 10 KB in size. We recommend using a transparent image with no padding around the logo.',
  })
  .input(v.object({ 'organization-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationOrganizationIdBrandingSquareLogo = os
  .route({
    method: 'PUT',
    path: '/organization/{organization-id}/branding/squareLogo',
    tags: ['organization.organizationalBranding'],
    summary: 'Update squareLogo for the navigation property branding in organization',
    description:
      'A square version of your company logo that appears in Windows 10 out-of-box experiences (OOBE) and when Windows Autopilot is enabled for deployment. Allowed types are PNG or JPEG no larger than 240 x 240 pixels and no more than 10 KB in size. We recommend using a transparent image with no padding around the logo.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'organization-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdCertificateBasedAuthConfiguration = os
  .route({
    method: 'GET',
    path: '/organization/{organization-id}/certificateBasedAuthConfiguration',
    tags: ['organization.certificateBasedAuthConfiguration'],
    summary: 'List certificateBasedAuthConfigurations',
    description: 'Get a list of certificateBasedAuthConfiguration objects.',
  })
  .input(
    v.object({
      'organization-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist(['id', 'id desc', 'certificateAuthorities', 'certificateAuthorities desc']),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'certificateAuthorities'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdCertificateBasedAuthConfigurationCount = os
  .route({
    method: 'GET',
    path: '/organization/{organization-id}/certificateBasedAuthConfiguration/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'organization-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdCertificateBasedAuthConfigurationCertificateBasedAuthConfigurationId =
  os
    .route({
      method: 'GET',
      path: '/organization/{organization-id}/certificateBasedAuthConfiguration/{certificateBasedAuthConfiguration-id}',
      tags: ['organization.certificateBasedAuthConfiguration'],
      summary: 'Get certificateBasedAuthConfiguration from organization',
      description:
        'Navigation property to manage certificate-based authentication configuration. Only a single instance of certificateBasedAuthConfiguration can be created in the collection.',
    })
    .input(
      v.object({
        'organization-id': v.string(),
        'certificateBasedAuthConfiguration-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'certificateAuthorities'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdExtensions = os
  .route({
    method: 'GET',
    path: '/organization/{organization-id}/extensions',
    tags: ['organization.extension'],
    summary: 'Get extensions from organization',
    description:
      'The collection of open extensions defined for the organization. Read-only. Nullable.',
  })
  .input(
    v.object({
      'organization-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'id desc'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('id')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationOrganizationIdExtensions = os
  .route({
    method: 'POST',
    path: '/organization/{organization-id}/extensions',
    tags: ['organization.extension'],
    summary: 'Create new navigation property to extensions for organization',
    successStatus: 201,
  })
  .input(v.object({ 'organization-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdExtensionsCount = os
  .route({
    method: 'GET',
    path: '/organization/{organization-id}/extensions/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'organization-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrganizationIdExtensionsExtensionId = os
  .route({
    method: 'GET',
    path: '/organization/{organization-id}/extensions/{extension-id}',
    tags: ['organization.extension'],
    summary: 'Get extensions from organization',
    description:
      'The collection of open extensions defined for the organization. Read-only. Nullable.',
  })
  .input(
    v.object({
      'organization-id': v.string(),
      'extension-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('id')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationOrganizationIdExtensionsExtensionId = os
  .route({
    method: 'DELETE',
    path: '/organization/{organization-id}/extensions/{extension-id}',
    tags: ['organization.extension'],
    summary: 'Delete navigation property extensions for organization',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'organization-id': v.string(), 'extension-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOrganizationOrganizationIdExtensionsExtensionId = os
  .route({
    method: 'PATCH',
    path: '/organization/{organization-id}/extensions/{extension-id}',
    tags: ['organization.extension'],
    summary: 'Update the navigation property extensions in organization',
  })
  .input(v.object({ 'organization-id': v.string(), 'extension-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationOrganizationIdMicrosoftGraphCheckMemberGroups = os
  .route({
    method: 'POST',
    path: '/organization/{organization-id}/microsoft.graph.checkMemberGroups',
    tags: ['organization.Actions'],
    summary: 'Invoke action checkMemberGroups',
    description:
      'Check for membership in a specified list of group IDs, and return from that list those groups (identified by IDs) of which the specified user, group, service principal, organizational contact, device, or directory object is a member. This function is transitive. You can check up to a maximum of 20 groups per request. This function supports all groups provisioned in Azure AD. Because Microsoft 365 groups cannot contain other groups, membership in a Microsoft 365 group is always direct.',
    successStatus: 201,
  })
  .input(v.object({ 'organization-id': v.string(), groupIds: v.optional(v.array(v.string())) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationOrganizationIdMicrosoftGraphCheckMemberObjects = os
  .route({
    method: 'POST',
    path: '/organization/{organization-id}/microsoft.graph.checkMemberObjects',
    tags: ['organization.Actions'],
    summary: 'Invoke action checkMemberObjects',
    successStatus: 201,
  })
  .input(v.object({ 'organization-id': v.string(), ids: v.optional(v.array(v.string())) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationOrganizationIdMicrosoftGraphGetMemberGroups = os
  .route({
    method: 'POST',
    path: '/organization/{organization-id}/microsoft.graph.getMemberGroups',
    tags: ['organization.Actions'],
    summary: 'Invoke action getMemberGroups',
    description:
      'Return all the group IDs for the groups that the specified user, group, service principal, organizational contact, device, or directory object is a member of. This function is transitive.',
    successStatus: 201,
  })
  .input(
    v.object({
      'organization-id': v.string(),
      securityEnabledOnly: v.optional(v.optional(v.nullable(v.boolean()), false)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationOrganizationIdMicrosoftGraphGetMemberObjects = os
  .route({
    method: 'POST',
    path: '/organization/{organization-id}/microsoft.graph.getMemberObjects',
    tags: ['organization.Actions'],
    summary: 'Invoke action getMemberObjects',
    description:
      'Return all IDs for the groups, administrative units, and directory roles that a user, group, service principal, organizational contact, device, or directory object is a member of. This function is transitive. **Note:** Only users and role-enabled groups can be members of directory roles.',
    successStatus: 201,
  })
  .input(
    v.object({
      'organization-id': v.string(),
      securityEnabledOnly: v.optional(v.optional(v.nullable(v.boolean()), false)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationOrganizationIdMicrosoftGraphRestore = os
  .route({
    method: 'POST',
    path: '/organization/{organization-id}/microsoft.graph.restore',
    tags: ['organization.Actions'],
    summary: 'Invoke action restore',
    description:
      'Restore a recently deleted application, group, servicePrincipal, administrative unit, or user object from deleted items. If an item was accidentally deleted, you can fully restore the item. This is not applicable to security groups, which are deleted permanently. A recently deleted item will remain available for up to 30 days. After 30 days, the item is permanently deleted.',
    successStatus: 201,
  })
  .input(v.object({ 'organization-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationOrganizationIdMicrosoftGraphSetMobileDeviceManagementAuthority = os
  .route({
    method: 'POST',
    path: '/organization/{organization-id}/microsoft.graph.setMobileDeviceManagementAuthority',
    tags: ['organization.Actions'],
    summary: 'Invoke action setMobileDeviceManagementAuthority',
    description: 'Set mobile device management authority',
    successStatus: 201,
  })
  .input(v.object({ 'organization-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
