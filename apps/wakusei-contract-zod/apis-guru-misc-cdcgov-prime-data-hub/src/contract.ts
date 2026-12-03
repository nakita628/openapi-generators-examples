import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  CustomConfigurationSchema,
  OrganizationSchema,
  ReceiverSchema,
  RedoxConfigurationSchema,
  ReportSchema,
  SenderSchema,
  SettingMetadataSchema,
  StandardHL7ConfigurationSchema,
} from './components'

export const contract = {
  postReports: oc
    .route({ method: 'POST', path: '/reports', summary: 'Post a report to the data hub' })
    .input(
      z.object({
        client: z.string(),
        option: z
          .enum([
            'ValidatePayload',
            'CheckConnections',
            'SendImmediately',
            'SkipSend',
            'SkipInvalidItems',
          ])
          .exactOptional(),
        default: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        routeTo: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    )
    .output(ReportSchema),
  getSettingsOrganizations: oc
    .route({
      method: 'GET',
      path: '/settings/organizations',
      description: 'The settings for all organizations of the system. Must have admin access.',
    })
    .output(z.array(OrganizationSchema)),
  getSettingsOrganizationsOrganizationName: oc
    .route({
      method: 'GET',
      path: '/settings/organizations/{organizationName}',
      description: 'A single organization settings',
    })
    .input(z.object({ organizationName: z.string() }))
    .output(OrganizationSchema),
  putSettingsOrganizationsOrganizationName: oc
    .route({
      method: 'PUT',
      path: '/settings/organizations/{organizationName}',
      description: 'Create or update the direct settings associated with an organization',
      successDescription: 'OK, the organization setting was updated',
    })
    .input(
      z.object({
        organizationName: z.string(),
        countyName: z
          .string()
          .meta({ description: 'the county name (must match FIPS name)', examples: ['Pima'] })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'the displayable description of the organization',
            examples: ['Arizona PHD'],
          }),
        jurisdiction: z.enum(['National', 'State', 'County']),
        meta: SettingMetadataSchema.exactOptional(),
        name: z
          .string()
          .meta({ description: 'the unique id for the organization', examples: ['az-phd'] }),
        stateCode: z
          .string()
          .meta({ description: 'the two letter code for the organization', examples: ['AZ'] })
          .exactOptional(),
      }),
    )
    .output(OrganizationSchema),
  deleteSettingsOrganizationsOrganizationName: oc
    .route({
      method: 'DELETE',
      path: '/settings/organizations/{organizationName}',
      description: 'Delete an organization (and the associated receivers and senders)',
      successDescription: 'OK, the organization setting was deleted',
    })
    .input(z.object({ organizationName: z.string() }))
    .output(OrganizationSchema),
  getSettingsOrganizationsOrganizationNameReceivers: oc
    .route({
      method: 'GET',
      path: '/settings/organizations/{organizationName}/receivers',
      description: 'A list of receivers and their current settings',
    })
    .input(z.object({ organizationName: z.string() }))
    .output(z.array(ReceiverSchema)),
  getSettingsOrganizationsOrganizationNameReceiversReceiverName: oc
    .route({
      method: 'GET',
      path: '/settings/organizations/{organizationName}/receivers/{receiverName}',
      description: 'The settings of a single of receiver',
    })
    .input(z.object({ organizationName: z.string(), receiverName: z.string() }))
    .output(ReceiverSchema),
  putSettingsOrganizationsOrganizationNameReceiversReceiverName: oc
    .route({
      method: 'PUT',
      path: '/settings/organizations/{organizationName}/receivers/{receiverName}',
      description: 'Update a single reciever',
      successDescription: 'OK, the receiver setting was updated',
    })
    .input(
      z.object({
        organizationName: z.string(),
        receiverName: z.string(),
        description: z
          .string()
          .meta({
            description: 'Display ready description of the receiver',
            examples: ['Arizona PHD ELR feed'],
          }),
        jurisdictionalFilters: z
          .array(
            z
              .object({
                doesNotMatch: z
                  .boolean()
                  .default(false)
                  .meta({ description: 'Ensure that the result does not match' })
                  .exactOptional(),
                matchFields: z
                  .enum([
                    'FACILITY_OR_PATIENT_ADDRESS',
                    'FACILITY_ADDRESS',
                    'FACILITY_NAME',
                    'ABNORMAL_VALUE',
                  ])
                  .meta({ description: 'What fields to match in the filter' })
                  .exactOptional(),
                matchValues: z
                  .array(z.string())
                  .meta({ description: 'What is the value to match against' })
                  .exactOptional(),
              })
              .meta({ description: 'A single filter' }),
          )
          .meta({ description: 'What items to include in the report.' })
          .exactOptional(),
        meta: SettingMetadataSchema.exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The unique name for the receiver. Should include the organization name as a prefix.',
            examples: ['az-phd.elr'],
          }),
        timing: z
          .object({
            dailyAt: z
              .number()
              .meta({ description: 'The UTC hour to send a daily batch' })
              .exactOptional(),
            frequency: z
              .enum(['REAL_TIME', 'HOURLY', 'DAILY'])
              .meta({ description: 'How often send a report' }),
          })
          .meta({ description: 'When the report is sent if not immediately' }),
        topic: z
          .string()
          .meta({
            description: 'The topic of for this receiver. Must match the supported topics.',
            examples: ['covid-19'],
          }),
        translations: z
          .array(
            z.union([
              CustomConfigurationSchema,
              StandardHL7ConfigurationSchema,
              RedoxConfigurationSchema,
            ]),
          )
          .meta({
            description:
              'How the report is translated from the sender. A report can be sent in multiple ways.',
          })
          .exactOptional(),
      }),
    )
    .output(ReceiverSchema),
  deleteSettingsOrganizationsOrganizationNameReceiversReceiverName: oc
    .route({
      method: 'DELETE',
      path: '/settings/organizations/{organizationName}/receivers/{receiverName}',
      description: 'Delete a receiver',
      successDescription: 'OK, the receiver was deleted',
    })
    .input(z.object({ organizationName: z.string(), receiverName: z.string() }))
    .output(ReceiverSchema),
  getSettingsOrganizationsOrganizationNameSenders: oc
    .route({
      method: 'GET',
      path: '/settings/organizations/{organizationName}/senders',
      description: 'A list of senders',
    })
    .input(z.object({ organizationName: z.string() }))
    .output(z.array(SenderSchema)),
  getSettingsOrganizationsOrganizationNameSendersSenderName: oc
    .route({
      method: 'GET',
      path: '/settings/organizations/{organizationName}/senders/{senderName}',
      description: 'The settings of a single of sender',
    })
    .input(z.object({ organizationName: z.string(), senderName: z.string() }))
    .output(SenderSchema),
  putSettingsOrganizationsOrganizationNameSendersSenderName: oc
    .route({
      method: 'PUT',
      path: '/settings/organizations/{organizationName}/senders/{senderName}',
      description: 'Update a single sender',
    })
    .input(
      z.object({
        organizationName: z.string(),
        senderName: z.string(),
        description: z.string().meta({ description: 'Display ready description of the sender' }),
        format: z.literal('CSV').meta({ description: 'the payload format' }),
        meta: SettingMetadataSchema.exactOptional(),
        name: z
          .string()
          .meta({
            description: 'Unique name for the senders, includes the orgninzation name',
            examples: ['simple_report.default'],
          }),
        schema: z
          .string()
          .meta({ description: 'the schema name for this sender', examples: ['az-phd-covid-19'] }),
        topic: z
          .string()
          .meta({
            description: 'Topic of for this sender. Must match the supported topics.',
            examples: ['covid-19'],
          }),
      }),
    )
    .output(z.array(SenderSchema)),
  deleteSettingsOrganizationsOrganizationNameSendersSenderName: oc
    .route({
      method: 'DELETE',
      path: '/settings/organizations/{organizationName}/senders/{senderName}',
      description: 'Delete a sender',
      successDescription: 'OK, the sender was deleted',
    })
    .input(z.object({ organizationName: z.string(), senderName: z.string() }))
    .output(SenderSchema),
}
