import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ id: type('string') }))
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
  .input(type({ id: type('string') }))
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
    type({
      id: type('string'),
      'provider?': type(
        "'falcon' | 'intune' | 'jamfpro' | 'kandji' | 'kolide' | 'sentinelone'",
      ).describe(
        'The device posture provider.\n\nRequired on POST requests, ignored on PATCH requests.\n',
      ),
      'cloudId?': type('string').describe(
        "Identifies which of the provider's clouds to integrate with.\n\n- For CrowdStrike Falcon, it will be one of `us-1`, `us-2`, `eu-1` or `us-gov`.\n- For Microsoft Intune, it will be one of `global` or `us-gov`. \n- For Jamf Pro, Kandji and Sentinel One, it is the FQDN of your subdomain, for example `mydomain.sentinelone.net`.\n- For Kolide, this is left blank.\n",
      ),
      'clientId?': type('string').describe(
        "Unique identifier for your client.\n\n- For Microsoft Intune, it will be your application's UUID.\n- For CrowdStrike Falcon and Jamf Pro, it will be your client id.\n- For Kandji, Kolide and Sentinel One, this is left blank.\n",
      ),
      'tenantId?': type('string').describe(
        'The Microsoft Intune directory (tenant) ID. For other providers, this is left blank.',
      ),
      'clientSecret?': type('string').describe(
        'The secret (auth key, token, etc.) used to authenticate with the provider.\n\nRequired when creating a new integration, may be omitted when updating an existing integration, in which case we retain the existing password.\n',
      ),
      'configUpdated?': type('string').describe(
        'Timestamp of the last time this configuration was updated, in RFC 3339 format.',
      ),
      'status?': type({
        'lastSync?': type('string').describe(
          'Timestamp of the last synchronization with the device posture provider, in RFC 3339 format.',
        ),
        'error?': type('string').describe(
          'If the last synchronization failed, this shows the error message associated with the failed synchronization.',
        ),
        'providerHostCount?': type('number.integer').describe(
          'The number of devices known to the provider.',
        ),
        'matchedCount?': type('number.integer').describe(
          'The number of Tailscale nodes that were matched with provider.',
        ),
        'possibleMatchedCount?': type('number.integer').describe(
          'The number of Tailscale nodes with identifiers for matching.',
        ),
      }).describe('Most recent status for this integration.'),
    }),
  )
  .output(PostureIntegrationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
