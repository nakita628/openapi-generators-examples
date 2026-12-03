import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PostureIntegrationSchema } from '../components'

const t = initTRPC.create()

export const postureRouter = t.router({
  getPostureIntegrationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['p56wQiqrn7mfDEVEL'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PostureIntegrationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePostureIntegrationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['p56wQiqrn7mfDEVEL'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPostureIntegrationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['p56wQiqrn7mfDEVEL'] }),
          provider: Schema.optionalKey(
            Schema.Literals([
              'falcon',
              'intune',
              'jamfpro',
              'kandji',
              'kolide',
              'sentinelone',
            ]).annotate({
              description:
                'The device posture provider.\n\nRequired on POST requests, ignored on PATCH requests.\n',
              jsonSchemaExamples: ['falcon'],
            }),
          ),
          cloudId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Identifies which of the provider's clouds to integrate with.\n\n- For CrowdStrike Falcon, it will be one of `us-1`, `us-2`, `eu-1` or `us-gov`.\n- For Microsoft Intune, it will be one of `global` or `us-gov`. \n- For Jamf Pro, Kandji and Sentinel One, it is the FQDN of your subdomain, for example `mydomain.sentinelone.net`.\n- For Kolide, this is left blank.\n",
              jsonSchemaExamples: ['us-1'],
            }),
          ),
          clientId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Unique identifier for your client.\n\n- For Microsoft Intune, it will be your application's UUID.\n- For CrowdStrike Falcon and Jamf Pro, it will be your client id.\n- For Kandji, Kolide and Sentinel One, this is left blank.\n",
              jsonSchemaExamples: ['us-1'],
            }),
          ),
          tenantId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The Microsoft Intune directory (tenant) ID. For other providers, this is left blank.',
              jsonSchemaExamples: ['d1ae389b-5207-43a2-afca-2de6b03ac7e3'],
            }),
          ),
          clientSecret: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The secret (auth key, token, etc.) used to authenticate with the provider.\n\nRequired when creating a new integration, may be omitted when updating an existing integration, in which case we retain the existing password.\n',
              jsonSchemaExamples: ['as32598d#@%asdf'],
              writeOnly: true,
            }),
          ),
          configUpdated: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Timestamp of the last time this configuration was updated, in RFC 3339 format.',
              jsonSchemaExamples: ['2024-06-18T13:43:43.239839Z'],
              readOnly: true,
            }),
          ),
          status: Schema.optionalKey(
            Schema.Struct({
              lastSync: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Timestamp of the last synchronization with the device posture provider, in RFC 3339 format.',
                  jsonSchemaExamples: ['2024-06-18T08:44:33.872282-05:00'],
                }),
              ),
              error: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'If the last synchronization failed, this shows the error message associated with the failed synchronization.',
                  jsonSchemaExamples: [
                    "Invalid Tenant ID.\nMicrosoft error: AADSTS90002: Tenant 'd1ae389b-5207-43a2-afca-2de6b03ac7e3' not found. Check to make sure you have the correct tenant ID and are signing into the correct cloud. Check with your subscription administrator, this may happen if there are no active subscriptions for the tenant. Trace ID: f6237360-98a2-4889-913b-e3d80aba7d00 Correlation ID: a2024a6e-7757-4406-8a8d-1b6ac2e03ad5 Timestamp: 2024-06-18 13:44:33Z",
                  ],
                }),
              ),
              providerHostCount: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The number of devices known to the provider.',
                  jsonSchemaExamples: [98],
                }),
              ),
              matchedCount: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The number of Tailscale nodes that were matched with provider.',
                  jsonSchemaExamples: [11],
                }),
              ),
              possibleMatchedCount: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The number of Tailscale nodes with identifiers for matching.',
                  jsonSchemaExamples: [16],
                }),
              ),
            }).annotate({
              description: 'Most recent status for this integration.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PostureIntegrationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
