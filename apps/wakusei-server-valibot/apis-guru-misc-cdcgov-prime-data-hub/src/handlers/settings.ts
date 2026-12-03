import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CustomConfigurationSchema,
  OrganizationSchema,
  ReceiverSchema,
  RedoxConfigurationSchema,
  SenderSchema,
  SettingMetadataSchema,
  StandardHL7ConfigurationSchema,
} from '../components'

export const getSettingsOrganizations = os
  .route({
    method: 'GET',
    path: '/settings/organizations',
    description: 'The settings for all organizations of the system. Must have admin access.',
  })
  .output(v.array(OrganizationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsOrganizationsOrganizationName = os
  .route({
    method: 'GET',
    path: '/settings/organizations/{organizationName}',
    description: 'A single organization settings',
  })
  .input(v.object({ organizationName: v.string() }))
  .output(OrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSettingsOrganizationsOrganizationName = os
  .route({
    method: 'PUT',
    path: '/settings/organizations/{organizationName}',
    description: 'Create or update the direct settings associated with an organization',
    successDescription: 'OK, the organization setting was updated',
  })
  .input(
    v.object({
      organizationName: v.string(),
      countyName: v.optional(
        v.pipe(
          v.string(),
          v.description('the county name (must match FIPS name)'),
          v.metadata({ examples: ['Pima'] }),
        ),
      ),
      description: v.pipe(
        v.string(),
        v.description('the displayable description of the organization'),
        v.metadata({ examples: ['Arizona PHD'] }),
      ),
      jurisdiction: v.picklist(['National', 'State', 'County']),
      meta: v.optional(SettingMetadataSchema),
      name: v.pipe(
        v.string(),
        v.description('the unique id for the organization'),
        v.metadata({ examples: ['az-phd'] }),
      ),
      stateCode: v.optional(
        v.pipe(
          v.string(),
          v.description('the two letter code for the organization'),
          v.metadata({ examples: ['AZ'] }),
        ),
      ),
    }),
  )
  .output(OrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSettingsOrganizationsOrganizationName = os
  .route({
    method: 'DELETE',
    path: '/settings/organizations/{organizationName}',
    description: 'Delete an organization (and the associated receivers and senders)',
    successDescription: 'OK, the organization setting was deleted',
  })
  .input(v.object({ organizationName: v.string() }))
  .output(OrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsOrganizationsOrganizationNameReceivers = os
  .route({
    method: 'GET',
    path: '/settings/organizations/{organizationName}/receivers',
    description: 'A list of receivers and their current settings',
  })
  .input(v.object({ organizationName: v.string() }))
  .output(v.array(ReceiverSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsOrganizationsOrganizationNameReceiversReceiverName = os
  .route({
    method: 'GET',
    path: '/settings/organizations/{organizationName}/receivers/{receiverName}',
    description: 'The settings of a single of receiver',
  })
  .input(v.object({ organizationName: v.string(), receiverName: v.string() }))
  .output(ReceiverSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSettingsOrganizationsOrganizationNameReceiversReceiverName = os
  .route({
    method: 'PUT',
    path: '/settings/organizations/{organizationName}/receivers/{receiverName}',
    description: 'Update a single reciever',
    successDescription: 'OK, the receiver setting was updated',
  })
  .input(
    v.object({
      organizationName: v.string(),
      receiverName: v.string(),
      description: v.pipe(
        v.string(),
        v.description('Display ready description of the receiver'),
        v.metadata({ examples: ['Arizona PHD ELR feed'] }),
      ),
      jurisdictionalFilters: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.object({
                doesNotMatch: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description('Ensure that the result does not match'),
                ),
                matchFields: v.optional(
                  v.pipe(
                    v.picklist([
                      'FACILITY_OR_PATIENT_ADDRESS',
                      'FACILITY_ADDRESS',
                      'FACILITY_NAME',
                      'ABNORMAL_VALUE',
                    ]),
                    v.description('What fields to match in the filter'),
                  ),
                ),
                matchValues: v.optional(
                  v.pipe(v.array(v.string()), v.description('What is the value to match against')),
                ),
              }),
              v.description('A single filter'),
            ),
          ),
          v.description('What items to include in the report.'),
        ),
      ),
      meta: v.optional(SettingMetadataSchema),
      name: v.pipe(
        v.string(),
        v.description(
          'The unique name for the receiver. Should include the organization name as a prefix.',
        ),
        v.metadata({ examples: ['az-phd.elr'] }),
      ),
      timing: v.pipe(
        v.object({
          dailyAt: v.optional(
            v.pipe(v.number(), v.description('The UTC hour to send a daily batch')),
          ),
          frequency: v.pipe(
            v.picklist(['REAL_TIME', 'HOURLY', 'DAILY']),
            v.description('How often send a report'),
          ),
        }),
        v.description('When the report is sent if not immediately'),
      ),
      topic: v.pipe(
        v.string(),
        v.description('The topic of for this receiver. Must match the supported topics.'),
        v.metadata({ examples: ['covid-19'] }),
      ),
      translations: v.optional(
        v.pipe(
          v.array(
            v.union([
              CustomConfigurationSchema,
              StandardHL7ConfigurationSchema,
              RedoxConfigurationSchema,
            ]),
          ),
          v.description(
            'How the report is translated from the sender. A report can be sent in multiple ways.',
          ),
        ),
      ),
    }),
  )
  .output(ReceiverSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSettingsOrganizationsOrganizationNameReceiversReceiverName = os
  .route({
    method: 'DELETE',
    path: '/settings/organizations/{organizationName}/receivers/{receiverName}',
    description: 'Delete a receiver',
    successDescription: 'OK, the receiver was deleted',
  })
  .input(v.object({ organizationName: v.string(), receiverName: v.string() }))
  .output(ReceiverSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsOrganizationsOrganizationNameSenders = os
  .route({
    method: 'GET',
    path: '/settings/organizations/{organizationName}/senders',
    description: 'A list of senders',
  })
  .input(v.object({ organizationName: v.string() }))
  .output(v.array(SenderSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsOrganizationsOrganizationNameSendersSenderName = os
  .route({
    method: 'GET',
    path: '/settings/organizations/{organizationName}/senders/{senderName}',
    description: 'The settings of a single of sender',
  })
  .input(v.object({ organizationName: v.string(), senderName: v.string() }))
  .output(SenderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSettingsOrganizationsOrganizationNameSendersSenderName = os
  .route({
    method: 'PUT',
    path: '/settings/organizations/{organizationName}/senders/{senderName}',
    description: 'Update a single sender',
  })
  .input(
    v.object({
      organizationName: v.string(),
      senderName: v.string(),
      description: v.pipe(v.string(), v.description('Display ready description of the sender')),
      format: v.pipe(v.literal('CSV'), v.description('the payload format')),
      meta: v.optional(SettingMetadataSchema),
      name: v.pipe(
        v.string(),
        v.description('Unique name for the senders, includes the orgninzation name'),
        v.metadata({ examples: ['simple_report.default'] }),
      ),
      schema: v.pipe(
        v.string(),
        v.description('the schema name for this sender'),
        v.metadata({ examples: ['az-phd-covid-19'] }),
      ),
      topic: v.pipe(
        v.string(),
        v.description('Topic of for this sender. Must match the supported topics.'),
        v.metadata({ examples: ['covid-19'] }),
      ),
    }),
  )
  .output(v.array(SenderSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSettingsOrganizationsOrganizationNameSendersSenderName = os
  .route({
    method: 'DELETE',
    path: '/settings/organizations/{organizationName}/senders/{senderName}',
    description: 'Delete a sender',
    successDescription: 'OK, the sender was deleted',
  })
  .input(v.object({ organizationName: v.string(), senderName: v.string() }))
  .output(SenderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
