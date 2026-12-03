import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        client: type('string'),
        'option?': type(
          "'ValidatePayload' | 'CheckConnections' | 'SendImmediately' | 'SkipSend' | 'SkipInvalidItems'",
        ),
        'default?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'routeTo?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    )
    .output(ReportSchema),
  getSettingsOrganizations: oc
    .route({
      method: 'GET',
      path: '/settings/organizations',
      description: 'The settings for all organizations of the system. Must have admin access.',
    })
    .output(type(OrganizationSchema).array()),
  getSettingsOrganizationsOrganizationName: oc
    .route({
      method: 'GET',
      path: '/settings/organizations/{organizationName}',
      description: 'A single organization settings',
    })
    .input(type({ organizationName: type('string') }))
    .output(OrganizationSchema),
  putSettingsOrganizationsOrganizationName: oc
    .route({
      method: 'PUT',
      path: '/settings/organizations/{organizationName}',
      description: 'Create or update the direct settings associated with an organization',
      successDescription: 'OK, the organization setting was updated',
    })
    .input(
      type({
        organizationName: type('string'),
        'countyName?': type('string').describe('the county name (must match FIPS name)'),
        description: type('string').describe('the displayable description of the organization'),
        jurisdiction: type("'National' | 'State' | 'County'"),
        'meta?': SettingMetadataSchema,
        name: type('string').describe('the unique id for the organization'),
        'stateCode?': type('string').describe('the two letter code for the organization'),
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
    .input(type({ organizationName: type('string') }))
    .output(OrganizationSchema),
  getSettingsOrganizationsOrganizationNameReceivers: oc
    .route({
      method: 'GET',
      path: '/settings/organizations/{organizationName}/receivers',
      description: 'A list of receivers and their current settings',
    })
    .input(type({ organizationName: type('string') }))
    .output(type(ReceiverSchema).array()),
  getSettingsOrganizationsOrganizationNameReceiversReceiverName: oc
    .route({
      method: 'GET',
      path: '/settings/organizations/{organizationName}/receivers/{receiverName}',
      description: 'The settings of a single of receiver',
    })
    .input(type({ organizationName: type('string'), receiverName: type('string') }))
    .output(ReceiverSchema),
  putSettingsOrganizationsOrganizationNameReceiversReceiverName: oc
    .route({
      method: 'PUT',
      path: '/settings/organizations/{organizationName}/receivers/{receiverName}',
      description: 'Update a single reciever',
      successDescription: 'OK, the receiver setting was updated',
    })
    .input(
      type({
        organizationName: type('string'),
        receiverName: type('string'),
        description: type('string').describe('Display ready description of the receiver'),
        'jurisdictionalFilters?': type(
          type({
            'doesNotMatch?': type('boolean').describe('Ensure that the result does not match'),
            'matchFields?': type(
              "'FACILITY_OR_PATIENT_ADDRESS' | 'FACILITY_ADDRESS' | 'FACILITY_NAME' | 'ABNORMAL_VALUE'",
            ).describe('What fields to match in the filter'),
            'matchValues?': type('string[]').describe('What is the value to match against'),
          }).describe('A single filter'),
        )
          .array()
          .describe('What items to include in the report.'),
        'meta?': SettingMetadataSchema,
        name: type('string').describe(
          'The unique name for the receiver. Should include the organization name as a prefix.',
        ),
        timing: type({
          'dailyAt?': type('number').describe('The UTC hour to send a daily batch'),
          frequency: type("'REAL_TIME' | 'HOURLY' | 'DAILY'").describe('How often send a report'),
        }).describe('When the report is sent if not immediately'),
        topic: type('string').describe(
          'The topic of for this receiver. Must match the supported topics.',
        ),
        'translations?': type(
          type(type(CustomConfigurationSchema).or(StandardHL7ConfigurationSchema)).or(
            RedoxConfigurationSchema,
          ),
        )
          .array()
          .describe(
            'How the report is translated from the sender. A report can be sent in multiple ways.',
          ),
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
    .input(type({ organizationName: type('string'), receiverName: type('string') }))
    .output(ReceiverSchema),
  getSettingsOrganizationsOrganizationNameSenders: oc
    .route({
      method: 'GET',
      path: '/settings/organizations/{organizationName}/senders',
      description: 'A list of senders',
    })
    .input(type({ organizationName: type('string') }))
    .output(type(SenderSchema).array()),
  getSettingsOrganizationsOrganizationNameSendersSenderName: oc
    .route({
      method: 'GET',
      path: '/settings/organizations/{organizationName}/senders/{senderName}',
      description: 'The settings of a single of sender',
    })
    .input(type({ organizationName: type('string'), senderName: type('string') }))
    .output(SenderSchema),
  putSettingsOrganizationsOrganizationNameSendersSenderName: oc
    .route({
      method: 'PUT',
      path: '/settings/organizations/{organizationName}/senders/{senderName}',
      description: 'Update a single sender',
    })
    .input(
      type({
        organizationName: type('string'),
        senderName: type('string'),
        description: type('string').describe('Display ready description of the sender'),
        format: type("'CSV'").describe('the payload format'),
        'meta?': SettingMetadataSchema,
        name: type('string').describe(
          'Unique name for the senders, includes the orgninzation name',
        ),
        schema: type('string').describe('the schema name for this sender'),
        topic: type('string').describe(
          'Topic of for this sender. Must match the supported topics.',
        ),
      }),
    )
    .output(type(SenderSchema).array()),
  deleteSettingsOrganizationsOrganizationNameSendersSenderName: oc
    .route({
      method: 'DELETE',
      path: '/settings/organizations/{organizationName}/senders/{senderName}',
      description: 'Delete a sender',
      successDescription: 'OK, the sender was deleted',
    })
    .input(type({ organizationName: type('string'), senderName: type('string') }))
    .output(SenderSchema),
}
