import { os } from '@orpc/server'
import * as z from 'zod'
import { PostureIntegrationSchema } from '../components'

export const getPostureIntegrationsId = os
  .route({
    method: 'GET',
    path: '/posture/integrations/{id}',
    tags: ['DevicePosture'],
    summary: 'Get a posture integration',
    description:
      'Gets the posture integration identified by `{id}`.\n\nOAuth Scope: `feature_settings:read`.\n',
    successDescription: 'Successful operation.',
  })
  .input(z.object({ id: z.string().meta({ examples: ['p56wQiqrn7mfDEVEL'] }) }))
  .output(PostureIntegrationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePostureIntegrationsId = os
  .route({
    method: 'DELETE',
    path: '/posture/integrations/{id}',
    tags: ['DevicePosture'],
    summary: 'Delete a posture integration',
    description: 'Delete a specific posture integration.\n\nOAuth Scope: `feature_settings`.\n',
    successDescription: 'Successful operation.',
  })
  .input(z.object({ id: z.string().meta({ examples: ['p56wQiqrn7mfDEVEL'] }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPostureIntegrationsId = os
  .route({
    method: 'PATCH',
    path: '/posture/integrations/{id}',
    tags: ['DevicePosture'],
    summary: 'Update a posture integration',
    description:
      'Updates the posture integration identified by `{id}`. You may omit the `clientSecret` from your request to retain the previously configured `clientSecret`.\n\nOAuth Scope: `feature_settings`.\n',
    successDescription: 'Successful operation.',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['p56wQiqrn7mfDEVEL'] }),
      provider: z
        .enum(['falcon', 'intune', 'jamfpro', 'kandji', 'kolide', 'sentinelone'])
        .meta({
          description:
            'The device posture provider.\n\nRequired on POST requests, ignored on PATCH requests.\n',
          examples: ['falcon'],
        })
        .exactOptional(),
      cloudId: z
        .string()
        .meta({
          description:
            "Identifies which of the provider's clouds to integrate with.\n\n- For CrowdStrike Falcon, it will be one of `us-1`, `us-2`, `eu-1` or `us-gov`.\n- For Microsoft Intune, it will be one of `global` or `us-gov`. \n- For Jamf Pro, Kandji and Sentinel One, it is the FQDN of your subdomain, for example `mydomain.sentinelone.net`.\n- For Kolide, this is left blank.\n",
          examples: ['us-1'],
        })
        .exactOptional(),
      clientId: z
        .string()
        .meta({
          description:
            "Unique identifier for your client.\n\n- For Microsoft Intune, it will be your application's UUID.\n- For CrowdStrike Falcon and Jamf Pro, it will be your client id.\n- For Kandji, Kolide and Sentinel One, this is left blank.\n",
          examples: ['us-1'],
        })
        .exactOptional(),
      tenantId: z
        .string()
        .meta({
          description:
            'The Microsoft Intune directory (tenant) ID. For other providers, this is left blank.',
          examples: ['d1ae389b-5207-43a2-afca-2de6b03ac7e3'],
        })
        .exactOptional(),
      clientSecret: z
        .string()
        .meta({
          description:
            'The secret (auth key, token, etc.) used to authenticate with the provider.\n\nRequired when creating a new integration, may be omitted when updating an existing integration, in which case we retain the existing password.\n',
          examples: ['as32598d#@%asdf'],
          writeOnly: true,
        })
        .exactOptional(),
      configUpdated: z
        .string()
        .meta({
          description:
            'Timestamp of the last time this configuration was updated, in RFC 3339 format.',
          examples: ['2024-06-18T13:43:43.239839Z'],
          readOnly: true,
        })
        .exactOptional(),
      status: z
        .object({
          lastSync: z
            .string()
            .meta({
              description:
                'Timestamp of the last synchronization with the device posture provider, in RFC 3339 format.',
              examples: ['2024-06-18T08:44:33.872282-05:00'],
            })
            .exactOptional(),
          error: z
            .string()
            .meta({
              description:
                'If the last synchronization failed, this shows the error message associated with the failed synchronization.',
              examples: [
                "Invalid Tenant ID.\nMicrosoft error: AADSTS90002: Tenant 'd1ae389b-5207-43a2-afca-2de6b03ac7e3' not found. Check to make sure you have the correct tenant ID and are signing into the correct cloud. Check with your subscription administrator, this may happen if there are no active subscriptions for the tenant. Trace ID: f6237360-98a2-4889-913b-e3d80aba7d00 Correlation ID: a2024a6e-7757-4406-8a8d-1b6ac2e03ad5 Timestamp: 2024-06-18 13:44:33Z",
              ],
            })
            .exactOptional(),
          providerHostCount: z
            .int()
            .meta({ description: 'The number of devices known to the provider.', examples: [98] })
            .exactOptional(),
          matchedCount: z
            .int()
            .meta({
              description: 'The number of Tailscale nodes that were matched with provider.',
              examples: [11],
            })
            .exactOptional(),
          possibleMatchedCount: z
            .int()
            .meta({
              description: 'The number of Tailscale nodes with identifiers for matching.',
              examples: [16],
            })
            .exactOptional(),
        })
        .meta({ description: 'Most recent status for this integration.', readOnly: true })
        .exactOptional(),
    }),
  )
  .output(PostureIntegrationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
