import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  LicenseGetLicenseInformationSchema,
  LicensePostAcknowledgementSchema,
  LicenseTypesLicenseSchema,
  LicenseTypesLicenseStatusSchema,
  LicenseTypesLicenseTypeSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
} from '../components'

export const getLicense = os
  .route({
    method: 'GET',
    path: '/_license',
    tags: ['license'],
    summary: 'Get license information',
    description:
      'Get information about your Elastic license including its type, its status, when it was issued, and when it expires.\n\n>info\n> If the master node is generating a new cluster state, the get license API may return a `404 Not Found` response.\n> If you receive an unexpected 404 response after cluster startup, wait a short period and retry the request.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
  })
  .input(
    v.object({
      accept_enterprise: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      local: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
    }),
  )
  .output(v.object({ license: LicenseGetLicenseInformationSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLicense = os
  .route({
    method: 'POST',
    path: '/_license',
    tags: ['license'],
    summary: 'Update the license',
    description:
      'You can update your license at runtime without shutting down your nodes.\nLicense updates take effect immediately.\nIf the license you are installing does not support all of the features that were available with your previous license, however, you are notified in the response.\nYou must then re-submit the API request with the acknowledge parameter set to true.\n\nNOTE: If Elasticsearch security features are enabled and you are installing a gold or higher license, you must enable TLS on the transport networking layer before you install the license.\nIf the operator privileges feature is enabled, only operator users can use this API.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
  })
  .input(
    v.object({
      acknowledge: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      license: v.optional(LicenseTypesLicenseSchema),
      licenses: v.optional(
        v.pipe(
          v.array(LicenseTypesLicenseSchema),
          v.description(
            'A sequence of one or more JSON documents containing the license information.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      acknowledge: v.optional(LicensePostAcknowledgementSchema),
      acknowledged: v.boolean(),
      license_status: LicenseTypesLicenseStatusSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLicense = os
  .route({
    method: 'PUT',
    path: '/_license',
    tags: ['license'],
    summary: 'Update the license',
    description:
      'You can update your license at runtime without shutting down your nodes.\nLicense updates take effect immediately.\nIf the license you are installing does not support all of the features that were available with your previous license, however, you are notified in the response.\nYou must then re-submit the API request with the acknowledge parameter set to true.\n\nNOTE: If Elasticsearch security features are enabled and you are installing a gold or higher license, you must enable TLS on the transport networking layer before you install the license.\nIf the operator privileges feature is enabled, only operator users can use this API.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
  })
  .input(
    v.object({
      acknowledge: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      license: v.optional(LicenseTypesLicenseSchema),
      licenses: v.optional(
        v.pipe(
          v.array(LicenseTypesLicenseSchema),
          v.description(
            'A sequence of one or more JSON documents containing the license information.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      acknowledge: v.optional(LicensePostAcknowledgementSchema),
      acknowledged: v.boolean(),
      license_status: LicenseTypesLicenseStatusSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLicense = os
  .route({
    method: 'DELETE',
    path: '/_license',
    tags: ['license'],
    summary: 'Delete the license',
    description:
      'When the license expires, your subscription level reverts to Basic.\n\nIf the operator privileges feature is enabled, only operator users can use this API.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
  })
  .input(
    v.object({
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLicenseBasicStatus = os
  .route({
    method: 'GET',
    path: '/_license/basic_status',
    tags: ['license'],
    summary: 'Get the basic license status',
    description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
  })
  .output(v.object({ eligible_to_start_basic: v.boolean() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLicenseTrialStatus = os
  .route({
    method: 'GET',
    path: '/_license/trial_status',
    tags: ['license'],
    summary: 'Get the trial status',
    description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
  })
  .output(v.object({ eligible_to_start_trial: v.boolean() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLicenseStartBasic = os
  .route({
    method: 'POST',
    path: '/_license/start_basic',
    tags: ['license'],
    summary: 'Start a basic license',
    description:
      'Start an indefinite basic license, which gives access to all the basic features.\n\nNOTE: In order to start a basic license, you must not currently have a basic license.\n\nIf the basic license does not support all of the features that are available with your current license, however, you are notified in the response.\nYou must then re-submit the API request with the `acknowledge` parameter set to `true`.\n\nTo check the status of your basic license, use the get basic license API.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
  })
  .input(
    v.object({
      acknowledge: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(
    v.object({
      acknowledged: v.boolean(),
      basic_was_started: v.boolean(),
      error_message: v.optional(v.string()),
      type: v.optional(LicenseTypesLicenseTypeSchema),
      acknowledge: v.optional(v.record(v.string(), v.union([v.string(), v.array(v.string())]))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLicenseStartTrial = os
  .route({
    method: 'POST',
    path: '/_license/start_trial',
    tags: ['license'],
    summary: 'Start a trial',
    description:
      'Start a 30-day trial, which gives access to all subscription features.\n\nNOTE: You are allowed to start a trial only if your cluster has not already activated a trial for the current major product version.\nFor example, if you have already activated a trial for v8.0, you cannot start a new trial until v9.0. You can, however, request an extended trial at https://www.elastic.co/trialextension.\n\nTo check the status of your trial, use the get trial status API.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
  })
  .input(
    v.object({
      acknowledge: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      type: v.optional(v.optional(v.string(), 'trial')),
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(
    v.object({
      acknowledged: v.boolean(),
      error_message: v.optional(v.string()),
      trial_was_started: v.boolean(),
      type: v.optional(LicenseTypesLicenseTypeSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
